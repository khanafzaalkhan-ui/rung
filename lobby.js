/* The list of open tables. Each listed table keeps one small note in the list: who sits there and when it was last active. */
const LOBBY='sixbaazpubliclobby01',BROKERS=()=>window.RELAYS||['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt'];
const keep={get(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
function rememberTable(code){keep.set('baaz-recent',[{code,at:Date.now()},...(keep.get('baaz-recent')||[]).filter(x=>x.code!==code)].slice(0,6))}
/* state() gives {lead, seated, names, playing}. The first seated player's phone writes the note; another steps in if it does not. */
function listTable(db,code,state,changed){
 let listed=false,known=false,lobby=null,note=null,ready=false,was=false,last='',late=0;const info=db.doc('info/main');
 const facts=()=>{const s=state();if(!s)return null;if(s.lead||s.names.length&&s.mine)was=true;return s};
 const write=()=>{const s=facts();if(!s||!ready||!was&&!s.mine)return;const n={code,names:s.names.slice(0,6),playing:!!s.playing,listed,at:Date.now()};lobby.doc('open/'+code).set(n).catch(()=>{})};
 const same=()=>{const s=facts(),n=note;return !s||n&&n.listed===listed&&n.playing===!!s.playing&&JSON.stringify(n.names)===JSON.stringify(s.names)&&Date.now()-n.at<90000};
 const check=()=>{if(!ready||same())return;clearTimeout(late);const s=facts();if(s.lead||!s.names.length)write();else late=setTimeout(()=>{if(!same())write()},2500)};
 const open=()=>{if(lobby)return;lobby=openTable(LOBBY,BROKERS(),()=>{},true);lobby.doc('open/'+code).onSnapshot(d=>{note=d.exists?d.data():null;ready=true;check()});setInterval(check,15000)};
 info.onSnapshot(s=>{const born=keep.get('baaz-new');if(!s.exists&&born&&born.code===code){keep.set('baaz-new',null);info.set({listed:!!born.listed}).catch(()=>{});return}
  const before=listed;known=true;listed=!!(s.exists&&s.data().listed);if(listed)open();if(before!==listed)check();changed()});
 return{get listed(){return listed},get known(){return known},set:on=>info.set({listed:!!on}).catch(()=>{}),notify(){const k=JSON.stringify(state());if(k!==last){last=k;check()}}}}

/* Orders from the owner are signed, so every phone can tell them from a fake one. */
const OWNER={"kty": "EC", "crv": "P-256", "x": "bPnROIJvfcxh9Am6o7V0yWp4__Wcv0aX3H0eACGnkjM", "y": "h5MYfQhXa_cPJ7FI9EVhXbYVsaBF2lWlarS8-AqFMb8"},orderText=o=>['6baaz',o.code,o.closed?1:0,(o.out||[]).join(','),o.at].join('|');
async function genuine(o,code){try{if(!o||o.code!==code||typeof o.sig!=='string')return false;const k=await crypto.subtle.importKey('jwk',OWNER,{name:'ECDSA',namedCurve:'P-256'},false,['verify']);return await crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},k,Uint8Array.from(atob(o.sig),c=>c.charCodeAt(0)),new TextEncoder().encode(orderText(o)))}catch{return false}}
function obeyOwner(db,code,me){const leave=t=>{keep.set('baaz-note',t);keep.set('baaz-recent',(keep.get('baaz-recent')||[]).filter(x=>x.code!==code));location.replace('home.html')};
 db.doc('owner/order').onSnapshot(async s=>{if(!s.exists)return;const o=s.data();if(!await genuine(o,code))return;if(o.closed)leave('That table was closed by the owner.');else if((o.out||[]).includes(me))leave('The owner removed you from that table.')})}
