/* The list of open tables. Each listed table keeps one small note in the list: who sits there and when it was last active. */
const LOBBY='sixbaazpubliclobby01',BROKERS=()=>window.RELAYS||['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt'];
const keep={get(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
function rememberTable(code){keep.set('baaz-recent',[{code,at:Date.now()},...(keep.get('baaz-recent')||[]).filter(x=>x.code!==code)].slice(0,6))}
/* Hidden tables tell only the owner: the note is locked with the owner's public key, so nobody else can read it. */
const EYES={"kty": "EC", "crv": "P-256", "x": "aKLTiz0bg6CC8bSVsT90nkMlD-tw9C0yBHpP8Vz6jjk", "y": "EveiNrJJ1IS6wX-XyFqez2c7SUu1_OvnIhjtN-uG1dw"},b64=u=>btoa(String.fromCharCode(...new Uint8Array(u)));
async function forOwner(o){const w={name:'ECDH',namedCurve:'P-256'},k=await crypto.subtle.generateKey(w,true,['deriveKey']),pub=await crypto.subtle.importKey('jwk',EYES,w,false,[]),key=await crypto.subtle.deriveKey({name:'ECDH',public:pub},k.privateKey,{name:'AES-GCM',length:256},false,['encrypt']),iv=crypto.getRandomValues(new Uint8Array(12));
 return{e:b64(await crypto.subtle.exportKey('raw',k.publicKey)),iv:b64(iv),c:b64(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,new TextEncoder().encode(JSON.stringify(o)))),at:o.at}}
async function hiddenId(code){return[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('6baaz hidden '+code)))].slice(0,12).map(x=>x.toString(16).padStart(2,'0')).join('')}
/* state() gives {mine, lead, seated, names, playing}. The first seated player's phone writes the table's note; another steps in if it does not. */
function listTable(db,code,state,changed){
 let listed=false,shown=false,stopped=false,lobby=null,id='',at=0,ready=false,was=false,last='',late=0,wrote=null;const info=db.doc('info/main');
 const path=()=>listed?'open/'+code:'priv/'+id;
 const write=async()=>{const s=state();if(!s||!ready||stopped)return;if(s.mine)was=true;if(!was)return;const n={code,names:s.names.slice(0,6),playing:!!s.playing,listed,at:Date.now()};at=n.at;
  try{const l=listed,p=path();if(wrote!==l){if(l)lobby.forget('priv/'+id);else if(shown)await lobby.doc('open/'+code).set({code,names:[],playing:false,listed:false,at:n.at});wrote=l;shown=l} /* a table that was never public leaves no trace in the public list */
   const v=l?n:await forOwner(n);if(!stopped)await lobby.doc(p).set(v)}catch{at=0}};
 /* since: when this change happened; if the lead phone has not reported it soon after, this one does */
 const check=since=>{const s=state();if(!ready||!s)return;if(s.mine)was=true;clearTimeout(late);if(s.lead||!s.names.length)write();else if(s.mine)late=setTimeout(()=>{if(at<since)write()},2500)};
 const open=async()=>{if(lobby)return;lobby=openTable(LOBBY,BROKERS(),()=>{},true);id=await hiddenId(code);let n=0;for(const p of['open/'+code,'priv/'+id])lobby.doc(p).onSnapshot(d=>{if(p[0]==='o'&&d.exists&&d.data().listed)shown=true;if(d.exists&&typeof d.data().at==='number')at=Math.max(at,Math.min(d.data().at,Date.now()));if(!ready&&++n===2){ready=true;check(Date.now())}});setInterval(()=>{if(Date.now()-at>80000)check(Date.now()-80000)},15000)};
 info.onSnapshot(s=>{const born=keep.get('baaz-new');if(!s.exists&&born&&born.code===code){keep.set('baaz-new',null);info.set({listed:!!born.listed}).catch(()=>{});return}
  const before=listed;listed=!!(s.exists&&s.data().listed);open();if(before!==listed)check(Date.now());changed()});
 return{stop(){stopped=true;clearTimeout(late)},get listed(){return listed},set:on=>info.set({listed:!!on}).catch(()=>{}),notify(){const k=JSON.stringify(state());if(k!==last){last=k;check(Date.now())}}}}

/* Orders from the owner are signed, so every phone can tell them from a fake one. */
const OWNER={"kty": "EC", "crv": "P-256", "x": "bPnROIJvfcxh9Am6o7V0yWp4__Wcv0aX3H0eACGnkjM", "y": "h5MYfQhXa_cPJ7FI9EVhXbYVsaBF2lWlarS8-AqFMb8"},orderText=o=>['6baaz',o.code,o.closed?1:0,(o.out||[]).join(','),o.at].join('|');
async function genuine(o,code){try{if(!o||o.code!==code||typeof o.sig!=='string')return false;const k=await crypto.subtle.importKey('jwk',OWNER,{name:'ECDSA',namedCurve:'P-256'},false,['verify']);return await crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},k,Uint8Array.from(atob(o.sig),c=>c.charCodeAt(0)),new TextEncoder().encode(orderText(o)))}catch{return false}}
/* Closed tables are kept in a signed list, so no phone can bring one back by accident. */
function closedTables(lobby,changed){const shut=new Set(),seen=new Set();lobby.collection('shut').onSnapshot(async q=>{let c=false;for(const d of q.docs){const o=d.data();if(seen.has(o.sig))continue;seen.add(o.sig);if(o.closed&&await genuine(o,String(o.code))&&await hiddenId(o.code)===d.id){shut.add(o.code);c=true}}if(c)changed()});return shut}
function obeyOwner(db,code,me,stop){const leave=t=>{stop();keep.set('baaz-note',t);keep.set('baaz-recent',(keep.get('baaz-recent')||[]).filter(x=>x.code!==code));location.replace('home.html')};
 db.doc('owner/order').onSnapshot(async s=>{if(!s.exists)return;const o=s.data();if(!await genuine(o,code))return;if(o.closed)leave('That table was closed by the owner.');else if((o.out||[]).includes(me))leave('The owner removed you from that table.')})}
