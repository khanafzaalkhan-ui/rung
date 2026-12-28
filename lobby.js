/* The list of open tables. A listed table announces itself while someone sits at it; nothing is kept once everyone leaves. */
const LOBBY='sixbaazpubliclobby01',BROKERS=()=>window.RELAYS||['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt'];
const keep={get(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
function rememberTable(code){keep.set('baaz-recent',[{code,at:Date.now()},...(keep.get('baaz-recent')||[]).filter(x=>x.code!==code)].slice(0,6))}
/* state() gives {lead, seated, playing}; only the lead player's phone speaks for the table */
function listTable(db,code,state,changed){
 let listed=false,lobby=null,last='';const info=db.doc('info/main');
 const tell=()=>{const s=state();if(listed&&lobby&&s&&s.lead)lobby.say({t:'table',code,seated:s.seated,names:s.names,playing:!!s.playing}).catch(()=>{})};
 const open=()=>{if(lobby)return;lobby=openTable(LOBBY,BROKERS(),up=>up&&setTimeout(tell,300));lobby.onSay(m=>{if(m.t==='ask')setTimeout(tell,Math.random()*500)});setInterval(tell,15000)};
 info.onSnapshot(s=>{const born=keep.get('baaz-new');if(!s.exists&&born&&born.code===code){keep.set('baaz-new',null);info.set({listed:!!born.listed}).catch(()=>{});return}
  listed=!!(s.exists&&s.data().listed);if(listed)open();changed()});
 return{get listed(){return listed},set:on=>info.set({listed:!!on}).catch(()=>{}),notify(){const s=state(),k=JSON.stringify(s);if(k!==last){last=k;tell()}}}}
