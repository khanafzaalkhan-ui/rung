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
 const write=async()=>{const s=state();if(!s||!ready||stopped)return;if(s.mine)was=true;if(!was)return;const n={code,names:s.names.slice(0,6),playing:!!s.playing,listed,at:Date.now(),act:lastUse||Date.now()};at=n.at;
  try{const l=listed,p=path();if(wrote!==l){if(l)lobby.forget('priv/'+id);else if(shown)await lobby.doc('open/'+code).set({code,names:[],playing:false,listed:false,at:n.at});wrote=l;shown=l} /* a table that was never public leaves no trace in the public list */
   const v=l?n:await forOwner(n);if(!stopped)await lobby.doc(p).set(v)}catch{at=0}};
 /* since: when this change happened; if the lead phone has not reported it soon after, this one does */
 const check=since=>{const s=state();if(!ready||!s)return;if(s.mine)was=true;clearTimeout(late);if(s.lead||!s.names.length)write();else if(s.mine)late=setTimeout(()=>{if(at<since)write()},2500)};
 const open=async()=>{if(lobby)return;lobby=openTable(LOBBY,BROKERS(),()=>{},true);id=await hiddenId(code);let n=0;for(const p of['open/'+code,'priv/'+id])lobby.doc(p).onSnapshot(d=>{if(p[0]==='o'&&d.exists&&d.data().listed)shown=true;if(d.exists&&typeof d.data().at==='number')at=Math.max(at,Math.min(d.data().at,Date.now()));if(!ready&&++n===2){ready=true;check(Date.now())}});setInterval(()=>{const w=QUIET/45;if(Date.now()-at>w)check(Date.now()-w)},Math.min(15000,QUIET/45))};
 info.onSnapshot(s=>{const born=keep.get('baaz-new');if(!s.exists&&born&&born.code===code){keep.set('baaz-new',null);info.set({listed:!!born.listed}).catch(()=>{});return}
  const before=listed;listed=!!(s.exists&&s.data().listed);open();if(before!==listed)check(Date.now());changed()});
 return{stop(){stopped=true;clearTimeout(late)},get listed(){return listed},set:on=>info.set({listed:!!on}).catch(()=>{}),notify(){const k=JSON.stringify(state());if(k!==last){last=k;check(Date.now())}}}}

/* Orders from the owner are signed, so every phone can tell them from a fake one. */
const OWNER={"kty": "EC", "crv": "P-256", "x": "bPnROIJvfcxh9Am6o7V0yWp4__Wcv0aX3H0eACGnkjM", "y": "h5MYfQhXa_cPJ7FI9EVhXbYVsaBF2lWlarS8-AqFMb8"},orderText=o=>['6baaz',o.code,o.closed?1:0,(o.out||[]).join(','),o.at].join('|');
async function genuine(o,code){try{if(!o||o.code!==code||typeof o.sig!=='string')return false;const k=await crypto.subtle.importKey('jwk',OWNER,{name:'ECDSA',namedCurve:'P-256'},false,['verify']);return await crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},k,Uint8Array.from(atob(o.sig),c=>c.charCodeAt(0)),new TextEncoder().encode(orderText(o)))}catch{return false}}
/* Closed tables are kept in a signed list, so no phone can bring one back by accident. */
function closedTables(lobby,changed){const shut=new Set(),seen=new Set();lobby.collection('shut').onSnapshot(async q=>{let c=false;for(const d of q.docs){const o=d.data();if(seen.has(o.sig))continue;seen.add(o.sig);if(o.closed&&await genuine(o,String(o.code))&&await hiddenId(o.code)===d.id){shut.add(o.code);c=true}}if(c)changed()});return shut}
function leaveTable(code,t){keep.set('baaz-note',t);keep.set('baaz-recent',(keep.get('baaz-recent')||[]).filter(x=>x.code!==code));location.replace('home.html')}
function obeyOwner(db,code,me,stop){const leave=t=>{stop();leaveTable(code,t)};
 db.doc('owner/order').onSnapshot(async s=>{if(!s.exists)return;const o=s.data();if(!await genuine(o,code))return;if(o.closed)leave('That table was closed by the owner.');else if((o.out||[]).includes(me))leave('The owner removed you from that table.')})}

/* A table closes by itself after an hour in which nobody touched it and nobody was in its voice chat. Bots playing on do not count.
   The time of the last touch is kept at the table (info/alive), so all phones and later visitors agree. */
const QUIET=window.QUIET_MS||36e5;let lastUse=0;
const idleFor=t=>Date.now()-(typeof t.act==='number'?t.act:t.at);
function closeWhenIdle(db,code,online,talking,stop){
 const alive=db.doc('info/alive'),ended=db.doc('info/ended'),born=Date.now(),step=Math.min(10000,QUIET/40),sure=Math.min(30000,QUIET/12);let used=0,told=0,seen=false,suspect=0,tick=Date.now(),over=false;
 const out=()=>{if(over)return;over=true;stop();leaveTable(code,'That table was closed because nobody used it for an hour.')},old=()=>Date.now()-Math.max(used,told)>QUIET;
 const end=async()=>{if(over)return;stop();try{await ended.set({at:Date.now()});for(let i=0;i<tableOf(code).n;i++)await db.doc('tables/main/seats/s'+i).set({id:'',name:''});const g=db.doc('tables/main');await g.set({v:((await g.get()).data()?.v||0)+1,phase:'lobby',score:[0,0]})}catch{}setTimeout(out,400)};
 const tell=()=>{if(used-told>QUIET/12){told=used;alive.set({at:used}).catch(()=>{told=0})}lastUse=Math.max(used,told)};
 const use=()=>{if(!seen||!online()||old())return;used=Date.now();tell()};
 ended.onSnapshot(s=>{if(s.exists&&online())out()});
 alive.onSnapshot(s=>{const at=s.exists?Math.min(+s.data().at||0,Date.now()):0;told=Math.max(told,at);lastUse=Math.max(lastUse,told);
  if(seen)return;seen=true;/* arriving at a table that is still in time counts as using it; one that ran out is closed, after a moment for a newer mark to come in */
  setTimeout(()=>{if(told&&Date.now()-told>QUIET){if(online())end()}else{used=Date.now();tell()}},Math.min(3000,QUIET/20))});
 for(const e of['pointerdown','keydown'])document.addEventListener(e,use,true);
 setInterval(async()=>{const now=Date.now(),slept=now-tick>step*3;tick=now;if(slept)suspect=0;if(over||!seen||!used&&!told||now-born<sure)return;if((await ended.get()).exists&&online())return out();if(talking())use();
  if(!old()||!online()){suspect=0;return}/* a phone that was asleep may have missed news: look again before closing */if(!suspect)suspect=now;else if(now-suspect>=sure)end()},step)}
