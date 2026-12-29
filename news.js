/* A short message at the top when somebody waits at an open table. Only while the app is open, only on the main page or in a game alone against bots,
   and only for people this player has played with or games this player plays. Each table once, ten minutes apart, four a day; "Not now" keeps it quiet for an hour. */
const TableNews=(()=>{const GAP=window.NEWS_GAP||6e5,DAY=4,HOUR=36e5,said=new Set();let box=null,timer=0;
 const on=()=>keep.get('baaz-news')!==0,log=()=>(keep.get('baaz-news-log')||[]).filter(t=>Date.now()-t<864e5);
 const hide=()=>{clearTimeout(timer);box?.remove();box=null};
 /* people met at tables, kept on this phone only, as the same marks the table list uses */
 async function met(ids){const m={...keep.get('baaz-mates')};let c=false;for(const id of ids){const t=await whoTag(id);if(Date.now()-(m[t]||0)>HOUR){m[t]=Date.now();c=true}}if(c)keep.set('baaz-mates',Object.fromEntries(Object.entries(m).sort((a,b)=>b[1]-a[1]).slice(0,80)))}
 const played=k=>{const s=keep.get('baaz-stats')||{};return!!(s.p?.[k]||s.s?.[k])};
 function show(x,go){hide();const el=(t,c,s)=>{const e=document.createElement(t);if(c)e.className=c;e.textContent=s;return e},d=el('div','',''),p=el('p','',x.playing?`${x.name} is playing ${x.T.name}.`:`${x.name} is waiting to play ${x.T.name}.`),q=el('small','',x.free===1?'1 seat is free.':`${x.free} seats are free.`),r=el('div','',''),j=el('button','main','Join'),n=el('button','','Not now');
  d.id='news1';d.setAttribute('role','status');j.onclick=()=>{hide();go(x.code)};n.onclick=()=>{keep.set('baaz-news-quiet',Date.now()+HOUR);hide()};r.append(j,n);d.append(p,q,r);document.body.append(d);box=d;timer=setTimeout(hide,window.NEWS_STAY||15000)}
 /* list: tables as [code, table data]; me: my own id; ok(): may a message show just now */
 async function look(list,me,ok,go,skip){if(box&&!ok())hide();if(box||!on()||!ok()||document.hidden||document.querySelector('dialog[open]'))return;const L=log(),now=Date.now();if(L.length>=DAY||L.some(t=>now-t<GAP)||(keep.get('baaz-news-quiet')||0)>now)return;
  const mates=keep.get('baaz-mates')||{},mine=await whoTag(me);let best=null;
  for(const[code,t]of list){const T=whichTable(code),names=Array.isArray(t.names)?t.names:[],who=Array.isArray(t.who)?t.who:[];if(!T||t.code!==code||t.listed!==true||t.kids||said.has(code)||skip?.(code)||!names.length||names.length>=T.n||who.includes(mine)||now-(+t.act||0)>24e4||now-(+t.at||0)>24e4)continue;
   const k=who.findIndex(w=>mates[w]);if(k<0&&(t.playing||!played(T.key)))continue;const x={code,T,playing:t.playing===true,name:String(names[Math.max(0,k)]||'').slice(0,14)||'Player',free:T.n-names.length,v:(k>=0?2:0)+(t.playing?0:1)};if(!best||x.v>best.v)best=x}
  if(!best||box||!ok())return;said.add(best.code);keep.set('baaz-news-log',[...L,now]);show(best,go)}
 /* in a game alone: listens to the list only while that game goes on */
 function whileAlone(me,alone,own,go){let db=null,T=new Map(),shut=new Set(),since=0;setInterval(()=>{const a=alone()&&on();if(!a){since=0;hide();if(db){db.close();db=null;T.clear()}return}since=since||Date.now();if(Date.now()-since<(window.NEWS_WAIT||20000))return;
   if(!db){const d=db=openTable(LOBBY,BROKERS(),()=>{},true);d.collection('open').onSnapshot(q=>{T=new Map(q.docs.map(x=>[x.id,x.data()]))});shut=closedTables(d,()=>{})}
   look([...T],me,alone,go,c=>c===own||shut.has(c))},3000)}
 return{on,set:v=>{keep.set('baaz-news',v?1:0);if(!v)hide()},met,look,whileAlone,hide}})();
