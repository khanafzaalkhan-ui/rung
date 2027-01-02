/* The list of open tables. Each listed table keeps one small note in the list: who sits there and when it was last active. */
const LOBBY='sixbaazpubliclobby01',STATS='sixbaazplayerstats01',BROKERS=()=>window.RELAYS||['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt'];
const keep={get(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
function rememberTable(code){keep.set('baaz-recent',[{code,at:Date.now()},...(keep.get('baaz-recent')||[]).filter(x=>x.code!==code)].slice(0,6))}
/* Hidden tables tell only the owner: the note is locked with the owner's public key, so nobody else can read it. */
const EYES={"kty": "EC", "crv": "P-256", "x": "aKLTiz0bg6CC8bSVsT90nkMlD-tw9C0yBHpP8Vz6jjk", "y": "EveiNrJJ1IS6wX-XyFqez2c7SUu1_OvnIhjtN-uG1dw"},b64=u=>btoa(String.fromCharCode(...new Uint8Array(u)));
async function forOwner(o){const w={name:'ECDH',namedCurve:'P-256'},k=await crypto.subtle.generateKey(w,true,['deriveKey']),pub=await crypto.subtle.importKey('jwk',EYES,w,false,[]),key=await crypto.subtle.deriveKey({name:'ECDH',public:pub},k.privateKey,{name:'AES-GCM',length:256},false,['encrypt']),iv=crypto.getRandomValues(new Uint8Array(12));
 return{e:b64(await crypto.subtle.exportKey('raw',k.publicKey)),iv:b64(iv),c:b64(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,new TextEncoder().encode(JSON.stringify(o)))),at:o.at}}
async function hiddenId(code){return[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('6baaz hidden '+code)))].slice(0,12).map(x=>x.toString(16).padStart(2,'0')).join('')}
/* a short scrambled mark for each player, so the list can tell that two entries are the same person */
const whoTag=async id=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('6baaz who '+id)))].slice(0,6).map(x=>x.toString(16).padStart(2,'0')).join('');
/* Short game codes. A code of six letters and numbers leads to the table: under a name worked out slowly from the code lies the table's own long code, locked with the same key. */
const PINS='23456789ABCDEFGHJKMNPQRSTUVWXYZ',cleanPin=s=>{s=String(s||'').replace(/[\u06F0-\u06F9]/g,c=>c.charCodeAt(0)-0x6F0).toUpperCase().replace(/[\s\-.]/g,'');return s.length===6&&[...s].every(c=>PINS.includes(c))?s:''};let thePin='';
const pinRoom=async pin=>{const e=new TextEncoder(),k=await crypto.subtle.importKey('raw',e.encode(pin),'PBKDF2',false,['deriveBits']),b=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:e.encode('online baithak game code'),iterations:250000},k,256);return'pin'+[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')};
const pinText=()=>thePin?LANG.ur?`\nگیم کوڈ: ${thePin}`:`\nGame code: ${thePin}`:'';
/* the table for a code; '' if there is none, null without a connection */
async function findPin(pin){let up=false;const d=openTable(await pinRoom(pin),BROKERS(),u=>{up=up||u},{only:'to'});try{return await new Promise(r=>{setTimeout(()=>r(up?'':null),8000);d.doc('to').onSnapshot(s=>{const c=s.exists&&String(s.data().code);if(c&&whichTable(c))r(c)})})}finally{d.close()}}
function showPin(){for(const e of document.querySelectorAll('.pin')){e.hidden=!thePin;if(!thePin||e.dataset.p===thePin)continue;e.dataset.p=thePin;const t=document.createElement('span'),b=document.createElement('b'),c=document.createElement('button');t.textContent='Game code';b.textContent=thePin;b.dir='ltr';c.type='button';c.textContent='Copy code';c.onclick=async()=>{try{await navigator.clipboard.writeText(thePin);c.textContent='Code copied'}catch{c.textContent=thePin}setTimeout(()=>c.textContent='Copy code',2500)};e.replaceChildren(t,b,c)}}
function tablePin(db,code,state){let seen=false,at=0,busy=false;const doc=db.doc('info/pin'),wait=ms=>new Promise(r=>setTimeout(r,ms)),mayI=()=>{const s=state();return s&&(s.lead||!s.seated)};
 /* the first seated phone keeps the code alive on the relays */
 const post=async()=>{if(!thePin||busy||Date.now()-at<6e5||!mayI())return;busy=true;let d;try{d=openTable(await pinRoom(thePin),BROKERS(),u=>{if(u)go()},{only:'to'});let go;const up=new Promise(r=>go=r);await Promise.race([up,wait(12000).then(()=>{throw 0})]);for(const t of[1200,4000]){await wait(t);await d.doc('to').set({code,at:Date.now()})}at=Date.now();await wait(1500)}catch{at=Date.now()-57e4}d?.close();busy=false};
 const tick=()=>{if(!seen||!mayI())return;if(!thePin&&!busy){busy=true;const p=[...crypto.getRandomValues(new Uint8Array(6))].map(x=>PINS[x%31]).join('');doc.set({pin:p}).catch(()=>{}).then(()=>{busy=false;post()});return}post()};
 doc.onSnapshot(s=>{const p=s.exists?cleanPin(s.data().pin):'';if(p&&p!==thePin){thePin=p;at=0;showPin();dispatchEvent(new Event('pin'))}if(!seen)setTimeout(()=>{seen=true;tick()},s.exists?0:1200)});setInterval(tick,60000);return{tick}}
/* state() gives {mine, lead, seated, names, playing}. The first seated player's phone writes the table's note; another steps in if it does not. */
function listTable(db,code,state,changed){
 let kids=false,listed=false,shown=false,stopped=false,lobby=null,id='',at=0,ready=false,was=false,last='',late=0,wrote=null;const info=db.doc('info/main'),pin=tablePin(db,code,state);
 const path=()=>listed?'open/'+code:'priv/'+id;
 const write=async()=>{const s=state();if(!s||!ready||stopped)return;if(s.mine)was=true;if(!was)return;const n={code,names:s.names.slice(0,6),playing:!!s.playing,listed,...(kids?{kids}:{}),at:Date.now(),act:lastUse||Date.now()};at=n.at;
  try{n.who=await Promise.all((s.ids||[]).slice(0,6).map(whoTag));const l=listed,p=path();if(wrote!==l){if(l)lobby.forget('priv/'+id);else if(shown)await lobby.doc('open/'+code).set({code,names:[],playing:false,listed:false,at:n.at});wrote=l;shown=l} /* a table that was never public leaves no trace in the public list */
   const v=l?n:await forOwner(n);if(!stopped)await lobby.doc(p).set(v)}catch{at=0}};
 /* since: when this change happened; if the lead phone has not reported it soon after, this one does */
 const check=since=>{const s=state();if(!ready||!s)return;if(s.mine)was=true;clearTimeout(late);if(s.lead||!s.names.length)write();else if(s.mine)late=setTimeout(()=>{if(at<since)write()},2500)};
 const open=async()=>{if(lobby)return;lobby=openTable(LOBBY,BROKERS(),()=>{},true);id=await hiddenId(code);let n=0;for(const p of['open/'+code,'priv/'+id])lobby.doc(p).onSnapshot(d=>{if(p[0]==='o'&&d.exists&&d.data().listed)shown=true;if(d.exists&&typeof d.data().at==='number')at=Math.max(at,Math.min(d.data().at,Date.now()));if(!ready&&++n===2){ready=true;check(Date.now())}});setInterval(()=>{const w=QUIET/45;if(Date.now()-at>w)check(Date.now()-w)},Math.min(15000,QUIET/45))};
 info.onSnapshot(s=>{const born=keep.get('baaz-new');if(!s.exists&&born&&born.code===code){keep.set('baaz-new',null);info.set({listed:!!born.listed,...(born.kids?{kids:true}:{})}).catch(()=>{});return}
  const before=listed;kids=!!(s.exists&&s.data().kids);listed=!!(s.exists&&s.data().listed);open();if(before!==listed)check(Date.now());changed()});
 return{stop(){stopped=true;clearTimeout(late)},get listed(){return listed},set:on=>info.set({listed:!!on,...(kids?{kids}:{})}).catch(()=>{}),notify(){pin.tick();const s=state(),k=JSON.stringify(s);if(s?.mine&&s.playing&&s.ids.length>1&&k!==last)TableNews.met(s.ids).catch(()=>{});if(k!==last){last=k;check(Date.now())}}}}

/* Orders from the owner are signed, so every phone can tell them from a fake one. */
const OWNER={"kty": "EC", "crv": "P-256", "x": "bPnROIJvfcxh9Am6o7V0yWp4__Wcv0aX3H0eACGnkjM", "y": "h5MYfQhXa_cPJ7FI9EVhXbYVsaBF2lWlarS8-AqFMb8"},orderText=o=>['6baaz',o.code,o.closed?1:0,(o.out||[]).join(','),o.at].join('|');
async function genuine(o,code){try{if(!o||o.code!==code||typeof o.sig!=='string')return false;const k=await crypto.subtle.importKey('jwk',OWNER,{name:'ECDSA',namedCurve:'P-256'},false,['verify']);return await crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},k,Uint8Array.from(atob(o.sig),c=>c.charCodeAt(0)),new TextEncoder().encode(orderText(o)))}catch{return false}}
/* Closed tables are kept in a signed list, so no phone can bring one back by accident. */
function closedTables(lobby,changed){const shut=new Set(),seen=new Set();lobby.collection('shut').onSnapshot(async q=>{let c=false;for(const d of q.docs){const o=d.data();if(seen.has(o.sig))continue;seen.add(o.sig);if(o.closed&&await genuine(o,String(o.code))&&await hiddenId(o.code)===d.id){shut.add(o.code);c=true}}if(c)changed()});return shut}
function leaveTable(code,t){keep.set('baaz-note',t);keep.set('baaz-recent',(keep.get('baaz-recent')||[]).filter(x=>x.code!==code));location.replace('home.html')}
function obeyOwner(db,code,me,stop){const leave=t=>{stop();leaveTable(code,t)};
 db.doc('owner/order').onSnapshot(async s=>{if(!s.exists)return;const o=s.data();if(!await genuine(o,code))return;if(o.closed)leave('That table was closed by the owner.');else if((o.out||[]).includes(me))leave('The owner removed you from that table.')})}

/* A table closes by itself after 30 minutes in which nobody touched it and nobody was in its voice chat. Bots playing on do not count.
   The time of the last touch is kept at the table (info/alive), so all phones and later visitors agree. */
const QUIET=window.QUIET_MS||18e5;let lastUse=0;
const idleFor=t=>Date.now()-(typeof t.act==='number'?t.act:t.at);
function closeWhenIdle(db,code,online,talking,stop){
 const alive=db.doc('info/alive'),ended=db.doc('info/ended'),born=Date.now(),step=Math.min(10000,QUIET/40),sure=Math.min(30000,QUIET/12);let used=0,told=0,seen=false,suspect=0,tick=Date.now(),over=false;
 const out=()=>{if(over)return;over=true;stop();leaveTable(code,'That table was closed because nobody used it for 30 minutes.')},old=()=>Date.now()-Math.max(used,told)>QUIET;
 const end=async()=>{if(over)return;stop();try{await ended.set({at:Date.now()});for(let i=0;i<whichTable(code).n;i++)await db.doc('tables/main/seats/s'+i).set({id:'',name:''});const g=db.doc('tables/main');await g.set({v:((await g.get()).data()?.v||0)+1,phase:'lobby',score:[0,0]})}catch{}setTimeout(out,400)};
 const tell=()=>{if(used-told>QUIET/12){told=used;alive.set({at:used}).catch(()=>{told=0})}lastUse=Math.max(used,told)};
 const use=()=>{if(!seen||!online()||old())return;used=Date.now();tell()};
 ended.onSnapshot(s=>{if(s.exists&&online())out()});
 alive.onSnapshot(s=>{const at=s.exists?Math.min(+s.data().at||0,Date.now()):0;told=Math.max(told,at);lastUse=Math.max(lastUse,told);
  if(seen)return;seen=true;/* arriving at a table that is still in time counts as using it; one that ran out is closed, after a moment for a newer mark to come in */
  setTimeout(()=>{if(told&&Date.now()-told>QUIET){if(online())end()}else{used=Date.now();tell()}},Math.min(3000,QUIET/20))});
 for(const e of['pointerdown','keydown'])document.addEventListener(e,use,true);
 setInterval(async()=>{const now=Date.now(),slept=now-tick>step*3;tick=now;if(slept)suspect=0;if(over||!seen||!used&&!told||now-born<sure)return;if((await ended.get()).exists&&online())return out();if(talking())use();
  if(!old()||!online()){suspect=0;return}/* a phone that was asleep may have missed news: look again before closing */if(!suspect)suspect=now;else if(now-suspect>=sure)end()},step)}

/* One person sits at one table only. Each phone remembers where it sat down, and looks there before it takes another seat. */
/* give up a seat, and take the name off the table list at once in case nobody else is there to do it */
async function vacate(x,lobby){const stay=(x.ids||[]).filter((n,i)=>n&&i!==x.my);await x.db.doc('tables/main/seats/s'+x.my).set({id:'',name:''});const left=x.names.filter((n,i)=>n&&i!==x.my),id=await hiddenId(x.code),n={code:x.code,names:left,playing:!!x.playing&&left.length>0,at:Date.now(),act:Date.now(),who:await Promise.all(stay.map(whoTag))};
 try{if(x.listed)await lobby.doc('open/'+x.code).set({...n,listed:true});else if(left.length)await lobby.doc('priv/'+id).set(await forOwner({...n,listed:false}));else lobby.forget('priv/'+id)}catch{}
 keep.set('baaz-seats',(keep.get('baaz-seats')||[]).filter(c=>c!==x.code));keep.set('baaz-recent',(keep.get('baaz-recent')||[]).filter(r=>r.code!==x.code))}
function oneSeat(code,me,db){
 const places=()=>keep.get('baaz-seats')||(keep.get('baaz-recent')||[]).map(x=>x.code),wait=ms=>new Promise(r=>setTimeout(r,ms));let other=[],was=null,lobby=null,clearing=false;
 const watch=c=>{const T=whichTable(String(c));if(!T||other.some(x=>x.code===c))return;const x={code:c,T,my:-1,names:[],listed:false,ready:0,over:false,db:openTable(c,BROKERS(),()=>{},true)};other.push(x);
  x.db.collection('tables/main/seats').onSnapshot(q=>{x.ready++;x.my=-1;x.names=[];x.ids=[];for(const d of q.docs){const v=d.data(),k=+d.id.slice(1);if(k<T.n&&v.id){x.names[k]=String(v.name||'Player').slice(0,14);x.ids[k]=String(v.id);if(v.id===me)x.my=k}}tidyUp()});
  x.db.doc('info/main').onSnapshot(d=>{x.listed=!!(d.exists&&d.data().listed)});x.db.doc('tables/main').onSnapshot(d=>{x.playing=!!(d.exists&&d.data().phase!=='lobby')});x.db.doc('info/ended').onSnapshot(d=>{if(d.exists)x.over=true});
  x.db.doc('info/alive').onSnapshot(d=>{x.over=x.over||d.exists&&Date.now()-d.data().at>QUIET});x.db.doc('owner/order').onSnapshot(async d=>{if(d.exists&&await genuine(d.data(),c)&&(d.data().closed||(d.data().out||[]).includes(me)))x.over=true})};
 const look=()=>places().filter(c=>c!==code).slice(0,6).forEach(watch),taken=()=>other.filter(x=>x.my>=0&&!x.over),list=()=>{if(!lobby){lobby=openTable(LOBBY,BROKERS(),()=>{},true);lobby.loaded=new Promise(r=>lobby.doc('open/'+code).onSnapshot(r))}return lobby};
 const leave=async x=>{const l=list();for(let i=0;;i++)try{await Promise.race([l.loaded,wait(9000)]);await vacate(x,l);x.my=-1;return}catch(e){if(i>7)throw e;await wait(700)}};
 /* already sitting here and also elsewhere (from before this rule): the table that is open now is the one that counts */
 const tidyUp=()=>{if(was!==true||clearing)return;const x=taken()[0];if(!x)return;clearing=true;setTimeout(async()=>{try{if(was===true&&taken().includes(x))await leave(x)}catch{}clearing=false},1500)};
 look();
 return{
  /* told by the table page: true sitting here, false not, null not known yet */
  at(s){if(s===null||s===was)return;const p=places().filter(c=>c!==code);if(s){const l=[code,...p].slice(0,6);keep.set('baaz-seats',l);if(typeof account!=='undefined')account.sat(l)}else if(was)keep.set('baaz-seats',p);was=s;if(s)tidyUp()},
  /* leave this table for good: the seat is free at once */
  async quit(seats,listed,playing){const my=(seats||[]).findIndex(s=>s.id===me);if(my<0)return;await leave({code,db,my,names:seats.map(s=>s.id?s.name||'Player':''),ids:seats.map(s=>s.id),listed:!!listed,playing})},
  async ok(){if(typeof account!=='undefined')await account.ready();look();for(let i=0;i<30&&other.some(x=>!x.ready);i++)await wait(200);const x=taken()[0];if(!x)return true;list();
   const d=document.createElement('dialog'),t=document.createElement('p'),b=['Leave it and sit here','Go back to that table','Cancel'].map((s,i)=>{const b=document.createElement('button');b.textContent=s;b.className=i?'':'main';return b}),box=document.createElement('div');d.className='oneseat';t.textContent=`You are already sitting at a ${x.T.name} table. You can sit at one table at a time.`;box.append(...b);d.append(t,box);document.body.append(d);d.showModal();
   const pick=await new Promise(r=>{b.forEach((e,i)=>e.onclick=()=>r(i));d.addEventListener('cancel',()=>r(2))});
   if(pick===1){location.href=(x.T.key==='6'?'index.html#':'play.html#')+x.code;if((x.T.key==='6')===(whichTable(code)?.key==='6'))location.reload();return false}
   if(pick===2){d.remove();return false}
   b.forEach(e=>e.disabled=true);b[0].textContent='Leaving that table';try{for(const y of taken())await leave(y);d.remove();return true}catch{t.textContent='That did not go through. Check your internet connection and try again.';b.forEach(e=>e.remove());await wait(2500);d.remove();return false}}}}
/* which game a table code is for; the 6 Baaz page does not load the other games */
function whichTable(c){const m=/^z([rthbklxcsfdgamqeuwnpovj])([2-6])[a-z0-9]{13}$/.exec(c);return m?{key:m[1],n:+m[2],name:{r:'Rung',t:'Rung for 3',h:'Thulla',b:'Bluff',k:'The Last Card',l:'Ludo',x:'Tic Tac Toe',c:'Chess',s:'Snakes and Ladders',f:'Four in a Row',d:'Draughts',g:'Barah Goti',a:'Call Break',m:'Mendikot',q:'Satte pe Satta',e:'Seep',u:'Rummy',w:'Badshah Wazeer Chor Sipahi',n:'Carrom',p:'Dakaiti',o:'Closed Rung',v:'Dr\'s Rung',j:'Sona Chandi Heera Moti'}[m[1]]}:/^[a-z0-9]{10,40}$/.test(c)?{key:'6',n:6,name:'6 Baaz'}:null}
/* the small i button: all the rules of one game, in English or Urdu. key: which game; atTable: also the lines about this table */
function showRules(name,list,key,idle,atTable){const d=document.createElement('dialog'),h=document.createElement('h2'),u=document.createElement('ul'),b=document.createElement('button'),sw=document.createElement('div'),L={en:'English',ur:'اردو'};d.className='rulesbox';sw.className='lang';
 const paint=l=>{const ur=l==='ur',R=RULES_UR[key];d.lang=l;d.dir=ur?'rtl':'ltr';h.textContent=ur?R.name+' کے اصول':name+': the rules';b.textContent=ur?'بند کریں':'Close';u.replaceChildren(...(ur?[...R.rules,...(key==='6'?[]:[RULES_UR_IDLE(idle)]),...(atTable?[RULES_UR_PRIVATE]:[])]:list).map(t=>{const x=document.createElement('li');x.textContent=t;return x}));for(const e of sw.children){const on=e.lang===l;e.className=on?'on':'';e.setAttribute('aria-pressed',on)}d.scrollTop=0};
 for(const l of['en','ur']){const e=document.createElement('button');e.type='button';e.lang=l;e.textContent=L[l];e.onclick=()=>{keep.set('baaz-rules-lang',l);paint(l)};sw.append(e)}
 b.className='main';b.onclick=()=>d.close();d.onclick=e=>{if(e.target===d)d.close()};d.addEventListener('close',()=>d.remove());d.append(sw,h,u,b);document.body.append(d);d.showModal();paint((keep.get('baaz-rules-lang')||(LANG.ur?'ur':'en'))==='ur'?'ur':'en')}
function rulesButton(place,name,list,after,key,idle,atTable){if(atTable){list().filter(x=>!x.startsWith('If this table is not')).forEach((en,i)=>LANG.add(en,RULES_UR[key].rules[i])),LANG.again(document.getElementById("menu"))}/* the same list in the menu */const b=document.createElement('button');b.type='button';b.className='info';b.textContent='i';b.setAttribute('aria-label','Rules of '+name);b.onclick=e=>{e.stopPropagation();showRules(name,list(),key,idle,atTable)};after?place.after(b):place.append(b);return b}
/* worn by the player who chose the rung */
const CROWN='<svg viewBox="0 0 40 30" aria-hidden="true"><path d="M4 25 2 8l10 7L20 2l8 13 10-7-2 17z" fill="#ffc52e" stroke="#7a4a00" stroke-width="2" stroke-linejoin="round"/><path d="M4.500 22.500h31V28h-31z" fill="#e89a12" stroke="#7a4a00" stroke-width="2" stroke-linejoin="round"/><circle cx="20" cy="16" r="2.800" fill="#c8202f"/><circle cx="11" cy="18.500" r="2" fill="#17696a"/><circle cx="29" cy="18.500" r="2" fill="#17696a"/><g fill="#fff3c4" stroke="#7a4a00" stroke-width="1.200"><circle cx="2.800" cy="7" r="2"/><circle cx="20" cy="2.800" r="2"/><circle cx="37.200" cy="7" r="2"/></g></svg>';

/* The screen stays on during a game. After ten minutes without a touch it may go dark again, to save the battery. (Voice chat keeps its own hold on the screen.) */
function stayAwake(on){let lock=null,asking=false,touched=Date.now();const REST=window.REST_MS||6e5;
 const tick=async()=>{if(!navigator.wakeLock||asking)return;if(document.hidden||!on()||Date.now()-touched>REST){lock?.release().catch(()=>{});lock=null;return}if(lock)return;
  asking=true;try{const l=await navigator.wakeLock.request('screen');l.addEventListener('release',()=>{if(lock===l)lock=null});lock=l}catch{}asking=false};
 for(const e of['pointerdown','keydown'])document.addEventListener(e,()=>{touched=Date.now();tick()},true);document.addEventListener('visibilitychange',()=>{if(!document.hidden)touched=Date.now();tick()});setInterval(tick,5000);tick()}

/* The last finished sar, shown once more. get() gives [{name, card (html), won}] in the order played, or null while there is none */
function lastSar(get){const b=document.createElement('button');b.id='lastSar';b.type='button';b.hidden=true;b.textContent='Last sar';document.querySelector('.stage').append(b);
 b.onclick=e=>{e.stopPropagation();const L=get();if(!L)return;const d=document.createElement('dialog'),h=document.createElement('h2'),r=document.createElement('div'),c=document.createElement('button');d.className='heredlg sardlg';h.textContent='Last sar';r.className='sarrow';c.className='main';c.textContent='Close';
  for(const x of L){const f=document.createElement('figure'),t=document.createElement('figcaption');f.innerHTML=x.card;t.textContent=x.name;if(!/^(You|Bot \d|Player \d)$/.test(x.name))t.className='own';if(x.won){f.className='won';const w=document.createElement('div');w.textContent='Won';f.append(t,w)}else f.append(t);r.append(f)}
  const shut=setTimeout(()=>d.close(),8000);c.onclick=()=>d.close();d.onclick=e=>{if(e.target===d)d.close()};d.addEventListener('close',()=>{clearTimeout(shut);d.remove()});d.append(h,r,c);document.body.append(d);d.showModal()};
 return{tick(){const no=!get();if(b.hidden!==no)b.hidden=no}}}

/* The baithak score: who won how often, over all games and all tables these people played together. Kept on this phone only; it starts again after five hours without a game. */
const Baithak=(()=>{const KEY='baaz-baithak',GAP=18e6,read=()=>{const s=keep.get(KEY);return s&&typeof s.p==='object'&&s.p&&Array.isArray(s.seen)&&Date.now()-s.at<GAP?s:{at:0,games:0,seen:[],p:{}}};
 return{has:()=>read().games>0,
  /* one finished game. id: never counted twice; list: [{id, name, won}] of the people in it, bots left out */
  add(id,list){if(list.length<2)return;const s=read();if(s.seen.includes(id))return;s.at=Date.now();s.games++;s.seen=[...s.seen,id].slice(-300);for(const x of list){const q=s.p['_'+x.id]||{w:0,g:0};s.p['_'+x.id]={n:x.name,w:q.w+(x.won?1:0),g:q.g+1}}keep.set(KEY,s)},
  open(me){const d=document.createElement('dialog'),h=document.createElement('h2'),p=document.createElement('p'),t=document.createElement('table'),z=document.createElement('button'),c=document.createElement('button');let sure=false;d.className='heredlg evedlg';h.textContent='Baithak score';t.className='evelist';c.className='main';c.textContent='Close';
   const paint=()=>{const s=read(),L=Object.entries(s.p).sort(([,a],[,b])=>b.w-a.w||a.g-b.g);p.textContent=s.games?'Wins in all the games you played together, at every table. It starts again after 5 hours without a game.':'No games yet. When two or more people finish a game together, their wins are added up here, whatever the game.';t.replaceChildren();z.hidden=t.hidden=!s.games;z.textContent=sure?'Tap again to start from zero':'Start from zero';if(!s.games)return;
    const row=(tag,cells,own)=>{const r=document.createElement('tr');cells.forEach((x,i)=>{const e=document.createElement(tag);e.textContent=x;if(!i&&own)e.className='own';r.append(e)});t.append(r)};row('th',['Player','Won','Games']);for(const[k,x]of L){const mine=k==='_'+me;row('td',[mine?'You':x.n,x.w,x.g],!mine)}};
   z.onclick=()=>{if(sure)keep.set(KEY,null);sure=!sure;paint()};c.onclick=()=>d.close();d.onclick=e=>{if(e.target===d)d.close()};d.addEventListener('close',()=>d.remove());paint();d.append(h,p,t,z,c);document.body.append(d);d.showModal()},
  /* a button in the Menu, and the same dialog for the button at the end of a game */
  wire(me){const b=document.createElement('button');b.type='button';b.textContent='Baithak score';b.onclick=()=>{document.getElementById('menu').close();this.open(me)};document.querySelector('#menu .end').prepend(b);document.addEventListener('click',e=>{if(e.target.closest?.('[data-score]'))this.open(me)})}}})();

/* Thap and Khaal, as at a real baithak. Thap: a card thrown so hard that the table shakes, to say "I am senior here". Khaal: the last card of a suit, struck on the cards in the hand first.
   The choice travels inside the game as hit:{v,s,c,k}, so that every phone shows it. o: get() the game, me(), hands it legal cards, where a seat's card lies, sound(kind) */
function signals(o){const mk=(id,t)=>{const b=document.createElement('button');b.id=id;b.type='button';b.className='sig';b.hidden=true;b.textContent=t;b.setAttribute('aria-pressed','false');document.getElementById('voice').after(b);b.onclick=e=>{e.stopPropagation();arm=arm===t?'':t;o.render()};return b};
 let arm='',shown='';const B={Thap:mk('thapBtn','Thap'),Khaal:mk('khaalBtn','Khaal')},V='23456789TJQKA',still=()=>document.hidden||matchMedia('(prefers-reduced-motion:reduce)').matches;
 const only=(g,i)=>o.legal(g,i).filter(c=>g.hands[i].length>1&&g.hands[i].filter(x=>x[1]===c[1]).length===1);
 const mark=(x,s,c,k)=>x&&{...x,hit:{v:x.v,s,c,k}};
 const label=(k,x,y)=>{const e=document.createElement('strong');e.className='hitword';e.dir='auto';e.textContent=k==='Thap'?'Thap!':'Khaal!';e.style.left=Math.max(56,Math.min(innerWidth-56,x))+'px';e.style.top=y-58+'px';document.getElementById('party').append(e);setTimeout(()=>e.remove(),1500)};
 const thap=(el,x,y)=>{const HIT=170;setTimeout(()=>{o.sound('thap');if(!o.mute())try{navigator.vibrate?.(70)}catch{}},HIT-20);if(still())return;
  el?.animate([{transform:'translate(-50%,-50%) translateY(-90px) scale(2.3) rotate(-14deg)',opacity:.4},{transform:'translate(-50%,-50%) scale(.88) rotate(3deg)',opacity:1,offset:.5},{transform:'translate(-50%,-50%) scale(1.06)',offset:.7},{transform:'translate(-50%,-50%)'}],{duration:HIT*2,easing:'cubic-bezier(.5,0,.9,.6)'});
  setTimeout(()=>{for(const q of document.querySelectorAll('.stage>#table,.stage>.felt'))q.animate([[0,0,0],[-9,6,-1.1],[9,-5,1],[-7,-4,-.8],[6,4,.6],[-4,2,-.4],[2,-1,.2],[0,0,0]].map(([a,b,r])=>({translate:`${a}px ${b}px`,rotate:r+'deg'})),{duration:560,easing:'linear'});
   /* the cards already lying there jump */
   if(!window.inVoice?.())document.querySelectorAll('#table .played').forEach((q,k)=>{if(q!==el)q.animate([{translate:'0 0',rotate:'0deg'},{translate:`0 ${-13-k%3*4}px`,rotate:(k%2?7:-7)+'deg',offset:.35},{translate:'0 0',rotate:'0deg'}],{duration:330,easing:'ease-out'})});
   const r=document.createElement('span');r.className='hitring';r.style.left=x+'px';r.style.top=y+'px';document.getElementById('party').append(r);setTimeout(()=>r.remove(),620)},HIT)};
 const khaal=(el,c,x,y)=>{o.sound('khaal');if(still()||!el)return;el.animate([{opacity:0},{opacity:0,offset:.97},{opacity:1}],{duration:950});
  const w=document.createElement('div');w.className='khaal';w.style.left=x+'px';w.style.top=y+'px';for(let k=0;k<4;k++){const i=document.createElement('i');i.className='card hid';i.style.transform=`rotate(${-20+k*9}deg)`;w.append(i)}
  const q=document.createElement('span');q.className='card '+o.cls(c);q.innerHTML=o.face(c);w.append(q);document.getElementById('party').append(w);const up='translate(34px,-46px) rotate(46deg)',on='translate(6px,-4px) rotate(4deg)';
  q.animate([{transform:up},{transform:on,offset:.16},{transform:up,offset:.34},{transform:on,offset:.5},{transform:'translate(4px,0) rotate(0deg)',offset:.72},{transform:'translate(0,0)'}],{duration:950,easing:'ease-in'});
  w.querySelectorAll('.hid').forEach(i=>i.animate([{translate:'0 0',opacity:1},{translate:'0 0',offset:.14},{translate:'-5px 5px',offset:.18},{translate:'0 0',offset:.3},{translate:'0 0',offset:.48},{translate:'-5px 5px',offset:.52},{translate:'0 0',opacity:1,offset:.7},{translate:'-20px 24px',opacity:0}],{duration:950,fill:'forwards'}));setTimeout(()=>w.remove(),940)};
 return{
  /* the card a player here throws: the way chosen with the buttons, once */
  take(g,i,c){const k=arm==='Khaal'&&!only(g,i).includes(c)?'':arm;arm='';return k},
  mark,
  /* bots: a thap now and then with a card nobody can beat in its suit, khaal only for a person as partner */
  bot(x,g){const t=x?.trick?.at(-1),i=g.turn;if(!t||window.inVoice?.()/* voices need the phone's strength more than the bots' fun */||g.phase!=='play'||t.s!==i||t.low||t.dead||x===g||!g.hands[i]?.includes(t.c))return x;const[c]=[t.c],better=g.hands.some((h,j)=>j!==i&&h.some(y=>y[1]===c[1]&&V.indexOf(y[0])>V.indexOf(c[0])));
   if(!better&&V.indexOf(c[0])>=9&&Math.random()<.35)return mark(x,i,c,'Thap');if(o.friend(i)&&g.hands[i].length>1&&g.hands[i].filter(y=>y[1]===c[1]).length===1&&Math.random()<.4)return mark(x,i,c,'Khaal');return x},
  /* a new card lies on the table. Gives true when it came with a thap or khaal, which has its own sound */
  show(g){const h=g.hit,id=h?g.round+':'+h.v:'';if(!h||id===shown||!g.trick.some(t=>t.s===h.s&&t.c===h.c))return false;if(h.v<g.v-2)return false;shown=id;const[x,y]=o.at(h.s);requestAnimationFrame(()=>{const el=[...document.querySelectorAll('#table .played')].find(e=>e.dataset.s===String(h.s));h.k==='Thap'?thap(el,x,y):khaal(el,h.c,x,y);setTimeout(()=>label(h.k,x,y),h.k==='Thap'?170:420)});return true},
  tick(){const g=o.get(),i=o.me(),on=!!g&&g.phase==='play'&&i>=0&&!!g.hands?.[i]?.length&&!o.wait(),k=on&&g.turn===i&&only(g,i).length>0;if(!on||arm==='Khaal'&&!k)arm='';B.Thap.hidden=!on;B.Khaal.hidden=!k;for(const n in B)B[n].setAttribute('aria-pressed',String(arm===n))},
  note:()=>arm==='Thap'?'Now tap a card: it is thrown with a thap.':arm==='Khaal'?'Now tap your last card of a suit.':''}}
