{
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const G={S:'♠\uFE0E',H:'♥\uFE0E',C:'♣\uFE0E',D:'♦\uFE0E'},SN={S:'spades',H:'hearts',C:'clubs',D:'diamonds'},RN={T:'10',J:'Jack',Q:'Queen',K:'King',A:'Ace'};
const MASK=`<svg viewBox="0 0 120 130" role="img" aria-label="Ugly bital mask"><path d="M18 44C2 30 4 14 12 10c8 6 16 14 22 22M102 40c14-14 14-30 6-34-8 6-18 14-24 24" fill="#6d8f2c" stroke="#26330c" stroke-width="4" stroke-linejoin="round"/><path d="M60 16c34-2 48 22 46 50-1 18-8 26-14 38-6 13-18 22-34 20-18-2-26-10-33-24C17 86 12 74 14 58c2-26 20-41 46-42z" fill="#93b93c" stroke="#26330c" stroke-width="4"/><path d="M92 40c6 24-2 52-16 70-5 7-14 12-22 13 20 3 32-6 38-19 6-12 13-20 14-38 1-14-4-24-14-26z" fill="#6d8f2c"/><path d="M50 17c-4-8 0-12-4-16M60 16c0-8 5-9 3-15M69 17c4-6 9-5 11-11" fill="none" stroke="#26330c" stroke-width="4" stroke-linecap="round"/><circle cx="39" cy="52" r="16" fill="#fffbe0" stroke="#26330c" stroke-width="3.5"/><circle cx="44" cy="56" r="5.5" fill="#b3122a"/><circle cx="44" cy="56" r="2.4" fill="#111"/><ellipse cx="82" cy="47" rx="10" ry="8" fill="#ffe98a" stroke="#26330c" stroke-width="3.5"/><circle cx="78" cy="48" r="3.2" fill="#111"/><path d="M18 34c10-8 24-6 36 6M70 36c8-9 20-10 30-2" fill="none" stroke="#26330c" stroke-width="7" stroke-linecap="round"/><path d="M58 54c-3 10-14 16-10 25 4 8 24 9 28 0 3-9-9-14-10-25" fill="#c07a3a" stroke="#26330c" stroke-width="3.5"/><circle cx="56" cy="78" r="2.8" fill="#26330c"/><circle cx="69" cy="78" r="2.8" fill="#26330c"/><path d="M28 92c14-8 24 2 36-2s22-8 30 0c-4 16-18 24-36 22-16-1-26-8-30-20z" fill="#4a0d18" stroke="#26330c" stroke-width="3.5"/><path d="M37 90l4 12 6-11zM58 92l3 9 6-11zM80 87l1 13 7-12zM48 110l5-9 5 10zM70 109l4-10 5 6z" fill="#ffefb0" stroke="#26330c" stroke-width="1.5"/><path d="M62 106c2 8 0 18 6 20 8 2 10-8 6-20z" fill="#e0587a" stroke="#26330c" stroke-width="2.5"/><circle cx="25" cy="73" r="5" fill="#c9d95c" stroke="#26330c" stroke-width="2"/><circle cx="92" cy="70" r="6.5" fill="#c9d95c" stroke="#26330c" stroke-width="2"/><circle cx="60" cy="33" r="4" fill="#c9d95c" stroke="#26330c" stroke-width="2"/></svg>`;
const cls=s=>'HD'.includes(s)?'rd':'bk',TEAM=['Gold','Blue'];
const face=c=>`${'AKQJ'.includes(c[0])?`<s data-r="${c}"></s>`:''}<b>${c[0]==='T'?10:c[0]}<span>${G[c[1]]}</span></b><em>${G[c[1]]}</em>`,say=c=>`${RN[c[0]]||c[0]} of ${SN[c[1]]}`;

const load=k=>{try{return localStorage.getItem(k)}catch{return null}},save=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
const me=load('rung-id')||'p'+Math.random().toString(36).slice(2,12);save('rung-id',me);$('name').value=load('rung-name')||'';
const code=location.hash.slice(1),T=tableOf(code);
if(!T||T.key==='6'){location.replace(T?'index.html#'+code:'home.html');throw new Error('Opening the right page')}
addEventListener('hashchange',()=>location.reload());rememberTable(code);
const K=T.key,BD=!!T.board,N=T.n,E=BD?BOARD_E[K]:T.E||CARD_E[K],W=BD?BOARD_V[K]:null,CG=!!CARD_E[K],TRK=K==='a'||K==='m',TM=K==='r'||K==='o'||K==='v'||K==='m'||K==='e'&&T.n===4,RUNG=K==='r'||K==='o'||K==='v'||K==='t',mod=n=>((n%N)+N)%N,TOTAL=K==='t'?51:K==='k'?14:K==='w'?4:K==='j'?0:K==='u'?N*E.each(N):K==='p'?N*4+1:K==='e'?N*12+4:52,LC=K==='k',R4=K==='r'||K==='o'||K==='v';let aceUp='';
if(BD)document.body.classList.add('bd');if(TM)document.body.classList.add('teams');if(BD&&N>4)document.body.classList.add('many');if(!BD&&N===4)document.body.classList.add('sq');if(!BD&&N>4)document.body.classList.add('five');if(T.name.length>20)document.body.classList.add('longn');if(BD&&T.name.length>8)document.body.classList.add('longt');document.title=T.name+', Online Baithak';$('title').textContent=T.name;$('rules').innerHTML=T.rules.map(r=>`<li>${esc(r)}</li>`).join('')+'<li>If a player does nothing for '+(T.idle?'1 minute':'30 seconds')+' on their turn, a bot plays for them until they come back and tap the screen. New players can take any bot\'s seat.</li><li>If this table is not on the main page, only people with the link, and the owner of Online Baithak, can see it.</li>';
rulesButton(BD?$('title'):document.querySelector('.stage'),T.name,()=>[...document.querySelectorAll('#rules li')].map(LANG.en),BD,K,T.idle?'1 minute':'30 seconds',true);
const link=new URL('./',location.href).href+'#'+code;
const invite=()=>$('wa').href='https://wa.me/?text='+encodeURIComponent(LANG.ur?`آؤ، آن لائن بیٹھک پر ہمارے ساتھ ${LANG.game(T.name)} کھیلو: ${link}${pinText()}`:`Come and play ${T.name} with us on Online Baithak: ${link}${pinText()}`);invite();addEventListener('pin',invite);addEventListener('langchange',()=>{invite();bubble=null;render()});
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(link);$('copy').textContent='Link copied'}catch{msg=link;render()}setTimeout(()=>$('copy').textContent='Copy link',2500)};
$('homeBtn').onclick=()=>location.href='home.html';
/* where chairs and played cards go, the viewer first and then round to the right */
const SP=K==='n'&&N===4?[[25,93],[75,93],[75,7],[25,7]]:BD?{2:[[50,93],[50,7]],3:[[K==='l'?25:50,93],[25,7],[75,7]],4:[[25,93],[25,7],[75,7],[75,93]],5:[[17,93],[17,7],[50,7],[83,7],[83,93]],6:[[17,93],[17,7],[50,7],[83,7],[83,93],[50,93]]}[N]:{2:[[50,93],[50,7]],3:[[50,93],[86,32],[14,32]],4:[[50,93],[86,48],[50,7],[14,48]],5:[[50,93],[86,66],[86,27],[14,27],[14,66]],6:[[50,93],[86,70],[86,27],[50,7],[14,27],[14,70]]}[N];
const CP=BD?SP:{2:[[50,73],[50,26]],3:[[50,73],[68,59],[32,59]],4:[[50,75],[68,65],[50,26],[32,65]],5:[[50,73],[68,60],[61,36],[39,36],[32,60]],6:[[50,72],[67,60],[67,37],[50,26],[33,37],[33,60]]}[N];
const DECK=R4?[[31,81],[31,18]]:[[31,82],[80,60],[20,60]],PILE=[59,{3:39,4:46}[N]||49];
const NAMES={T:'10',J:'Jack',Q:'Queen',K:'King',A:'Ace'},many=(n,r)=>`${['No','One','Two','Three','Four'][n]} ${(NAMES[r]||r).toLowerCase()}${n>1||n===0?r==='6'?'es':'s':''}`;
let offline=false,voice=null,woke=false;
const MIC=off=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>${off?'<path d="M4 3l16 18" stroke-width="3"/>':''}</svg>`;
function paintVoice(){
 const show=mode==='online'&&!!voice,on=show&&voice.on;$('voice').hidden=!show;$('vEnd').hidden=!on;
 const h=on?MIC(voice.muted)+(voice.lostMic?'No mic':voice.muted?'Muted':'Mic on'):MIC()+'Voice';if($('vMic').dataset.h!==h){$('vMic').innerHTML=h;$('vMic').dataset.h=h}
 $('vMic').classList.toggle('live',on&&!voice.muted);$('vMic').setAttribute('aria-label',on?(voice.muted?'Unmute your microphone':'Mute your microphone'):'Join voice chat');
 document.querySelectorAll('.seat .mic').forEach(x=>x.remove());const extra=on?Object.values(voice.peers).filter(p=>!seats.some(s=>s.id===p.pid)).map(p=>p.name||'A guest'):[];$('crowd').hidden=!extra.length;$('crowd').textContent=extra.length?'Watching, in voice: '+extra.join(', '):'';if(!on)return;
 for(const el of document.querySelectorAll('.seat[data-i]')){const i=+el.dataset.i,s=seats[i];if(!s.id)continue;
  const p=s.id===me?{ok:true,muted:voice.muted}:Object.values(voice.peers).find(p=>p.pid===s.id);if(!p)continue;
  const b=document.createElement('span');b.className='mic'+(p.muted?' off':'')+(p.ok||p.via||p.tab?'':' wait')+(p.loud?' loud':'');b.innerHTML=MIC(p.muted);b.setAttribute('role','img');b.setAttribute('aria-label',p.muted?'Muted':p.ok||p.via||p.tab?'In voice chat':'Connecting to voice');el.append(b)}}
$('vMic').onclick=async()=>{if(voice.on)return voice.mute();$('vMic').disabled=true;
 try{await voice.join();msg=''}catch(e){msg=e?.name==='NotAllowedError'?window.BaazApp?'The microphone is not allowed. In your phone settings open Apps, Online Baithak, Permissions, allow Microphone, then tap Voice again.':'Your browser blocked the microphone. Allow it for this page in your browser settings, then tap Voice again.':e?.name==='NoSupport'?'Voice does not work in this browser. Open the link in Chrome or Safari.':'The microphone could not be started. Another app may be using it.'}
 $('vMic').disabled=false;render()};

async function newer(){try{const r=await fetch('version.txt?'+Date.now(),{cache:'no-store'});const t=(await r.text()).trim();if(r.ok&&/^[0-9a-f]{10}$/.test(t)&&t!=='ee851d45f1')$('fresh').hidden=false}catch{}}
$('fresh').onclick=()=>location.reload();setTimeout(newer,4000);setInterval(newer,120000);
window.inVoice=()=>!!voice?.on;
let checking=0;
async function voiceCheck(){
 const out=[];
 if(!voice)out.push('Join the online table first.');
 else if(!voice.on)out.push('You are not in voice. Close this menu and tap Voice.');
 else{const r=await voice.report(),nameOf=p=>seats?.find(s=>s.id===p.pid)?.name||p.name||'A player';
  out.push('Your microphone: '+(voice.lostMic?'taken by a call or another app. It comes back by itself when it is free.':voice.muted?'muted':r.level==null?'on, waiting for someone to join':r.level>.004?'working, it hears you':'on, but silent. Say something.'));
  if(!r.rows.length)out.push('No one else is in voice yet. Each player must tap Voice.');
  for(const p of r.rows)out.push(nameOf(p)+': '+(p.old?'has an old version of the game. Ask them to refresh the page. For now: ':'')+(p.ok?(p.blocked?'connected, but this phone blocked the sound. Tap the table once.':p.muted?'connected, muted':p.tab?(p.flowing?'connected through the table, a little late':'connected through the table, quiet now'):!p.flowing?'connected, but no sound is arriving':p.sound?'connected, you should hear them':'connected, quiet now')+(p.via?`, through ${nameOf({pid:p.via})}`:'')+(p.ok&&!p.old?(p.hears?'. They can hear you.':'. They cannot hear you yet.'):''):p.fails?`cannot connect (tried ${p.fails} time${p.fails>1?'s':''}). Try Wi-Fi.`:'connecting'))}
 $('vCheck').replaceChildren(...out.map(t=>{const d=document.createElement('div');d.className='row';d.textContent=t;return d}))}
$('menuBtn').addEventListener('click',()=>{voiceCheck();clearInterval(checking);checking=setInterval(()=>$('menu').open?voiceCheck():clearInterval(checking),1500)});
/* leaving the voice chat takes two taps, so that a slip of the finger does nothing */
const HANGUP='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.200 15.800c-.9-.9-1.200-2.200-.7-3.300C4.200 9.300 7.900 7.500 12 7.500s7.800 1.800 9.500 5c.5 1.100.2 2.400-.7 3.300l-.9.8c-.6.6-1.500.7-2.200.3l-2.300-1.400c-.6-.4-1-1-1-1.700v-1.600a9.600 9.600 0 0 0-4.800 0v1.600c0 .7-.4 1.300-1 1.700l-2.300 1.400c-.7.4-1.600.3-2.200-.3z" fill="currentColor"/></svg>',endAsk=on=>{const b=$('vEnd');clearTimeout(endAsk.t);b.classList.toggle('sure',on);b.innerHTML=on?'Leave?':HANGUP;if(on)endAsk.t=setTimeout(()=>endAsk(false),4000)};endAsk(false);
$('vEnd').onclick=()=>{if(!$('vEnd').classList.contains('sure'))return endAsk(true);endAsk(false);voice.leave();msg='';render()};

let mode='wait',db=null,game=null,server=null,seats=null,busy=false,msg='',timer=0,timerKey='',tries=0,want=null,listing=null,pics=null,one=null;const readOnly=false,sel=new Set();
const NOBODY=()=>Array.from({length:N},()=>({id:'',name:''})),EMPTY={v:0,phase:'lobby',score:[]},live={seats:null};
const solo=()=>mode==='solo',mine=()=>Here.on?Here.view:seats?seats.findIndex(s=>s.id===me):-1,isBot=i=>!seats[i].id,auto=i=>isBot(i)||(!solo()&&seats[i].away),active=i=>!isBot(i)&&!seats[i].away;
const nm=i=>!Here.on&&i===mine()?'You':isBot(i)?botName(code,i,seats):seats[i].name||'Player '+(i+1),are=(i,a,b)=>nm(i)+' '+(!Here.on&&i===mine()?a:b);
const seatRef=i=>db.doc('tables/main/seats/s'+i),gameRef=()=>db.doc('tables/main'),myName=()=>$('name').value.trim()||'Player';
/* whose move it is: in Thulla also the one who has been offered a last card */
const who=g=>g.offer&&K==='h'?g.offer.to:g.turn,actor=g=>g.phase==='over'?next(g):who(g),running=()=>game&&seats&&['rung','play','over'].includes(game.phase);

async function commit(x){
 if(!x||busy)return;sel.clear();
 if(solo()){game=x;render();return}
 const was=game;busy=true;msg='';game=x;render();
 try{const s=await gameRef().get();if((s.exists?s.data().v:0)!==was.v)throw'stale';await gameRef().set(x);tries=0}
 catch(e){if(e!=='stale')msg='That did not go through. Check your connection and try again.';tries++;game=server||was}
 busy=false;render()}
/* the name comes from the account; it is asked for here only if there is none */
const named=!!$('name').value.trim();
stayAwake(()=>running()&&(mine()>=0||Here.on));
/* the last sar: cards that lay face down stay face down for the others */
const signal=K==='r'||K==='v'?signals({get:()=>game,me:mine,render:()=>render(),wait:()=>mode==='wait',legal:(g,i)=>E.legal(g,i),friend:i=>active(mod(i+2)),cls:c=>cls(c[1]),face:c=>face(c),sound:k=>sound(k),mute:()=>mute,at:s=>spot(CP[mod(s-farBase(mine()))])}):null;
const sarBtn=RUNG||TRK?lastSar(()=>{const s=trickShow;if(!s?.done||mode==='wait'||!game||s.g.round!==game.round||game.phase==='lobby')return null;const m=mine();return s.g.trick.map(t=>({name:nm(t.s),won:t.s===s.g.winner,card:t.down&&t.s!==m?'<i class="card hid"></i>':`<i class="card ${cls(t.c[1])}" role="img" aria-label="${say(t.c)}">${face(t.c)}</i>`}))}):null;
Baithak.wire(me);const mates=(g,won)=>Baithak.add(Here.on?'here'+hereNo+':'+g.round:[code,g.round,g.v].join(':'),seats.map((s,i)=>({id:Here.on?s.name===$('name').value.trim()?me:'here '+s.name:s.id,name:s.name||'Player '+(i+1),won:won(i),in:!!s.id})).filter(x=>x.in));let hereNo=0;
const looks=tableDesign({code,db:()=>db,me,seats:()=>mode==='wait'?null:seats,mine,solo,sound:k=>sound(k)});
const chat=quickChat({db:()=>db,me,seats:()=>mode==='wait'?null:seats,mine:()=>Here.on?-1:mine(),solo,sound:k=>sound(k)});
const quit=async()=>{if(busy)return;busy=true;msg='Leaving the table';render();try{await one?.quit(live.seats,listing?.listed,true)}catch{}location.href='home.html'};
const deal=()=>commit(E.deal(game,Math.random,N));
/* a move of mine, tried again if someone else moved in the same instant */
function wish(ok,act){want={ok,act,r:game.round,left:4};push()}
function push(){const w=want,g=game;if(!w||busy||!g)return;if(g.round!==w.r||g.phase!=='play'||!w.ok(g)||w.left--<1){want=null;return}commit(w.act(g))}

async function sit(i){
 if(busy)return;if(!$('name').value.trim()){msg='Type your name first, then choose a seat.';render();$('name').focus();return}
 if(one&&mine()<0&&!await one.ok())return;if(busy)return;const old=mine();
 busy=true;msg='';
 try{const d=(await seatRef(i).get()).data();if(d?.id&&d.id!==me)msg='Someone just took that seat. Choose another.';
  else{await seatRef(i).set({id:me,name:myName()});if(old>=0&&old!==i)await seatRef(old).set({id:'',name:''})}}catch{msg='That did not go through. Check your connection and try again.'}
 busy=false;render()}
async function free(i){try{await seatRef(i).set({id:'',name:''})}catch{}render()}
function reset(){talkPrev=bubble=want=trickShow=null;roundSeen=null;laidSeen='';msg='';timerKey='';sel.clear()}
/* alone against bots: the seat already taken at the table is kept; in Ludo a colour is chosen first if there is none */
let hue=false;
/* white or dark letters, whichever is easier to read on this colour */
const inkOn=c=>{const[r,g,b]=[1,3,5].map(i=>{const v=parseInt(c.slice(i,i+2),16)/255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4}),l=.2126*r+.7152*g+.0722*b;return 1.05/(l+.05)>(l+.05)/.066?'#fff':'#2b2118'};
/* together on this phone */
const openGame=()=>BD||!!(CG&&VIEWS[K].nohand);
function goHere(names,opts){hereNo=Date.now();hue=false;mode='solo';reset();roundSeen=0;seats=Here.begin(names);game=E.deal({...EMPTY,opts:{...game?.opts,...opts}},Math.random,N);render()}
function askHere(){Here.ask_(N,$('name').value.trim(),i=>TM?`Seat ${i+1}, team ${TEAM[i%2]}`:`Seat ${i+1}`,goHere,W?.opts?o=>W.opts(o,N):null)}
const farBase=m=>Here.on?K==='l'?0:BD&&K!=='n'?Math.max(0,seats.findIndex(s=>s.id)):Here.last:m<0||K==='l'?0:m;
function goSolo(i){Here.stop();if(i==null){i=!solo()&&seats?mine():-1;if(i<0&&K==='l'){hue=true;return render()}}hue=false;mode='solo';reset();roundSeen=0;seats=NOBODY();seats[Math.max(i,0)]={id:me,name:''};game=E.deal({...EMPTY,opts:game?.opts},Math.random,N);render()}
function goOnline(){Here.stop();mode='wait';reset();game=server;seats=live.seats;if(game&&seats)mode='online';render()}

/* Quiet players: after 30 seconds on their turn a bot plays for them until they touch the page. */
const IDLE=window.IDLE_MS||T.idle||30000;let nagged=-1,seenV=-1,seenAt=0,marking=false;
async function setAway(i,away){if(marking||!seats[i]?.id)return;marking=true;try{await seatRef(i).set({id:seats[i].id,name:seats[i].name,away})}catch{}marking=false}
function wake(){const m=mode==='online'&&seats?mine():-1;if(m>=0&&seats[m].away)setAway(m,false)}
for(const e of['pointerdown','keydown'])addEventListener(e,wake,true);
document.addEventListener('visibilitychange',()=>{if(!document.hidden){seenAt=Date.now();wake()}});
function clock(){
 document.querySelectorAll('.clock').forEach(x=>x.remove());if(mode!=='online'||!running())return;
 if(game.v!==seenV||dealLeft()>0){seenV=game.v;seenAt=Date.now()}
 const a=actor(game),m=mine();if(!active(a)||!seats.some((s,i)=>i!==a&&active(i))){seenAt=Date.now();return}
 if(game.left&&game.phase==='play'){seenAt=Date.now();return}/* the chess clock decides instead */
 const left=Math.ceil((seenAt+IDLE-Date.now())/1000);
 if(left===15&&IDLE>=25000&&nagged!==game.v){nagged=game.v;const b=seats.findIndex((s,i)=>i!==a&&isBot(i));if(b>=0){speak(b,'slow',0,true);render()}}
 if(left<=15){const el=document.querySelector(`.seat[data-i="${a}"]`);if(el){const s=document.createElement('span');s.className='clock';s.textContent=Math.max(left,0);el.append(s)}}
 if(m>=0&&m!==a&&active(m)&&left<=-4*seats.filter((s,i)=>i!==a&&active(i)&&i<m).length)setAway(a,true)}
setInterval(clock,1000);
/* chess clocks: thinking time is measured on this phone, from the moment the turn reached it */
const turnFrom=new Map(),turnStart=g=>{const k=g.round+':'+g.fen;if(!turnFrom.has(k)){turnFrom.set(k,turnFrom.size?Date.now():Math.min(Date.now(),g.since||Date.now()));if(turnFrom.size>40)turnFrom.delete(turnFrom.keys().next().value)}return turnFrom.get(k)};
if(K==='c'){Knight.used=g=>Math.max(0,Date.now()-turnStart(g));
 setInterval(()=>{const g=game;if(!g?.left||!seats||mode==='wait')return;const play=g.phase==='play',gone=play?Knight.used(g):0;document.querySelectorAll('.ctime').forEach(e=>{const i=+e.dataset.t,ms=g.left[i]-(play&&g.turn===i?gone:0);e.textContent=W.time(ms);e.classList.toggle('run',play&&g.turn===i);e.classList.toggle('low',ms<30000)});
  if(play&&!busy&&mine()>=0){const over=gone-g.left[g.turn];if(over>=(g.turn===mine()||auto(g.turn)?0:2500))commit(Knight.timeout(g))}},250)}
function drive(){
 const on_=()=>auto(actor(game))||game.phase==='over'&&game.more;/* a longer match goes on by itself */
 if(!running()||!on_()||mine()<0&&!Here.on||(!solo()&&seats[mine()].away)||busy)return;
 const rank=Here.on?0:seats.filter((s,i)=>active(i)&&i<mine()).length,key=[mode,game.v,rank,tries].join();if(key===timerKey)return;timerKey=key;clearTimeout(timer);
 const g=game,wait=g.phase==='over'?Math.max(1200,(g.more?K==='w'||K==='j'?8000:11000:20000)-(Date.now()-overAt))/* time for people to choose: play again or leave */:BD?K==='l'?(g.missed?2400:g.dice.length||g.moved?900:g.shown?.out?1700:1000):K==='s'?1900:K==='n'?Math.max(0,W.until-Date.now())+1300:1100:CG&&!TRK?K==='j'?1300:K==='w'?g.stage==='call'?2600:4200:K==='e'?2300:K==='p'?2000:1500:LC?g.one>=0&&g.one!==g.turn&&active(g.one)?4500:g.last.caught?2600:g.last.k==='pick'?2000:1400:K==='b'?g.reveal?4300:g.last?3300:1500:E.full(g)?2400:950;
 timer=setTimeout(()=>{timerKey='';if(busy||!running()||!on_())return;game.phase==='over'?deal():commit(signal?signal.bot(Think.move(K,E,game),game):Think.move(K,E,game))},wait+dealLeft()+showLeft()+rank*4000+Math.min(tries,5)*1500)}

/* Card sounds, made in the page. Phones allow sound only after the first tap. */
function boom(){if(boom.c!==ac){boom.c=ac;boom.g=ac.createGain();boom.g.connect(ac['destination'])}boom.g.gain.value=window.inVoice?.()?.3:1;return boom.g}
let shoutBuf=null,ac=null,hiss=null,mute=load('rung-sound')==='off';
function unlock(){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state!=='running')ac.resume().catch(()=>{});
 if(shoutBuf===null&&window.HEE){shoutBuf=false;fetch('heee.mp3?1').then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(b=>new Promise((y,n)=>ac.decodeAudioData(b,y,n))).then(b=>shoutBuf=b).catch(()=>setTimeout(()=>shoutBuf=null,20000))}
 if(!hiss){hiss=ac.createBuffer(1,ac.sampleRate*.25,ac.sampleRate);const d=hiss.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}}catch{}}
for(const e of['pointerdown','pointerup','keydown'])addEventListener(e,unlock,true);
function puff(t,len,from,to,vol,q){const s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();s.buffer=hiss;b.type='bandpass';b.Q.value=q;b.frequency.setValueAtTime(from,t);b.frequency.exponentialRampToValueAtTime(to,t+len);
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+len);s.connect(b).connect(g).connect(boom());s.start(t,Math.random()*.1);s.stop(t+len+.02);return s}
let dealing_=[];
function sound(kind){if(mute||document.hidden||!ac||!hiss||ac.state!=='running')return;const t=ac.currentTime+.01;
 if(kind==='deal'){dealing_=[];for(let k=0;k<TOTAL;k++)dealing_.push(puff(t+k*STEP/1000,.075,3400+k%6*160,1300,.34,.9))}
 else if(kind==='climb'||kind==='slide'){const up=kind==='climb',tone=(type,f,s,e,v,to)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,s);if(to)o.frequency.exponentialRampToValueAtTime(to,s+e);g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(v,s+.015);g.gain.setValueAtTime(v,s+e*.55);g.gain.exponentialRampToValueAtTime(.0001,s+e);o.connect(g).connect(boom());o.start(s);o.stop(s+e+.02);return o};
  if(up){/* up the rungs, then a small cheer */[523,587,659,784,880,1047].forEach((f,k)=>{tone('triangle',f,t+k*.1,.16,.2);tone('sine',f*2,t+k*.1,.1,.05)});[1047,1319,1568].forEach((f,k)=>tone('triangle',f,t+.64+k*.03,.6,.11));tone('sine',2093,t+.76,.5,.06)}
  else{/* a hiss, a long slide down and a sad end */puff(t,.45,6500,4200,.32,.5);const o=tone('triangle',880,t+.05,.85,.2,165),w=ac.createOscillator(),d=ac.createGain();w.frequency.value=9;d.gain.value=22;w.connect(d).connect(o.frequency);w.start(t+.05);w.stop(t+.92);tone('sawtooth',196,t+.95,.24,.13,185);tone('sawtooth',165,t+1.2,.7,.15,117)}}
 else if(kind==='heee'&&shoutBuf){/* Afzaal's own voice */const s=ac.createBufferSource(),g=ac.createGain();s.buffer=shoutBuf;g.gain.value=.7;s.connect(g).connect(boom());s.start(t)}
 else if(kind==='heee'){/* until the recording has loaded: */ /* a crowd shouting "Heeeee!": some voices on the vowel ee, a breath of h first */
  puff(t,.16,2200,3000,.3,.8);const out=ac.createGain();out.gain.setValueAtTime(.0001,t);out.gain.exponentialRampToValueAtTime(2.6,t+.14);out.gain.setValueAtTime(2.6,t+1.15);out.gain.exponentialRampToValueAtTime(.0001,t+1.75);out.connect(boom());
  [[300,4,.5],[2250,9,.75],[3000,10,.5]].forEach(([f,q,v])=>{const b=ac.createBiquadFilter(),g=ac.createGain();b.type='bandpass';b.frequency.value=f;b.Q.value=q;g.gain.value=v;b.connect(g).connect(out);
   [147,165,196,247,294].forEach((n,k)=>{const o=ac.createOscillator(),l=ac.createOscillator(),d=ac.createGain(),m=ac.createGain(),s=t+.03+k*.025;o.type='sawtooth';o.frequency.setValueAtTime(n*.86,s);o.frequency.exponentialRampToValueAtTime(n*1.08,s+.35);o.frequency.setValueAtTime(n*1.08,s+1.05);o.frequency.exponentialRampToValueAtTime(n*.8,s+1.7);l.frequency.value=4.6+k*.5;d.gain.value=n*.014;l.connect(d).connect(o.frequency);m.gain.value=.17;o.connect(m).connect(b);o.start(s);l.start(s);o.stop(t+1.8);l.stop(t+1.8)})})}
 else if(kind==='sad'){[392,370,349,311].forEach((f,k)=>{const o=ac.createOscillator(),g=ac.createGain(),s=t+k*.17,e=k===3?.55:.16;o.type='sawtooth';o.frequency.setValueAtTime(f,s);if(k===3)o.frequency.linearRampToValueAtTime(f*.88,s+e);g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(.07,s+.02);g.gain.exponentialRampToValueAtTime(.0001,s+e);o.connect(g).connect(boom());o.start(s);o.stop(s+e+.02)})}
 else if(kind==='win'||kind==='pass'){(kind==='win'?[523,659,784,1047,1319]:[784,587,784,988]).forEach((f,k)=>{const o=ac.createOscillator(),g=ac.createGain(),s=t+k*.11,e=k>2?.5:.2;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(.2,s+.012);g.gain.exponentialRampToValueAtTime(.0001,s+e);o.connect(g).connect(boom());o.start(s);o.stop(s+e+.02)})}
 else if(kind==='gather'){for(let k=0;k<N;k++)puff(t+k*GAP/1000,.13,900,2600,.3,.7)}
 else if(kind==='thap'){puff(t,.05,2600,500,1,.6);puff(t,.3,420,70,1,.5);for(const[f,to,v,l]of[[150,36,1,.42],[95,48,.6,.3]]){const o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(to,t+l*.8);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+l);o.connect(g).connect(boom());o.start(t);o.stop(t+l+.02)}/* cups and cards rattle */for(const[d,v]of[[.11,.3],[.17,.22],[.24,.15],[.33,.09]])puff(t+d,.04,3600,1900,v,2)}
 else if(kind==='khaal'){for(const d of[.15,.47]){puff(t+d,.03,5200,2600,1,.9);puff(t+d,.07,1500,500,.9,.8)}puff(t+.9,.07,2300,700,.8,.8)}
 else{puff(t,.07,2300,700,.95,.8);const o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(190,t);o.frequency.exponentialRampToValueAtTime(75,t+.09);g.gain.setValueAtTime(.4,t);g.gain.exponentialRampToValueAtTime(.0001,t+.11);o.connect(g).connect(boom());o.start(t);o.stop(t+.13)}}
function soundBtn(){$('sndBtn').textContent='Game sounds: '+(mute?'off':'on')}
$('sndBtn').onclick=()=>{mute=!mute;save('rung-sound',mute?'off':'on');soundBtn();if(mute){for(const s of dealing_)try{s.stop()}catch{}}else sound('play')};soundBtn();


/* Dealing */
const STEP=36,FLY=380,GAP=75,GLIDE=430,HOLD=1000,calm=()=>document.hidden||matchMedia('(prefers-reduced-motion:reduce)').matches;let dealAt=0,roundSeen=null;
/* Closed Rung: the card itself lies face up for a moment, then its owner takes it back */
const SHOW=3000;let showTill=0;const showLeft=()=>Math.max(0,showTill-Date.now());
function showRung(){const g=game;showTill=Date.now()+SHOW;setTimeout(()=>{if(game?.round===g.round){showTill=0;if(!calm())flyCards([{c:(g.up13||g.opened).c,from:spot([50,46])}],SP[mod(g.caller-(farBase(mine())))],0);sound('gather');render()}},SHOW)}
const dealLeft=()=>dealAt?Math.max(0,dealAt+STEP*TOTAL+FLY-Date.now()):0;
const spot=(p)=>{const r=$('table').getBoundingClientRect();return[r.left+r.width*p[0]/100,r.top+r.height*p[1]/100]},chair=(i,base)=>spot(SP[mod(i-base)]);
/* first game of Rung: turn cards up until somebody gets a Jack, then deal */
const TS=170,tossTime=g=>g.toss?g.toss.cards.length*TS+1900:0;let tossing=0;
function tossShow(base){const g=game,ms=tossTime(g),box=$('deal');box.textContent='';tossing=Date.now()+ms;dealAt=tossing;
 requestAnimationFrame(()=>{g.toss.cards.forEach((c,k)=>{const i=(g.toss.from+k)%N,[sx,sy]=spot([50,46]),p=SP[mod(i-base)],q=CP[mod(i-base)],[ex,ey]=spot([(p[0]+q[0]*2)/3,(p[1]+q[1]*2)/3]),e=box.appendChild(document.createElement('span')),j=c[0]==='J',turn=(k*37%16)-8;e.className='card played '+cls(c[1])+(j?' jack':'');e.innerHTML=face(c);
   e.animate([{transform:`translate(${sx}px,${sy}px) translate(-50%,-50%) scale(.6)`,opacity:0},{transform:`translate(${ex}px,${ey}px) translate(-50%,-50%) rotate(${turn}deg) scale(${j?1.25:1})`,opacity:1}],{duration:260,delay:k*TS,easing:'ease-out',fill:'both'});if(k%2===0||j)setTimeout(()=>{if(game?.round===g.round)sound('play')},k*TS)})});
 setTimeout(()=>{box.textContent='';if(game?.round===g.round){tossing=0;if(game.v===g.v||game.phase!=='over')dealShow(base,true);render()}},ms);setTimeout(render,ms-1790)}
function dealShow(base,again){
 if(calm())return;if(!again&&game.toss)return tossShow(base);dealAt=Date.now();sound('deal');const g=game,d=g.dealer,box=$('deal');box.textContent='';
 requestAnimationFrame(()=>{const[dx,dy]=chair(d,base),at=(x,y,t,s=1)=>`translate(${x}px,${y}px) rotate(${t}deg) scale(${s})`,pile=[0,1,2].map(k=>{const c=box.appendChild(document.createElement('div'));c.style.transform=at(dx+k*2,dy-k*2-6,k*4-4);return c});
  for(let k=0;k<TOTAL;k++){const to=mod(d+1+k),[x,y]=chair(to,base),own=to===mine(),c=box.appendChild(document.createElement('div')),t=(k*47%50)-25,ex=own?innerWidth/2+(k%7-3)*26:x,ey=own?y+80:y;
   c.style.transform=at(dx,dy-6,0);c.animate([{transform:at(dx,dy-6,0),opacity:0},{transform:at(dx,dy-6,0),opacity:1,offset:.03},{transform:at((dx+ex)/2,(dy+ey)/2-22,t*4,1.12),offset:.5},{transform:at(ex,ey,t+180,.8),opacity:1,offset:.9},{transform:at(ex,ey,t,.7),opacity:0}],{duration:FLY,delay:k*STEP,easing:'ease-out',fill:'both'}).onfinish=()=>c.remove()}
  setTimeout(()=>pile.forEach(c=>c.remove()),STEP*TOTAL);setTimeout(()=>{box.textContent='';dealAt=0;render()},STEP*TOTAL+FLY+30)})}

/* A finished turn stays on show, then its cards move to where they belong: the pile, a team's deck, or the player who has to pick them up. */
let trickShow=null,laidSeen='';const laid=g=>g.k*100+(E.full(g)?99:g.trick.length);
const goal=(g,base)=>K==='a'?SP[mod(g.winner-base)]:K==='m'?DECK2[g.winner%2===base%2?0:1]:RUNG?g.took>=0?DECK[R4?(g.took===base%2?0:1):mod(g.took-base)]:PILE:g.pickup>=0?SP[mod(g.pickup-base)]:[50,49];
function flyCards(list,to,base){const[ex,ey]=spot(to),at=(x,y,t,z)=>`translate(${x}px,${y}px) translate(-50%,-50%) rotate(${t}deg) scale(${z})`;
 list.forEach((t,k)=>{const[x,y]=t.from,c=document.createElement('span');c.className=t.c?'card played '+cls(t.c[1]):'card played hid';if(t.c)c.innerHTML=face(t.c);$('deal').append(c);
  c.animate([{transform:at(x,y,0,1)},{transform:at((x+ex)/2,(y+ey)/2,k%2?14:-14,.95),offset:.45},{transform:at(ex,ey,k%2?6:-6,.58),opacity:1,offset:.92},{transform:at(ex,ey,0,.55),opacity:0}],{duration:GLIDE,delay:k*GAP,easing:'ease-in-out',fill:'both'}).onfinish=()=>c.remove()})}
function gather(base){const s=trickShow;s.done=true;clearTimeout(s.t);if(calm()){s.landed=true;return}
 sound('gather');flyCards([...s.g.trick].reverse().map(t=>({c:t.down&&t.s!==mine()?null:t.c,from:spot(CP[mod(t.s-base)])})),goal(s.g,base),base);
 if(s.g.taken&&s.g.took>=0&&s.g.taken>1)flyCards(Array.from({length:Math.min(6,s.g.taken-1)},()=>({from:spot(PILE)})),goal(s.g,base),base);
 setTimeout(()=>{s.landed=true;render()},GAP*(s.g.trick.length-1)+GLIDE-30)}
function watch(base){const g=game;if(!g.hands||K==='b'||LC||BD||CG&&!TRK){trickShow=null;return}
 const k=g.round+':'+laid(g),seen=+laidSeen.split(':')[0]===g.round;
 if(trickShow&&trickShow.g.round!==g.round)trickShow=null;if(trickShow&&!trickShow.done&&trickShow.k!==k)gather(base);
 if(E.full(g)&&trickShow?.k!==k){const s=trickShow={k,g,done:!seen,landed:!seen};if(seen)s.t=setTimeout(()=>{if(trickShow===s&&!s.done){gather(farBase(mine()));render()}},g.pickup>=0?HOLD+400:HOLD)}}

let phaseSeen='',partyT=[],overAt=0,showLoser=false;
function partyEnd(){partyT.forEach(clearTimeout);partyT=[];$('party').textContent=''}
function banner(t,big,small,base,ms){const r=$('table').getBoundingClientRect(),d=document.createElement('div'),b=document.createElement('strong');d.className='cheerb t'+t;d.style.left=r.left+r.width/2+'px';d.style.top=r.top+r.height*.47+'px';b.textContent=big;d.append(b,small);$('party').append(d);partyT.push(setTimeout(()=>d.remove(),ms))}
function confetti(t,n){
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 const r=$('table').getBoundingClientRect(),col=t?['#7fe0d6','#fff6e8','#3fa9d8']:['#ffc94d','#fff6e8','#ff8a1f'];
 for(let k=0;k<n;k++){const c=$('party').appendChild(document.createElement('i')),left=k%2,x=r.left+(left?0:r.width),y=r.top+r.height*.75,tx=r.left+r.width*(left?.05+Math.random()*.75:.95-Math.random()*.75),up=r.top+r.height*Math.random()*.3,s=Math.random()*900-450;
  c.style.background=col[k%3];c.animate([{transform:`translate(${x}px,${y}px)`,easing:'cubic-bezier(.1,.7,.4,1)'},{transform:`translate(${(x+tx*2)/3}px,${up}px) rotate(${s}deg)`,offset:.35,easing:'ease-in'},{transform:`translate(${tx}px,${innerHeight+30}px) rotate(${s*2.4}deg)`}],{duration:1700+Math.random()*900,delay:Math.random()*350,fill:'both'}).onfinish=()=>c.remove()}}

function party(){partyEnd();if(document.hidden)return;const g=game,m=mine(),wait=BD?K==='s'?1400:K==='n'?g.shot.ms+900:700:K==='b'||LC||CG&&!TRK?900:HOLD+GAP*N+GLIDE+200,later=(f,t)=>partyT.push(setTimeout(()=>{if(game?.round===g.round&&game.phase==='over')f()},t));
 if(g.more)return;celebrate(K,g,N,later,wait,sound);
 later(()=>{if(K==='h'){showLoser=true;render();if(g.loser>=0&&g.loser!==m){sound('win');confetti(1,40)}return}
  if(g.won<0)return banner(0,BD?'A draw!':'Level!',BD?'Nobody wins this game':'Nobody wins this round',0,2900);
  const ours=m>=0&&E.side(m,g)===g.won;sound('win');confetti(g.won%2,ours?70:40);banner(g.won,CG&&VIEWS[K].title?.(g)||R4&&g.gc>=0&&`GC to Team ${TEAM[g.gc]}!`||(g.team?ours?'Your pair wins!':`${nm(g.won)} and ${nm(g.won+2)} win!`:TM?ours?'Your team wins!':`Team ${TEAM[g.won]} wins!`:ours?'You win!':`${nm(g.won)} wins!`),CG&&VIEWS[K].small?VIEWS[K].small(g):TM?[0,1,2,3].filter(i=>i%2===g.won).map(nm).join(', '):K==='t'?`${g.got[g.won]} sars`:BD?K==='c'?g.why==='resign'?'By resignation':g.why==='time'?'On time':'Checkmate':g.big?.length?'A big win!':'Well played':'All cards gone',0,3000)},wait)}

const LINES={rung:[['Mera rung {S}!','میرا رنگ {U}!','मेरा रंग {H}!','My rung is {E}!'],['{S} rung hai, sambhal ke!','{U} رنگ ہے، سنبھل کے!','{H} रंग है, संभल के!','{E} is rung. Watch out!']],
 sar:[['Yeh sar mera!','یہ سر میرا!','ये सर मेरा!','That one is mine!'],['Wah! Kya patta tha!','واہ! کیا پتا تھا!','वाह! क्या पत्ता था!','Wow, what a card!'],['Aise khelte hain!','ایسے کھیلتے ہیں!','ऐसे खेलते हैं!','That is how you play!']],
 take:[['Saare sar idhar lao!','سارے سر ادھر لاؤ!','सारे सर इधर लाओ!','All those sars are mine!'],['Lao bhai, sab mere!','لاؤ بھائی، سب میرے!','लाओ भाई, सब मेरे!','Hand them over, all mine!']],
 cut:[['Oho! Kaat diya!','اوہو! کاٹ دیا!','ओहो! काट दिया!','Oh no, it got cut!'],['Rung maar diya, yaar!','رنگ مار دیا، یار!','रंग मार दिया, यार!','You played rung on it!']],
 deal:[['Chalo, patte baant raha hoon.','چلو، پتے بانٹ رہا ہوں۔','चलो, पत्ते बाँट रहा हूँ।','Here come the cards.']],
 won:[['Main jeet gaya!','میں جیت گیا!','मैं जीत गया!','I won!'],['Maza aa gaya!','مزہ آ گیا!','मज़ा आ गया!','That was fun!']],
 lost:[['Agli baar dekh lenge!','اگلی بار دیکھ لیں گے!','अगली बार देख लेंगे!','Next time, just wait!']],
 slow:[['Jaldi karo bhai!','جلدی کرو بھائی!','जल्दी करो भाई!','Hurry up, please!']],
 thulla:[['Yeh lo thulla!','یہ لو ٹھلا!','ये लो ठुल्ला!','Here is a thulla for you!'],['Uthao saare patte!','اٹھاؤ سارے پتے!','उठाओ सारे पत्ते!','Pick them all up!']],
 ouch:[['Arre yaar, phir se!','ارے یار، پھر سے!','अरे यार, फिर से!','Oh no, not again!'],['Mera kya qasoor tha?','میرا کیا قصور تھا؟','मेरा क्या क़सूर था?','What did I do?']],
 safe:[['Main bach gaya!','میں بچ گیا!','मैं बच गया!','I am safe!']],
 closed:[['Mera rung band hai!','میرا رنگ بند ہے!','मेरा रंग बंद है!','My rung is closed!'],['Bujho to jaanein!','بوجھو تو جانیں!','बूझो तो जानें!','Guess what it is!']],openrung:[['Rung dikhao!','رنگ دکھاؤ!','रंग दिखाओ!','Show the rung!'],['Rung kholo bhai!','رنگ کھولو بھائی!','रंग खोलो भाई!','Open the rung!']],
 give:[['Le lo yaar, aakhri patta!','لے لو یار، آخری پتا!','ले लो यार, आख़िरी पत्ता!','Take it, friend, my last card!']],takeit:[['Lao, de do!','لاؤ، دے دو!','लाओ, दे दो!','Fine, give it to me!']],refuse:[['Nahin bhai, khud khelo!','نہیں بھائی، خود کھیلو!','नहीं भाई, ख़ुद खेलो!','No, play it yourself!']],
 chori:[['Chori ho gayi!','چوری ہو گئی!','चोरी हो गई!','Stolen!'],['Yeh patte mere!','یہ پتے میرے!','ये पत्ते मेरे!','These are mine now!']],robbed:[['Arre, mere patte!','ارے، میرے پتے!','अरे, मेरे पत्ते!','Hey, my cards!'],['Chor! Chor!','چور! چور!','चोर! चोर!','Thief! Thief!']],
 heera:[['Heera mil gaya!','ہیرا مل گیا!','हीरा मिल गया!','I got a Heera!'],['Wah! Qismat dekho!','واہ! قسمت دیکھو!','वाह! क़िस्मत देखो!','Look at my luck!']],chandi:[['Arre, phir Chandi!','ارے، پھر چاندی!','अरे, फिर चाँदी!','Oh no, Chandi again!']],
 chits:[['Parchiyan uthao!','پرچیاں اٹھاؤ!','पर्चियाँ उठाओ!','Pick up your slips!']],mywaz:[['Mera Wazeer kaun?','میرا وزیر کون؟','मेरा वज़ीर कौन?','Who is my Wazeer?']],findchor:[['Wazeer, Chor ka pata lagao!','وزیر، چور کا پتا لگاؤ!','वज़ीर, चोर का पता लगाओ!','Wazeer, find the Chor!']],gotchor:[['Pakar liya Chor!','پکڑ لیا چور!','पकड़ लिया चोर!','I caught the Chor!']],freechor:[['Haha, main bach gaya!','ہاہا، میں بچ گیا!','हाहा, मैं बच गया!','Haha, I got away!']],seep:[['Seep! Farsh saaf!','سیپ! فرش صاف!','सीप! फ़र्श साफ़!','Seep! The floor is clear!']],
 laugh:[['Mask mubarak ho!','ماسک مبارک ہو!','मास्क मुबारक हो!','Enjoy the mask!']],
 claim:[['{N} {R}!','{NU} {RU}!','{NH} {RH}!','{N4} {R4}!']],
 call:[['Jhoot! Patte dikhao!','جھوٹ! پتے دکھاؤ!','झूठ! पत्ते दिखाओ!','Bluff! Show the cards!']],
 caught:[['Oho, pakra gaya!','اوہو، پکڑا گیا!','ओहो, पकड़ा गया!','Oh no, you caught me!']],
 honest:[['Dekha? Sach bola tha!','دیکھا؟ سچ بولا تھا!','देखा? सच बोला था!','See? I told the truth!']]};
if(LC)LINES.lastcard=[['Last card!','لاسٹ کارڈ!','लास्ट कार्ड!','Last card!'],['Bas ek patta bacha hai!','بس ایک پتا بچا ہے!','बस एक पत्ता बचा है!','Only one card left!']];
if(BD)Object.assign(LINES,{potted:[['Goti andar!','گوٹی اندر!','गोटी अंदर!','In it goes!'],['Kya nishana hai!','کیا نشانہ ہے!','क्या निशाना है!','What a shot!']],rani:[['Rani meri!','رانی میری!','रानी मेरी!','The queen is mine!']],ouch2:[['Arre, striker chala gaya!','ارے، اسٹرائیکر چلا گیا!','अरे, स्ट्राइकर चला गया!','Oh no, my striker!']],took:[['Goti maar di!','گوٹی مار دی!','गोटी मार दी!','Got one of yours!'],['Yeh gayi!','یہ گئی!','ये गई!','That one is gone!']],ladder:[['Seerhi mil gayi!','سیڑھی مل گئی!','सीढ़ी मिल गई!','A ladder for me!']],snake:[['Hai! Saanp ne kaat liya!','ہائے! سانپ نے کاٹ لیا!','हाय! साँप ने काट लिया!','Oh no, a snake got me!']],crown:[['Badshah ban gaya!','بادشاہ بن گیا!','बादशाह बन गया!','I made a king!']],six:[['Chhakka!','چھکا!','छक्का!','A six!'],['Phir se chhakka mere paas!','پھر سے باری میری!','फिर से बारी मेरी!','I roll again!']],
 hitone:[['Goti maar di!','گوٹی مار دی!','गोटी मार दी!','Sent you home!'],['Wapas jao bhai!','واپس جاؤ بھائی!','वापस जाओ भाई!','Back you go!']],homeone:[['Goti ghar pahunch gayi!','گوٹی گھر پہنچ گئی!','गोटी घर पहुँच गई!','One is home!']],
 chk:[['Sheh! Raja bachao!','شہ! بادشاہ بچاؤ!','शह! राजा बचाओ!','Check! Save your king!']]});
const SUIT={S:['Hukum','حکم','हुकुम','Spades'],H:['Paan','پان','पान','Hearts'],C:['Chirya','چڑیا','चिड़िया','Clubs'],D:['Eent','اینٹ','ईंट','Diamonds']};
const NUM=[,['Ek','ایک','एक','One'],['Do','دو','दो','Two'],['Teen','تین','तीन','Three'],['Chaar','چار','चार','Four']];
const RNK={2:['Dukki','دکی','दुक्की','two'],3:['Tikki','تکی','तिक्की','three'],4:['Chauka','چوکا','चौका','four'],5:['Panja','پنجا','पंजा','five'],6:['Chhakka','چھکا','छक्का','six'],7:['Satta','ستا','सत्ता','seven'],8:['Aththa','اٹھا','अट्ठा','eight'],9:['Nehla','نہلا','नहला','nine'],T:['Dehla','دہلا','दहला','ten'],J:['Ghulam','غلام','ग़ुलाम','jack'],Q:['Begum','بیگم','बेगम','queen'],K:['Badshah','بادشاہ','बादशाह','king'],A:['Ikka','اکا','इक्का','ace']};
const botPitch=i=>(botAt(code,i,seats)[2]==='f'?[1.25,1.4,1.15,1.5,1.3,1.2]:[.75,.95,.85,1.05,.65,.9])[i];
let botTalk=load('rung-bots')||'ur',talkPrev=null,bubble=null,talkT=0;
/* Inside the Android app the phone's voice comes through the app. */
const APP=window.BaazApp,appVoice=APP&&!window.speechSynthesis;
if(appVoice)window.SpeechSynthesisUtterance=class{constructor(t){this.text=t}};
const synth=appVoice?{getVoices:()=>String(APP.voices()).split(',').filter(Boolean).map(lang=>({lang})),speak:u=>{if(u.text.trim())APP.speak(u.text,u.lang||'en-IN',u.pitch||1,u.rate||1,u.volume??1)},cancel:()=>APP.hush()}:window.speechSynthesis;let primed=false,uttering=[];
try{synth?.getVoices();synth?.addEventListener?.('voiceschanged',()=>synth.getVoices())}catch{} /* phones load their voices late */
function prime(){if(primed||!synth||botTalk==='off')return;primed=true;try{const u=new SpeechSynthesisUtterance(' ');u.volume=0;synth.speak(u)}catch{}}
addEventListener('pointerup',prime,true);

function speak(i,kind,pick,big){
 if(botTalk==='off'||document.hidden||(bubble&&!big&&bubble.until>Date.now()))return;const s=SUIT[game.rung]||[],n=NUM[game.last?.cards?.length]||[],r=RNK[game.rank]||[],set=LINES[kind];
 const L=set[pick%set.length].map((t,k)=>t.replace(/\{[SUHE]\}/,s[k]).replace(/\{N[UH4]?\}/,n[k]).replace(/\{R[UH4]?\}/,(r[k]||'')+(k===3&&game.last?.cards?.length>1?(game.rank==='6'?'es':'s'):'')));
 bubble={i,text:botTalk==='en'?L[3]:L[LANG.ur?1:0],until:Date.now()+2600};clearTimeout(talkT);talkT=setTimeout(()=>{bubble=null;render()},2650);if(!synth)return;
 try{const vs=synth.getVoices(),by=p=>vs.find(v=>v.lang.toLowerCase().replace('_','-').startsWith(p)),v=botTalk==='en'?by('en-in')||by('en'):by('ur')||by('hi')||by('en'),lang=v?v.lang.slice(0,2).toLowerCase():vs.length||botTalk==='en'?'en':'hi';
  const u=new SpeechSynthesisUtterance(lang==='ur'?L[1]:lang==='hi'?L[2]:L[3]);if(v){u.voice=v;u.lang=v.lang}else u.lang=lang==='hi'?'hi-IN':'en-IN';u.volume=window.inVoice?.()?.3:1;u.pitch=botPitch(i);u.rate=[1,1.1,.95,1.12,.92,1.05][i];uttering=[...uttering.slice(-3),u];if(synth.paused)synth.resume();synth.speak(u)}catch{}}
function talk(){const g=game,p=talkPrev;talkPrev=g;if(!p||!g||!g.hands&&!BD||g===p||g.v<=p.v)return;banter(K,g,p,sound);
 const pick=Math.floor(dice(g,9)*12),odd=k=>dice(g,k),bot=i=>i>=0&&isBot(i),soon=(i,kind,t)=>setTimeout(()=>{if(game?.round===g.round&&isBot(i)){speak(i,kind,pick,true);render()}},t);
 if(g.round!==p.round){if(bot(g.dealer)&&!BD)speak(g.dealer,K==='w'||K==='j'?'chits':'deal',pick,true);return}
 if(K==='j'&&g.phase==='play'){const l=g.last;if(l&&bot(l.s)&&(l.c==='H'||l.c==='C'&&odd(5)<.35))speak(l.s,l.c==='H'?'heera':'chandi',pick,true);return}
 if(K==='w'){const w=E.who(g,'W'),c=E.who(g,'C'),b=E.who(g,'B');if(g.stage==='guess'&&g.phase==='play'){if(bot(b)){speak(b,'mywaz',pick,true);soon(b,'findchor',2700)}}else if(g.phase==='over'){if(g.right&&bot(w))speak(w,'gotchor',pick,true);else if(!g.right&&bot(c))speak(c,'freechor',pick,true)}return}
 if(K==='p'&&g.last?.stolen&&g.phase==='play'){const l=g.last;if(bot(l.s)&&odd(5)<.6)speak(l.s,'chori',pick,true);else if(bot(l.from[0]))speak(l.from[0],'robbed',pick,true);return}
 if(K==='e'&&g.last?.seep&&bot(g.last.s))return speak(g.last.s,'seep',pick,true);
 if(g.phase==='over'){const win=K==='h'?-1:[...seats.keys()].find(i=>isBot(i)&&E.side(i,g)===g.won)??-1;if(K==='h'){const l=[...seats.keys()].find(i=>isBot(i)&&i!==g.loser)??-1;if(l>=0)soon(l,'laugh',2700)}else if(win>=0)soon(win,'won',2700);else{const l=seats.findIndex((s,i)=>isBot(i));if(l>=0&&g.won>=0)soon(l,'lost',2700)}return}
 if(BD){const t=W.talk?.(g,p);if(t&&bot(t[0])){if(K==='n')soon(t[0],t[1],g.shot.ms+500);else speak(t[0],t[1],pick,true)}return}
 if(RUNG){if(p.phase==='rung'){if(g.up13&&!p.up13&&g.phase==='play'){showRung();sound('pass')}if(bot(g.caller))speak(g.caller,K==='o'?'closed':'rung',pick,true);return}if(g.opened&&!p.opened){if(g.opened.c)showRung();sound('pass');if(bot(g.opened.s))speak(g.opened.s,'openrung',pick,true);return}
  if(E.full(g)){if(bot(g.winner)&&(g.took>=0||odd(5)<.3))speak(g.winner,g.took>=0?'take':'sar',pick,g.took>=0);return}
  const x=g.trick.at(-1);if(g.trick.length>1&&!x.dead&&x.c[1]===g.rung&&g.trick[0].c[1]!==g.rung&&odd(7)<.6){const b=[1,2,3].map(k=>mod(x.s+k)).find(i=>isBot(i)&&E.side(i)!==E.side(x.s));if(b!=null)speak(b,'cut',pick)}return}
 if(TRK){if(E.full(g)&&bot(g.winner)&&odd(5)<.3)speak(g.winner,'sar',pick);return}if(CG)return;
 if(K==='h'&&g.offer&&!p.offer){sound('pass');if(bot(g.offer.s))speak(g.offer.s,'give',pick,true);return}
 if(K==='h'&&g.told&&g.told.v!==p.told?.v&&p.offer){const l=g.told;toldTill=Date.now()+4500;setTimeout(()=>render(),4600);if(l.ok){sound('gather');if(!calm()){const b=farBase(mine());flyCards([{from:chair(l.s,b)}],SP[mod(l.to-b)],b)}}if(bot(l.to))speak(l.to,l.ok?'takeit':'refuse',pick,true);return}
 if(K==='h'){if(!g.done)return;const out=g.out.find(i=>!p.out.includes(i)&&isBot(i));if(g.pickup>=0){if(bot(g.by)&&odd(5)<.7)speak(g.by,'thulla',pick,true);else if(bot(g.pickup)&&odd(6)<.7)speak(g.pickup,'ouch',pick)}else if(out!=null)speak(out,'safe',pick,true);return}
 if(LC){const l=g.last;if(l.said&&bot(l.s))speak(l.s,'lastcard',pick,true);else if(l.caught&&bot(1-l.caught.s))speak(1-l.caught.s,'laugh',pick,true);else if(l.k==='pick'&&bot(l.s)&&l.n>1)speak(l.s,'ouch',pick);return}
 if(g.reveal&&!p.reveal){if(bot(g.reveal.by))speak(g.reveal.by,'call',pick,true);if(bot(g.reveal.s))soon(g.reveal.s,g.reveal.truth?'honest':'caught',2300);return}
 if(g.last&&g.last.id===g.v&&bot(g.last.s))speak(g.last.s,'claim',0,true)}
const SPK=on=>`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 19V5L7.5 9.5z" fill="currentColor" stroke-linejoin="round"/>${on?'<path d="M15.5 9a4.5 4.5 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>':'<path d="M16 9.5l5 5M21 9.5l-5 5"/>'}</svg>`;
function botBtn(){const on=botTalk!=='off';$('botSw').innerHTML=SPK(on)+'Bots';$('botSw').classList.toggle('off',!on);$('botSw').setAttribute('aria-label','Bot voices');$('botSw').setAttribute('aria-pressed',on);$('botBtn').textContent='Bot voices: '+({ur:'Urdu',en:'English',off:'off'})[botTalk]}
$('botSw').onclick=()=>{if(botTalk==='off')botTalk=load('rung-botlang')||'ur';else{save('rung-botlang',botTalk);botTalk='off';bubble=null;synth?.cancel()}save('rung-bots',botTalk);botBtn();render()};
$('botBtn').onclick=()=>{botTalk={ur:'en',en:'off',off:'ur'}[botTalk];save('rung-bots',botTalk);botBtn();if(botTalk==='off'){bubble=null;synth?.cancel()}render()};botBtn();


/* how the games of cards2.js look; this part sits inside play.js. Each one: table (the middle), sub (second line of a seat), hud (status, buttons, note), end (last status), banner, ok (cards that can be tapped) and tap */
const cvB=(k,t,c='')=>`<button ${c?`class="${c}"`:''} data-cv="${k}">${t}</button>`,small=(c,x='',a='')=>`<i class="card mini ${cls(c[1])} ${x}" ${a} role="img" aria-label="${say(c)}">${face(c)}</i>`,did=(g,f)=>g.last&&g.last.s!==mine()?f(g.last,nm(g.last.s)):'',dec=v=>(v<0?'-':'')+Math.floor(Math.abs(v)/10)+'.'+Math.abs(v)%10;
/* a small score sheet in the middle of the table. rows: [seat, cells...] */
const sheet=(head,rows,top)=>`<div class="sheet"><table><tr><th></th>${head.map(h=>`<th>${h}</th>`).join('')}</tr>${rows.map(([n,...c],i)=>`<tr class="${i===top?'top':''}"><td>${esc(n)}</td>${c.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</table></div>`;
const teamOf=s=>TM?`Team ${TEAM[s]}`:nm(s),trickHud=(g,m,my,extra)=>{const E1=E,t=E1.full(g)?[]:g.trick,led=t[0]?.c[1],has=my&&led&&g.hands[m].some(c=>c[1]===led);return my?(E1.full(g)&&g.winner===m?'You won the sar. ':'')+(extra||(led?has?`Follow ${SN[led]}.`:`You have no ${SN[led]}, so play any card.`:'Lead any card.')):E1.full(g)?`${are(g.winner,'won','won')} the sar`:`Waiting for ${nm(g.turn)}`};
/* where each player's own pile lies in Dakaiti */
const PP={2:[[50,79,0],[50,20,0]],3:[[50,79,0],[66,32,-4],[34,32,-4]],4:[[50,79,0],[81,48,50],[50,20,0],[19,48,50]],5:[[50,79,0],[66,68,0],[66,26,0],[34,26,0],[34,68,0]],6:[[50,80,0],[66,70,0],[66,27,0],[50,19,0],[34,27,0],[34,70,0]]}[N];
const gemIcon=(()=>{const P={H:'<path d="M10 14h28l7 9-21 21L3 23z" fill="#7fd8ff" stroke="#1d5f8a" stroke-width="2" stroke-linejoin="round"/><path d="M3 23h42M16 23l8 21 8-21-4-9M16 23l4-9" fill="none" stroke="#1d5f8a" stroke-width="1.500"/><path d="M12 16h7l-3 6H7z" fill="#fff" opacity=".7"/>',S:'<path d="M12 17h24l8 18H4z" fill="#ffc52e" stroke="#8a5a00" stroke-width="2" stroke-linejoin="round"/><path d="M12 17h24l3 6H9z" fill="#ffe48a"/>',C:'<path d="M12 17h24l8 18H4z" fill="#c9d0d6" stroke="#59636b" stroke-width="2" stroke-linejoin="round"/><path d="M12 17h24l3 6H9z" fill="#f4f7f9"/>',M:'<circle cx="24" cy="25" r="17" fill="#f6b9cb" stroke="#9c4f68" stroke-width="2"/><circle cx="18" cy="19" r="6" fill="#fff"/><path d="M36 27a12 12 0 0 1-10 10" stroke="#d98aa3" stroke-width="3" fill="none" stroke-linecap="round"/>'};return c=>`<svg viewBox="0 0 48 48" class="gem" role="img" aria-label="${GEM[c][0]}">${P[c]}</svg>`})(),gemsOf=L=>[...L].sort((a,b)=>GEM[b][1]-GEM[a][1]).map(gemIcon).join('');
const VIEWS={
 j:{total:0,nohand:true,sub:(g,i)=>`${g.phase==='over'?g.total[i]:g.total[i]+gemSum(g.hands[i])} points`,
  table(g,base,m){if(g.phase==='over')return sheet(['Slips','Points','Total'],[0,1,2,3].map(i=>[nm(i),`<span class="gems">${gemsOf(g.hands[i])}</span>`,g.plus[i],g.total[i]]),g.more?g.plus.indexOf(Math.max(...g.plus)):g.won);
   const my=m>=0&&g.turn===m,l=g.last,fresh=l&&kkNew(g),Q=[[50,80,0],[82,48,50],[50,20,0],[18,48,50]];return`<div class="slips">${g.slips.map((c,k)=>g.gone.includes(k)?l&&l.k===k?`<span class="slip shown${fresh?' new2':''}">${gemIcon(c)}</span>`:'<span></span>':`<button class="slip${my?' can':''}" style="--r:${k*37%17-8}deg" ${my?`data-cv="slip-${k}"`:'disabled'} aria-label="Folded slip ${k+1}"></button>`).join('')}</div>`+g.hands.map((L,i)=>{const[x,y,o]=Q[mod(i-base)];return L.length?`<div class="gemsat${o?'':' flat'}" style="left:${x}%;top:calc(${y}% + ${o}px)">${gemsOf(L)}</div>`:''}).join('')},
  hud(g,m,my){const l=g.last,p=l?`${are(l.s,'got','got')} ${GEM[l.c][0]}, ${GEM[l.c][1]} points. `:'';return{st:p+(my?'Your turn. Pick a slip.':`Waiting for ${nm(g.turn)}`),note:`Round ${g.hand} of 5.`}},
  end(g){const m=Math.max(...g.plus),L=[0,1,2,3].filter(i=>g.plus[i]===m);return g.more?L.length>1?`Level in this round, with ${m} points each.`:`${are(L[0],'win','wins')} this round with ${m} points.`:`${are(g.won,'win','wins')} the game with ${g.total[g.won]} points!`},
  small:g=>`${g.total[g.won]} points`,tap(d,g,m){const k=+d.slice(5);wish(x=>x.turn===m&&x.v===g.v,x=>E.pick(x,m,k))},from:()=>-1,sound:g=>g.phase==='over'?'gather':g.last?.c==='H'?'pass':'play'},
 p:{total:0,sub:(g,i)=>`${PC(g.piles[i])} points`,
  table(g,base,m){if(g.phase==='over')return sheet(['Cards taken','Points'],g.piles.map((L,i)=>[nm(i),L.length,g.plus[i]]),g.won);const my=m>=0&&g.turn===m&&g.phase==='play',hot=c=>my&&g.hands[m].some(d=>d[0]===c[0]),fresh=g.last&&kkNew(g),fl=[...g.floor].sort((a,b)=>V(a)-V(b));
   return`<div class="floor bfloor${N>4||fl.length>7?' tight':''}">${g.stock.length?`<i class="bdeck" role="img" aria-label="${g.stock.length} cards in the deck"><b>${g.stock.length}</b></i>`:''}${fl.map(c=>small(c,(hot(c)?'hot':'')+(fresh&&g.last.k==='down'&&g.last.c===c?' new2':''))).join('')||(g.stock.length?'':'<em>The floor is empty</em>')}</div>`+g.piles.map((L,i)=>{if(!L.length)return'';const r=topRun(L),[x,y,o]=PP[mod(i-base)];return`<div class="bundle${hot(L.at(-1))?' hot':''}${fresh&&g.last.k==='take'&&g.last.s===i?' new2':''}" style="left:${x}%;top:calc(${y}% + ${o}px)" role="group" aria-label="Pile of ${esc(nm(i))}: ${L.length} card${L.length===1?'':'s'}">${r.length<L.length?'<i class="under"></i>':''}${r.map(c=>small(c)).join('')}<b class="cnt">${L.length}</b></div>`}).join('')},
  hud(g,m,my){const p=did(g,(l,n)=>l.k==='down'?`${n} put down a card. `:l.from.length?l.from.includes(m)?`${n} stole from your pile! `:`${n} stole from ${nm(l.from[0])}! `:l.n?`${n} picked up ${l.n} card${l.n===1?'':'s'}. `:`${n} added to their own pile. `),note=my&&g.drew?`You took the ${say(g.drew)} from the deck.`:g.stock.length?'':'The deck is finished. Play the cards you have left.';if(!my)return{st:p+(g.last?.k==='take'&&g.last.s===g.turn?`${nm(g.turn)} goes on.`:`Waiting for ${nm(g.turn)}`),note};const on=g.last?.k==='take'&&g.last.s===m;
   return{st:p+(E.fits(g,E.legal(g,m)[0])?on?'Go on! Pick up again with a marked card.':'Pick up with a marked card.':on?'Nothing more matches. Put one card on the table.':'Nothing matches. Put one card on the table.'),note}},
  end:g=>g.won<0?'Level. Nobody wins this game.':`${are(g.won,'win','wins')} the game with ${g.plus[g.won]} points!`,small:g=>`${g.plus[g.won]} points`,
  mark:(c,g)=>c===g.drew&&g.turn===mine()?'drew':'',from:g=>g.last?g.last.s:-1,to:(g,base)=>g.last.k==='take'?PP[mod(g.last.s-base)]:[50,48],sound:g=>g.last?.k==='take'?g.last.stolen?'win':'gather':'play'},
 a:{trick:true,total:52,
  sub:(g,i)=>g.stage==='bid'?g.bids[i]?`Said ${g.bids[i]}`:'13 cards':`${g.got[i]} of ${g.bids[i]} sars`,
  table:g=>g.phase==='over'?sheet(['Said','Won','Points','Total'],[0,1,2,3].map(i=>[nm(i),g.bids[i],g.got[i],dec(g.plus[i]),dec(g.total[i])]),g.won):'',
  hud(g,m,my){if(g.stage==='bid')return my?{st:'How many sars will you win?',act:[1,2,3,4,5,6,7,8].map(n=>cvB('bid-'+n,n,'num')).join(''),note:`Round ${g.hand} of 5. Spades is always the rung.`}:{st:`${nm(g.turn)} is choosing how many sars`,note:`Round ${g.hand} of 5. Spades is always the rung.`};
   let x='';if(my){const L=E.legal(g,m),t=E.full(g)?[]:g.trick,h=g.hands[m];if(t.length&&L.length<h.length){const led=t[0].c[1],f=h.filter(c=>c[1]===led);x=f.length?L.length<f.length?`Follow ${SN[led]} with a higher card.`:`Follow ${SN[led]}.`:`You have no ${SN[led]}, so play a spade.`}}
   return{st:trickHud(g,m,my,x),note:`Round ${g.hand} of 5. Spades is always the rung.`}},
  end:g=>g.more?`Round ${g.hand} of 5 is over.`:g.won<0?'Level. Nobody wins this game.':`${are(g.won,'win','wins')} the game with ${dec(g.total[g.won])} points!`,
  small:g=>dec(g.total[g.won])+' points',tap:(d,g,m)=>{if(d.startsWith('bid-'))wish(x=>x.turn===m&&x.stage==='bid',x=>E.bid(x,m,+d.slice(4)))}},
 m:{trick:true,total:52,
  head:(g,t)=>`<em>${g?.got?.[t]||0} sar${g?.got?.[t]===1?'':'s'}</em> ${g?.tens?.[t].map(c=>`<span class="${cls(c[1])}" role="img" aria-label="${say(c)}">${G[c[1]]}</span>`).join('')||''}`,
  sub:(g,i)=>`${g.hands[i].length} card${g.hands[i].length===1?'':'s'}`,
  table(g,base){let h=g.rung?`<div class="rung small ${cls(g.rung)}" style="left:50%;top:49%" role="img" aria-label="Rung is ${SN[g.rung]}">${G[g.rung]}</div>`:'';for(const t of[0,1]){const s=t===base%2?0:1;h+=stack(g.got[t],DECK2[s],`${g.got[t]} sars collected`,'t'+t,s?4:-4)}return h},
  hud:(g,m,my)=>({st:trickHud(g,m,my,my&&!g.rung&&!E.full(g)&&g.trick.length&&!g.hands[m].some(c=>c[1]===g.trick[0].c[1])?`You have no ${SN[g.trick[0].c[1]]}. Your card makes the rung.`:''),note:g.rung?'Win three tens, or two tens and more sars.':'No rung yet. The first player who cannot follow makes it.'}),
  end:g=>g.kot==='all'?`Whitewash! Team ${TEAM[g.won]} took all 13 sars`:g.kot?`Mendikot! Team ${TEAM[g.won]} took all four tens`:g.tens[g.won].length>2?`Team ${TEAM[g.won]} wins with three tens`:`Two tens each. Team ${TEAM[g.won]} wins with ${g.got[g.won]} sars`,
  title:g=>g.kot==='all'?'Whitewash!':g.kot?'Mendikot!':''},
 q:{total:52,sub:(g,i)=>`${g.hands[i].length} card${g.hands[i].length===1?'':'s'}`,
  table(g){return`<div class="sevens">${SUITS.split('').map(s=>{const r=g.rows[s],at=(k,x)=>small(CARD(k,s),x+(g.last?.c===CARD(k,s)&&kkNew(g)?' new2':''));return`<div><div class="up">${r&&r[1]>7?at(r[1],''):'<i class="hole"></i>'}</div>${r?at(7,'mid7'):`<i class="hole mid7 ${cls(s)}">7${G[s]}</i>`}<div class="dn">${r&&r[0]<7?at(r[0],''):'<i class="hole"></i>'}</div></div>`}).join('')}</div>`},
  hud(g,m,my){const p=did(g,(l,n)=>l.c?'':`${n} passed. `);return my?E.legal(g,m).length?{st:p+(g.first?'Start with the 7 of hearts.':'Your turn. Play a card that fits.')}:{st:p+'Nothing fits. You have to pass.',act:cvB('pass','Pass','main')}:{st:p+`Waiting for ${nm(g.turn)}`}},
  end:g=>`${are(g.won,'win','wins')} the round`,small:()=>'All cards gone',tap:(d,g,m)=>{if(d==='pass')wish(x=>x.turn===m&&x.v===g.v,x=>E.pass(x,m))},from:g=>g.last?.c?g.last.s:-1,to:()=>[50,49]},
 e:{total:52,pick:'',
  sub:(g,i)=>g.stage==='bid'&&i===g.first?'4 cards':`${g.hands[i].length} card${g.hands[i].length===1?'':'s'}`,
  head:(g,t)=>g?.won2?`${sumPts(g.won2[t])+g.seeps[t]} this round`:'',
  table(g){if(g.phase==='over')return sheet(['Points','Seeps','Total'],[0,1].map(s=>[teamOf(s),g.plus[s]-g.seeps[s],g.seeps[s],g.total[s]]),g.won);if(g.stage==='bid')return'<div class="claim">The floor is shown after the first house is chosen</div>';
   const many_=g.floor.length+g.houses.length*1.6>9?' tight':'';return`<div class="floor${many_}">${g.houses.map(o=>`<span class="house${o.pakka?' pakka':''}" role="img" aria-label="House of ${o.v}">${o.cards.slice(-3).map(c=>small(c)).join('')}<b>${o.v}${o.pakka?'★':''}</b><small>${esc(o.by.map(nm).join(', '))}</small></span>`).join('')}${g.floor.map(c=>small(c,g.last?.k==='down'&&g.last.c===c&&kkNew(g)?'new2':'')).join('')||(g.houses.length?'':'<em>The floor is empty</em>')}</div>`},
  hud(g,m,my){const p=did(g,(l,n)=>l.seep?`Seep! ${n} cleared the floor. `:l.k==='pick'?`${n} picked up ${l.n} card${l.n===1?'':'s'}. `:l.k==='house'?`${n} made a house of ${l.v}. `:l.k==='add'?`${n} added to the house of ${l.v}. `:l.k==='raise'?`${n} raised a house to ${l.v}. `:`${n} put down a card. `),note='A is 1, J is 11, Q is 12, K is 13.';if(!my)this.pick='';
   if(g.stage==='bid')return my?{st:'Choose the house you will start with.',act:[...new Set(g.hands[m].slice(0,4).map(NO))].filter(v=>v>8).sort((a,b)=>a-b).map(v=>cvB('house-'+v,v,'num')).join(''),note}:{st:`${nm(g.turn)} is choosing a house`,note};
   if(!my)return{st:p+`Waiting for ${nm(g.turn)}`,note};if(!g.hands[m].includes(this.pick))this.pick='';
   if(this.pick){const W=E.ways(g,m,this.pick),t={pick:w=>`Pick up ${w.n} card${w.n===1?'':'s'}`,house:w=>`Make a house of ${w.v}`,add:w=>`Add to the house of ${w.v}`,raise:w=>`Raise ${w.from} to ${w.v}`,down:()=>'Put it down'};return{st:'What do you do with this card?',act:W.map(w=>cvB(['way',w.k,w.v,w.from||0].join('-'),t[w.k](w),w.k==='pick'?'main':'')).join('')+cvB('no','Back'),note}}
   return{st:p+(g.opened?'Your turn. Choose a card.':`Your first move must use the ${g.want}.`),note}},
  end(g){const[a,b]=g.total;return g.more?a===b?'Both sides are level.':`${are2(a>b?0:1,'lead','leads')} by ${Math.abs(a-b)}. 100 ahead wins the game.`:g.baazi==='nine'?`${are2(1-g.won,'got','got')} less than nine points. ${are2(g.won,'win','wins')} the game!`:`${are2(g.won,'win','wins')} the game, ${Math.abs(a-b)} points ahead!`},
  small:g=>`${Math.abs(g.total[0]-g.total[1])} points ahead`,ok:(g,m)=>E.legal(g,m),mark:c=>VIEWS.e.pick===c?'sel':'',card(c){this.pick=this.pick===c?'':c;render()},
  tap(d,g,m){if(d==='no'){this.pick='';return render()}if(d.startsWith('house-'))return wish(x=>x.turn===m&&x.stage==='bid',x=>E.bid(x,m,+d.slice(6)));const[,k,v,f]=d.split('-'),c=this.pick;this.pick='';wish(x=>x.turn===m&&x.v===g.v,x=>E.play(x,m,c,k,+v,+f||undefined))},
  from:g=>g.last&&g.last.k!=='pick'?g.last.s:-1,to:()=>[50,47],sound:g=>g.last?.seep?'win':g.last?.k==='pick'?'gather':'play'},
 u:{total:0,sub:(g,i)=>`${g.hands[i].length} cards`,
  table(g,base,m){if(g.phase==='over')return`<div class="floor melds">${g.show.map(L=>`<span class="meld">${L.map(c=>small(c)).join('')}</span>`).join('')}</div>`;const top=g.heap.at(-1),my=m>=0&&g.turn===m&&g.stage==='draw';
   return`<button class="pileb ${my?'can':''}" style="left:33%" ${my?'data-cv="deck"':'disabled'} aria-label="${g.stock.length} cards in the deck">${stack(g.stock.length||1,[50,50],'','mid1 big')}</button>`+(top?`<button class="pileb ${my?'can':''}" style="left:63%" ${my?'data-cv="heap"':'disabled'} aria-label="${say(top)}"><span class="card played ${cls(top[1])}${g.last?.k==='throw'&&kkNew(g)?' new':''}" style="left:50%;top:50%">${face(top)}</span></button>`:'')},
  hud(g,m,my){const p=did(g,(l,n)=>l.k==='deck'?`${n} took a card from the deck. `:l.k==='heap'?`${n} took the ${say(l.c)}. `:''),me_=m>=0?bestMelds(g.hands[m]):null,note=!me_?'':me_.rest.length?`Lines mark cards that already match. Not matched yet: ${me_.rest.length}.`:'';
   if(!my)return{st:p+`Waiting for ${nm(g.turn)}`,note};if(g.stage==='draw')return{st:p+'Your turn. Take a card.',act:cvB('deck','From the deck')+(g.heap.length?cvB('heap',`Take the ${say(g.heap.at(-1))}`):''),note};
   return E.wins(g,m).length?{st:'All your cards match! Throw the marked card to win.'}:{st:'Throw one card.',note}},
  end:g=>`${are(g.won,'win','wins')} the round`,small:()=>'All cards match',
  list(g,m){const b=bestMelds(g.hands[m]);return[...b.groups.flat(),...b.rest.sort(bySuit)]},ok:(g,m)=>g.stage==='throw'?E.legal(g,m):[],
  mark(c,g,m){const b=bestMelds(g.hands[m]),k=b.groups.findIndex(L=>L.includes(c)),w=g.turn===m&&g.stage==='throw'&&E.wins(g,m).includes(c);return(k>=0?`gr gr${k%3}`:'')+(w?' winc':'')},
  tap(d,g,m){wish(x=>x.turn===m&&x.v===g.v,x=>E.draw(x,m,d))},from:g=>g.last?.k==='throw'?g.last.s:g.last?.k==='deck'?-2:g.last?.k==='heap'?-3:-1,to:()=>[63,50]},
 w:{total:4,sub:(g,i)=>`${g.total[i]} points`,nohand:true,
  open:(g,i,m)=>g.phase==='over'||i===m||g.hands[i][0]==='B'||g.stage==='guess'&&g.hands[i][0]==='W',
  table(g,base,m){let h='';for(let i=0;i<4;i++){const o=this.open(g,i,m),r=ROLE[g.hands[i][0]],[x,y]=CP[mod(i-base)],hit=g.phase==='over'&&g.guess===i;h+=`<div class="chit${o?' open':''}${hit?' hit':''}" style="left:${x}%;top:${y}%" role="img" aria-label="${o?r[0]:'Closed slip'}">${o?`<b>${r[1]}</b><span>${r[0]}</span>`:'<b>?</b>'}</div>`}return h+(g.phase==='over'?`<div class="claim verdict" style="top:50%">${g.right?'😂':'🏃'}<b>${g.right?'Caught!':'Escaped!'}</b></div>`:'')},
  hud(g,m,my){const r=m>=0?g.hands[m][0]:'',note=r==='C'?'You are the Chor. Keep a straight face!':r==='S'?'You are the Sipahi. Do not give it away!':`Round ${g.hand} of 10`;if(g.stage==='call')return my?{st:'You are the Badshah!',act:cvB('call','Who is my Wazeer?','main'),note}:{st:`${nm(g.turn)} is the Badshah`,note};
   return my?{st:'You are the Wazeer. Who is the Chor?',act:[0,1,2,3].filter(j=>'SC'.includes(g.hands[j][0])).map(j=>cvB('chor-'+j,esc(nm(j)),'bluff')).join(''),note}:{st:`${nm(g.turn)} is the Wazeer and must find the Chor`,note}},
  end(g){const c=E.who(g,'C'),t=g.right?`The Chor is caught! It was ${nm(c).replace(/^You$/,'you')}.`:`Wrong! The Chor was ${nm(c).replace(/^You$/,'you')}.`;return g.more?t:`${t} ${are(g.won,'win','wins')} the game with ${g.total[g.won]} points!`},
  small:g=>`${g.total[g.won]} points`,tap(d,g,m){if(d==='call')wish(x=>x.turn===m&&x.stage==='call',x=>E.call(x,m));else wish(x=>x.turn===m&&x.stage==='guess',x=>E.guess(x,m,+d.slice(5)))},
  sound:g=>g.phase==='over'?g.right?'win':'sad':'play'}};
const are2=(s,a,b)=>TM?`Team ${TEAM[s]} ${b}`:are(s,a,b),kkNew=g=>laidSeen!==g.round+':'+g.v,DECK2=[[31,81],[31,18]];

const CV=CG?VIEWS[K]:null;

function stack(n,[x,y],label,t='',up=-4){return n>0?`<div class="deck ${t}" style="left:${x}%;top:${y}%" role="img" aria-label="${label}">${Array.from({length:Math.min(n,7)},(_,k)=>`<i style="transform:translateY(${k*up}px) rotate(${k%2?7:-5}deg)"></i>`).join('')}<b style="top:${(Math.min(n,7)-1)*up}px">${n}</b></div>`:''}
function handHtml(g,m,dealing){
 let h=g.hands[m];if(CV?.nohand)return'';if(g.phase==='rung')h=h.slice(0,5);if(K==='o'&&showLeft()&&g.opened)h=h.filter(c=>c!==g.opened.c);if(g.up13&&showLeft()&&m===g.caller)h=h.filter(c=>c!==g.up13.c);const pickR=K==='o'&&g.phase==='rung'&&g.turn===m;if(K==='e'&&g.stage==='bid')h=m===g.first?h.slice(0,4):[];const my=g.phase==='play'&&g.turn===m&&!g.offer,ok=K==='b'||pickR?h:my?CV?.ok?CV.ok(g,m):E.legal(g,m):[];
 const list=CV?.list?CV.list(g,m):[...h].sort((a,b)=>K==='b'?V(b)-V(a)||(a<b?-1:1):SUITS.indexOf(a[1])-SUITS.indexOf(b[1])||V(b)-V(a)),wide=Math.min(innerWidth-24,736),cw=list.length>9?58:70,ch=list.length>9?82:innerHeight<=700?84:100,per=Math.max(6,Math.floor((wide-cw)/(cw===58?33:38))+1),rows=Math.ceil(list.length/per),each=Math.ceil(list.length/rows);let out='';
 for(let r=0;r<rows;r++){const row=list.slice(r*each,r*each+each),step=Math.min(cw+5,(wide-cw)/Math.max(1,each-1));
  out+=`<div class="hrow" style="${r?`margin-top:${-(ch-56)}px`:''}">${row.map((c,j)=>`<button class="card ${cls(c[1])} ${CV?.mark?.(c,g,m)||''} ${sel.has(c)?'sel':K!=='b'&&ok.includes(c)?'ok':my&&K!=='b'?'no':''}" data-c="${c}" ${ok.includes(c)?'':'aria-disabled="true"'} ${K==='b'?`aria-pressed="${sel.has(c)}"`:''} style="width:${cw}px;height:${ch}px;font-size:${cw===58?17:20}px;${j<row.length-1?`margin-right:${step-cw}px;`:''}${dealing?`animation:arrive .28s ease-out ${dealAt+STEP*(g.hands[m].indexOf(c)*N+mod(m-g.dealer-1))+FLY*.75-Date.now()}ms both`:''}" aria-label="${say(c)}">${face(c)}</button>`).join('')}</div>`}
 return out}

/* board games: the board has its own place, redrawn only when it changes, so moves can glide */
let boardHtml='',vSeen=0,stepping=false;
const ctx=()=>{const g=game,m=mine();return{m,base:farBase(m),my:g.phase==='play'&&m>=0&&g.turn===m,nm,are,fresh:stepping}};
function paintBoard(on,lobby){const g=on&&!lobby?game:null;if(g){const k=g.round*1e6+g.v;if(k!==vSeen){stepping=vSeen>0&&Math.floor(vSeen/1e6)===g.round&&g.v>vSeen%1e6;if(stepping&&K!=='n'&&(K!=='l'||g.moved||g.shown)&&g.phase!=='lobby')sound('play');if(stepping&&K==='s'&&/^(up|down)$/.test(g.shown?.out))setTimeout(()=>sound(g.shown.out==='up'?'climb':'slide'),620);/* when the piece starts to climb or slide */vSeen=k}}
 const show=g||(paintBoard.blank=paintBoard.blank||E.deal({v:0,dealer:N-1,next:N-1},Math.random,N)),h=W.view(show,g?ctx():{m:-1,base:0,my:false,nm,are,fresh:false});if(h!==boardHtml){boardHtml=h;$('board').innerHTML=h;W.after?.(g)}}
if(K==='n'){W.hook={sound,done:()=>{boardHtml='';render()}};W.wire(()=>game)}

let toldTill=0;const nmText=t=>{const e=document.createElement('i');e.innerHTML=t;return e.textContent};
function render(){
 const g=game,on=g&&seats&&mode!=='wait',lobby=!on||g.phase==='lobby';if(K==='n'&&!lobby)W.see(g);const still=K==='n'&&!lobby&&W.busy(g);if(Here.on&&on)Here.step(who(g),!isBot(who(g)),openGame(),still||LC&&g.one>=0&&g.one===Here.view&&Here.passed!==g.v,g.phase==='over'&&!still);const m=mine(),base=farBase(m);/* the pieces are still moving: the result waits */
 if(on){const r=g.round||0;if(roundSeen!==null&&r&&r!==roundSeen&&g.phase!=='over'&&g.v===g.round&&!BD)dealShow(base);roundSeen=r;watch(base);talk();
  const ph=r+':'+g.phase;if(ph!==phaseSeen){if(g.phase==='over'){overAt=Date.now();if(phaseSeen===r+':play'){party();if(!g.more)mates(g,i=>K==='h'?g.loser>=0&&g.loser!==i:g.won===E.side(i,g));if(m>=0&&!g.more)account.game(K,code+':'+r,solo(),K==='h'?g.loser>=0&&g.loser!==m:g.won===E.side(m,g),!solo()&&active(m)&&!seats.some((s,i)=>i<m&&active(i)))}else showLoser=true}else{partyEnd();showLoser=false}phaseSeen=ph}}
 const dealing=on&&!lobby&&g.phase!=='over'&&dealLeft()>0,play=on&&!lobby&&g.phase==='play',over=on&&g.phase==='over'&&!still;
 if(TM&&!R4)for(const t of[0,1]){const v=on&&!lobby?K==='e'?g.total[t]:+(g.score[t]||0):0;$('sc'+t).innerHTML=`<b>${TEAM[t]}</b><b>${v}</b><small style="grid-column:1/3;font-weight:500">${CV.head(on&&!lobby?g:null,t)}</small>`}
 if(R4)for(const t of[0,1]){const n=!lobby&&on?g.got[t]:0;$('sc'+t).innerHTML=`<b>${TEAM[t]}</b><b aria-label="${on?+(g.score[t]||0):0} rounds won">${on?+(g.score[t]||0):0}</b><small style="grid-column:1/3;font-weight:500">${+n} sar${+n===1?'':'s'}</small>`}
 tableAd(code,on&&g?.round);if(BD)paintBoard(on,lobby);
 let h='';
 for(let k=0;k<N;k++){const i=mod(base+k),[x,y]=SP[k],side=TM?i%2:i,hue=BD&&W.hue?W.hue(i,N):'',pos=`style="left:${x}%;top:${y}%${hue?`;--team:${hue};--on:${inkOn(hue)}`:''}"`;
  if(!on){h+=`<div class="seat t${side}" ${pos}><b>Seat ${i+1}</b></div>`;continue}
  const canSit=!solo()&&isBot(i)&&(lobby||m<0),cards=lobby||BD?0:g.hands[i].length,sc=!lobby&&g.score[side]?K==='h'?`, lost ${+g.score[side]}`:`, won ${+g.score[side]}`:'';
  let sub=!canSit&&!solo()&&seats[i].away?'Bot playing':lobby?TM?`Team ${TEAM[i%2]}`:canSit?'Empty':'Ready':canSit?'Sit here':BD?over&&i===next(g)?'Starts next':W.sub(g,i)+sc:CV?over&&!g.more&&i===next(g)?'Deals next':CV.sub(g,i)+(K==='w'||K==='j'||K==='e'?'':sc):over&&i===next(g)?'Deals next':K==='h'&&g.out.includes(i)?'Safe'+sc:RUNG?`${i===g.caller?'Caller, ':''}${K==='t'?`${g.got[i]} sar${g.got[i]===1?'':'s'}${sc}`:cards+' cards'}`:`${cards} card${cards===1?'':'s'}${sc}`;
  if(!Here.on&&i===m&&seats[i].name)sub='You, '+sub.replace(/^[A-Z]/,x=>x.toLowerCase());
  const turn=!lobby&&!dealing&&!over&&(still?g.shot.s:who(g))===i,tag=canSit?'button':'div',win=over&&(K==='h'?g.loser>=0&&g.loser!==i:g.won===E.side(i,g)),mask=K==='l'?over&&!lobby&&g.big?.includes(i):K==='h'&&!lobby&&(over?showLoser&&g.loser===i:g.mask===i),liar=K==='b'&&play&&g.last?.s===i&&cards===0?'No cards!':K==='h'&&g.done&&g.pickup===i&&!over?'Picks up':'';
  h+=`<${tag} data-i="${i}" class="seat t${side}${BD||y>85||y<15?' ends':''}${turn?' turn':''}${win?' cheer':''}${liar?' dare':''}" ${pos} ${canSit?`data-sit="${i}"`:''}><b>${lobby&&canSit?'Sit here':esc(i===m&&seats[i].name||nm(i))}</b>${sub}${bubble&&bubble.i===i&&bubble.until>Date.now()&&!lobby?`<span class="say ${x>=25&&x<=75||BD?x===50&&!BD?'side':'down':y<50?'up':'down'}" style="${BD&&x===50?'left:-32px;--tip:50%':x<40?'left:0;--tip:46px':x>60?'right:0;--tip:calc(100% - 46px)':''}">${esc(bubble.text)}</span>`:''}${liar?`<span class="tag">${liar}</span>`:''}${BD&&!lobby&&W.extra?W.extra(g,i):''}${sofa(isBot(i)?canSit&&lobby?'none':botKind(code,i,seats):seats[i].id===me||Here.on&&seats[i].name===$('name').value.trim()?mySex()||'n':Here.on?'n':pics?.sex(seats[i].id)||'n',x,y,BD,isBot(i)||Here.on?'':seats[i].id===me?myPic():pics?.of(seats[i].id),isBot(i)||solo()?-1:pics?.badge(seats[i].id))}${(RUNG||K==='m')&&!lobby&&(g.rung||g.hid)&&g.caller===i?`<span class="crown" role="img" aria-label="Chose rung">${CROWN}</span>`:''}${mask?`<span class="ugly">${MASK}</span>`:''}</${tag}>`}
 if(BD);
 else if(!lobby&&LC){const top=g.heap.at(-1),l=g.last,kk=g.round+':'+g.v;
  h+=stack(g.stock.length,[33,50],`${g.stock.length} cards in the deck`,'mid1 big');h+=`<div class="card played ${cls(top[1])}${l.k==='play'&&kk!==laidSeen?' new':''}" style="left:58%;top:49%" role="img" aria-label="${say(top)}">${face(top)}</div>`;
  if(top[0]==='A')h+=`<div class="rung small ${cls(g.suit)}" style="left:79%;top:49%" role="img" aria-label="Suit is now ${SN[g.suit]}">${G[g.suit]}</div>`;
  if(g.need)h+=`<div class="claim" style="top:33%">Pick up<b>${g.need}</b></div>`;
  if(kk!==laidSeen){if(+laidSeen.split(':')[0]===g.round&&!calm()){const flyTo=(s,n)=>{if(n>0)flyCards(Array.from({length:Math.min(n,8)},()=>({from:spot([33,50])})),SP[mod(s-base)],base)};if(l.k==='play')sound('play');if(l.k==='draw'||l.k==='pick'){sound('gather');flyTo(l.s,l.n)}if(l.caught){sound('sad');flyTo(l.caught.s,l.caught.n)}}laidSeen=kk}}
 else if(!lobby&&CV&&!TRK){const kk=g.round+':'+g.v;h+=dealing?'':CV.table(g,base,m);if(kk!==laidSeen){if(+laidSeen.split(':')[0]===g.round&&g.phase!=='lobby'&&g.v>g.round){sound(CV.sound?.(g)||'play');const f=CV.from?.(g)??-1;if(f!==-1&&!calm())flyCards([{from:f===-2?spot([33,49]):f===-3?spot([63,49]):chair(f,base)}],f<-1?SP[mod(g.last.s-base)]:CV.to(g,base),base)}laidSeen=kk}}
 else if(!lobby&&K!=='b'){
  const s=trickShow,flying=s&&!s.landed&&s.g.v<=g.v;
  if(RUNG){if(g.rung)h+=`<div class="rung small ${cls(g.rung)}" style="left:42%;top:${PILE[1]}%" role="img" aria-label="Rung is ${SN[g.rung]}">${G[g.rung]}</div>`;
   if(g.hid)h+=m===g.caller?`<div class="card played shutc own ${cls(g.hid[1])}" style="left:39%;top:${PILE[1]}%" role="img" aria-label="Your closed rung: ${say(g.hid)}">${face(g.hid)}</div>`:`<div class="card played hid shutc" style="left:39%;top:${PILE[1]}%" role="img" aria-label="The rung is closed"><b>?</b></div>`;
   if(g.opened?.c&&showLeft()&&g.phase==='play')h+=`<div class="claim openr"><span>The rung is open!</span><i class="card ${cls(g.rung)}" role="img" aria-label="${say(g.opened.c)}">${face(g.opened.c)}</i></div>`;
   if(g.up13&&showLeft()&&g.phase==='play')h+=`<div class="claim openr"><span>The 13th card is the rung!</span><i class="card ${cls(g.rung)}" role="img" aria-label="${say(g.up13.c)}">${face(g.up13.c)}</i></div>`;
   const same=flying&&E.full(g);h+=stack(same?(g.took>=0?g.taken-1:g.pile-1):g.pile,PILE,`${g.pile} sars in the middle`,'mid1');
   for(let t=0;t<E.sides;t++){const slot=R4?(t===base%2?0:1):mod(t-base);h+=stack(g.got[t]-(same&&g.took===t?g.taken:0),DECK[slot],`${g.got[t]} sars collected`,'t'+t,slot===1&&R4?4:-4)}}
  else if(TRK){if(!(K==='a'&&over&&s&&!s.landed))h+=CV.table(g,base)}
  else h+=stack(g.waste-(flying&&g.pickup<0&&g.done?g.trick.length:0),[50,49],`${g.waste} cards thrown away`,'mid1 dim');
  if(!(E.full(g)&&s?.done))g.trick.forEach((t,j)=>{const[x,y]=CP[mod(t.s-base)],fresh=j===g.trick.length-1&&laidSeen!==g.round+':'+laid(g);if(t.down&&t.s!==m)h+=`<div class="card played hid t${t.s%2}${fresh?' new':''}" style="left:${x}%;top:${y}%" role="img" aria-label="${esc(nm(t.s))}: a card face down"></div>`;else h+=`<div class="card played${t.down?' mydown':''} ${cls(t.c[1])} t${TM?t.s%2:t.s}${g.winner===t.s?' win':''}${fresh?' new':''}" data-s="${t.s}" style="left:${x}%;top:${y}%" role="img" aria-label="${esc(nm(t.s))}: ${say(t.c)}${t.low?', counts as a two':''}">${face(t.c)}${t.low?'<span class="as2">= 2</span>':''}</div>`});
  const kk=g.round+':'+laid(g);if(kk!==laidSeen){if(+laidSeen.split(':')[0]===g.round&&g.trick.length&&!signal?.show(g))sound('play');laidSeen=kk}
  if(over&&showLoser&&K==='h'&&g.loser>=0)h+=`<div class="shame">${MASK}${g.loser===m?'You lost!':esc(nm(g.loser))+' lost!'}</div>`}
 else if(!lobby){const R=g.reveal,l=g.last,kk=g.round+':'+g.v;
  if(R)h+=`<div class="show"><b>${R.truth?'It was true!':'It was a bluff!'}</b><span>${esc(are(R.by,'called','called'))} ${esc(R.s===m?'you':nm(R.s))} on ${many(R.cards.length,R.rank)}</span><div>${R.cards.map(c=>`<i class="card ${cls(c[1])}${c[0]===R.rank?'':' lie'}" role="img" aria-label="${say(c)}">${face(c)}</i>`).join('')}</div><span>${esc(are(R.truth?R.by:R.s,'pick','picks'))} up ${R.n} card${R.n===1?'':'s'}</span></div>`;
  else{h+=stack(g.pile.length,[50,56],`${g.pile.length} cards in the pile`,'mid1 big');h+=l?`<div class="claim">${esc(are(l.s,'say','says'))}<b>${many(l.cards.length,g.rank)}</b></div>`:over?'':`<div class="claim">New pile</div>`}
  if(kk!==laidSeen){if(+laidSeen.split(':')[0]===g.round){if(l&&l.id===g.v){sound('play');if(!calm())flyCards(l.cards.map(()=>({from:chair(l.s,base)})),[50,56],base)}else if(R)sound('gather')}laidSeen=kk}}
 $('table').innerHTML=h;

 let st='',act='',note=msg,hand='';$('share').hidden=!(on&&lobby&&!solo());document.body.classList.toggle('inlobby',!$('share').hidden);if(offline&&on&&!solo())note='Connection lost. Trying to reconnect.';$('nameRow').hidden=named||!(on&&!solo()&&(lobby||m<0));
 if(hue&&!solo()){st='Choose your colour';act=[...Array(N).keys()].map(i=>`<button class="hue" data-hue="${i}" style="--c:${W.hue(i,N)}">${LNAME[QUAD[N][i]]}</button>`).join('')+'<button data-hue="no">Back</button>'}
 else if(!on){st='Setting up the table';act='<button data-do="solo">Play alone against bots</button><button data-here="ask">Together on this phone</button>'}
 else if(lobby){note=note||(listing&&!listing.listed?'Hidden table: only people with the link or code, and the owner of Online Baithak, can see it.':'Empty seats are played by bots.');st=m<0?seats.every(s=>s.id)?'All seats are taken':'Choose a seat':`You are in. ${BD?'Start':'Deal'} when everyone has sat down.`;act=(W?.opts&&(m>=0||seats.every((s,i)=>isBot(i)))?W.opts(g.opts||{},N):'')+(m>=0?`<button class="main" data-do="deal">${BD?'Start the game':'Deal the cards'}</button>`:'')+(m>=0&&listing&&!listing.listed?'<button data-do="list">Show on main page</button>':'')+'<button data-do="solo">Play alone against bots</button><button data-here="ask">Together on this phone</button>'}
 else{const w=g.turn,my=m>=0&&w===m;
  if(dealing)st=K==='w'||K==='j'?are(g.dealer,'are','is')+' giving out the slips':tossing>Date.now()?tossing-Date.now()<1800?`${are(g.dealer,'have','has')} the first Jack and ${g.dealer===m?'deal':'deals'}!`:'The first Jack will deal':are(g.dealer,'are','is')+' dealing the cards';
  else if(g.phase==='rung'){if(g.toss)note=note||`${are(g.dealer,'got','got')} the first Jack and dealt.`+(my?' Choose from your first five cards.':'');st=my?K==='o'?'Choose a card for the closed rung':'Choose the rung':`${nm(w)} is choosing the rung`;note=note||(K==='o'&&my?'Tap one of your first five cards. It lies face down, and only you know it.':my?'You see your first five cards. The rest come after you choose.'+(N===4?' Can\'t decide? Take the 13th card.':''):g.gone?`The two of ${SN[g.gone[1]]} is out this round.`:'');if(my&&K!=='o')act=[...SUITS].map(s=>`<button class="suit ${cls(s)}" data-call="${s}" aria-label="${SN[s]}">${G[s]}</button>`).join('')+(N===4?'<button class="k13" data-call="13">13th card</button>':'')}
  else if(over){const nd=next(g);st=BD?W.end(g,ctx()):CV?CV.end(g):K==='h'?g.loser<0?'Everyone is safe!':`${are(g.loser,'are','is')} the last one holding cards`:g.won<0?'Level. Nobody wins this round.':R4?g.gc>=0?`GC to Team ${TEAM[g.gc]}! Team ${TEAM[g.won]} took all 13 sars`:`Team ${TEAM[g.won]} wins the round, ${g.got[g.won]}–${g.got[1-g.won]}`:`${are(g.won,'win','wins')} the round`;note=note||BD?`${nd===m?'You start':nm(nd)+' starts'} the next game.`:g.more?'':`${nd===m?'You deal':nm(nd)+' deals'} next.`;if(W?.opts&&(m>=0||Here.on))act=W.opts(g.opts||{},N);if(m>=0||Here.on)act+='<button class="main" data-do="deal">'+(g.more?'Next round':'Play again')+'</button>'+(!g.more&&Baithak.has()?'<button data-score="1">Baithak score</button>':'')+'<button data-do="leave">Leave table</button>'}
  else if(BD){const r=W.hud(g,ctx());st=r.st;act=r.act;note=note||r.note||''}
  else if(CV){const r=CV.hud(g,m,my);st=r.st;act=r.act||'';note=note||r.note||''}
  else if(LC){const l=g.last,f=x=>`${are(x.s,'forgot','forgot')} to say Last card, ${x.n} card${x.n===1?'':'s'} more! `,L=my?E.legal(g,m):[];if(!my||!g.hands[m].includes(aceUp))aceUp='';
   const did=l.caught?f(l.caught):l.s===m||l.s<0?'':l.k==='pick'?`${nm(l.s)} picked up ${l.n}. `:l.k==='draw'?`${nm(l.s)} took a card. `:l.k==='play'&&l.c[0]==='A'?`${nm(l.s)} chose ${SN[g.suit]}. `:l.k==='pass'?`${nm(l.s)} passed. `:l.k==='say'?`${nm(l.s)} said Last card! `:'';
   if(aceUp){st='Which suit do you choose?';act=[...SUITS].map(s=>`<button class="suit ${cls(s)}" data-lc="${s}" aria-label="${SN[s]}">${G[s]}</button>`).join('')+'<button data-lc="no">Back</button>'}
   else if(my){st=did+(g.need?L.length?`Play a two, or pick up ${g.need}.`:`Pick up ${g.need} cards.`:g.drew?'Play a card that fits, or pass.':L.length?l.s===m&&l.k==='play'?'An eight! Play again.':`Play ${SN[g.suit]}${g.heap.at(-1)[0]==='A'?'':` or a ${RN[g.heap.at(-1)[0]]||g.heap.at(-1)[0]}`}.`:'Nothing fits. Take a card.');act=g.drew?'<button data-lc="pass">Pass</button>':`<button class="${L.length?'':'main'}" data-lc="draw">${g.need?`Pick up ${g.need}`:'Take a card'}</button>`}
   else st=did+(l.s===m&&(l.k==='draw'||l.k==='pick')?`You took ${l.n} card${l.n===1?'':'s'}. `:'')+`Waiting for ${nm(w)}`;
   if(m>=0&&g.one===m)act='<button class="bluff" data-lc="say">Last card!</button>'+act}
  else if(K==='b'){const l=g.last;
   if(my&&!g.rank){const need=E.least(g,m);st=sel.size>=need?'What do you say they are?':need<2?'You start. Tap your last card.':sel.size?'Choose at least one more card.':'You start. Choose two to four cards.';if(sel.size>=need)act=[...R13].reverse().map(r=>`<button class="rk" data-rank="${r}" aria-label="Say ${many(sel.size,r)}">${r==='T'?10:r}</button>`).join('')}
   else if(my){st=l&&!g.hands[l.s].length?`${are(l.s,'have','has')} no cards left! Call, or they win.`:`Your turn. Say ${many(2,g.rank).slice(4)}, or pass.`;act=`<button class="main" data-do="put" ${sel.size>=E.least(g,m)?'':'disabled'}>${sel.size>=E.least(g,m)?many(sel.size,g.rank):sel.size?'Choose one more':'Choose cards'}</button><button data-do="pass">Pass</button>`}
   else st=`Waiting for ${nm(w)}`;
   if(l&&m>=0&&l.s!==m)act+='<button class="bluff" data-do="bluff">Call bluff!</button>';
   if(!note&&my&&!g.rank&&sel.size>=E.least(g,m))note='It can be the truth or a lie.'}
  else{const t=E.full(g)?[]:g.trick,led=t[0]?.c[1],has=my&&led&&g.hands[m].some(c=>c[1]===led);
   if(my)st=(E.full(g)&&g.winner===m?RUNG?g.took>=0?`You collect ${g.taken} sar${g.taken>1?'s':''}. `:'You won the sar. ':g.pickup===m?'You picked up the cards. ':'':'')+(led?has?`Follow ${SN[led]}.`:K==='h'?`No ${SN[led]}: throw a thulla!`:`You have no ${SN[led]}, so play any card.`:K==='h'&&g.first?'Start with the Ace of spades.':'Lead any card.');
   if(my&&K==='o'){if(E.mayCall(g,m)){st=`You have no ${SN[led]}. Call for the rung, or play any card.`;note=note||'If you call, you must play a rung card in this sar.';act='<button class="bluff" data-do="showrung">Show the rung!</button>'}else if(g.hid&&led&&!has&&m===g.caller)st=`You have no ${SN[led]}. Your card goes face down.`;else if(g.opened&&g.opened.v===g.v)st=(g.opened.s===m?`The rung is ${SN[g.rung]}. `:`The rung is open: ${SN[g.rung]}. `)+(led&&!has?E.asked(g,m)?g.hands[m].some(c=>c[1]===g.rung)?'You called for it, so play a rung card.':'You have no rung card, so play any card.':'Play any card.':led?`Follow ${SN[led]}.`:'Lead any card.')}
   else if(my);/* what to play has been said */
   else if(g.opened&&g.opened.v===g.v)st=g.opened.s<0?`The rung is open: ${SN[g.rung]}. Waiting for ${nm(w)}`:`${nm(g.opened.s)} called for the rung: ${SN[g.rung]}!`;
   else st=E.full(g)?g.pickup>=0?`${nm(g.by)} threw a thulla. ${are(g.pickup,'pick','picks')} up.`:RUNG?g.took>=0?`${are(g.winner,'collect','collects')} ${g.taken} sar${g.taken>1?'s':''}`:`${are(g.winner,'won','won')} the sar`:`Waiting for ${nm(w)}`:`Waiting for ${nm(w)}`;
   if(g.up13&&g.up13.v===g.v){const o=showLeft(),me=m===g.caller;if(o)st=`${nm(g.caller)} chose the 13th card. The rung is ${SN[g.rung]}.`;note=o?me?'Everyone sees this card. Then it comes to your hand.':'':me?'The 13th card is in your hand now.':`${nm(g.caller)} chose the 13th card. The rung is ${SN[g.rung]}.`}
   if(!note&&K==='o'&&g.opened&&g.opened.v===g.v&&m===g.caller&&g.opened.c)note=showLeft()?'Everyone sees your rung card. Then it comes back to your hand.':'Your rung card is back in your hand. You can play it now.';
   if(!note&&RUNG&&g.phase==='play'&&g.k<E.all){const c=g.pile+1,u=g.run??-1;note=g.hid&&g.k+1<E.all?m===g.caller?'Your rung is closed. Only you can see it.':'The rung is closed. Nobody can pick up sars yet.':g.k+1===E.all?`Last sar: the winner collects ${c}.`:K!=='o'&&g.k+1<E.first?`Win two sars in a row to collect, from sar ${E.first}.`:u<0?'Win two sars in a row to collect.':u===m?`Win this sar too, without ${K==='v'?'an Ace or a rung card':'an Ace'}, and you collect ${c}.`:`If ${nm(u)} wins this sar too, without ${K==='v'?'an Ace or a rung card':'an Ace'}, they collect ${c}.`;if(m>=0&&g.ace===m&&E.can(g)&&g.hands[m].some(c=>c[0]==='A'))note+=' Your Ace counts as a two now.'}
   if(K==='h'&&g.offer){const o=g.offer;act='';if(o.to===m){st=`${nm(o.s)} offers you the last card.`;note=`If you take it, ${nm(o.s)} is safe. You see the card only after taking it.`;act='<button class="main" data-do="takeit">Take the card</button><button data-do="refuse">No, refuse</button>'}else st=o.s===m?`You offered your last card to ${nm(o.to)}.`:`${nm(o.s)} offers the last card to ${nm(o.to)}.`}
   else if(K==='h'){if(m>=0&&E.mayOffer(g,m))act+=`<button data-do="offer">Offer my last card to ${esc(nm(E.left(g,m)))}</button>`;if(!note&&g.told&&toldTill>Date.now())note=g.told.ok?`${are(g.told.to,'took','took')} ${g.told.s===m?'your last card':'the last card of '+nm(g.told.s)}.`:`${are(g.told.to,'refused','refused')} ${g.told.s===m?'your last card':'the last card of '+nm(g.told.s)}.`}
   if(!note&&K==='h'&&m>=0&&g.out.includes(m))note='You are safe. Watch who is left with the cards.'}
  if(m<0&&!note&&!Here.on)note=seats.some(s=>!s.id)?'You are watching. Type your name and tap a bot\'s seat to join in.':'All seats are taken. You can watch, and tap Voice to talk.';
  if(m>=0&&!solo()&&seats[m].away)note='The bot is playing for you. Tap anywhere to take over again.';
  if(dealing){note='';act=''}
  if(m>=0&&!BD)hand=handHtml(g,m,dealing)}
 if(Here.on&&on&&!lobby){const w=Here.ask;if(w>=0&&!dealing){const x=Here.words(st,note,esc(nm(w)));st=nmText(x.st);note=x.note;act=x.act;hand=''}else if(LC&&g.one>=0&&g.one===m&&g.turn!==m&&!isBot(g.turn)){st='Say Last card, or give the phone on.';act+=`<button data-here="pass">Give the phone to ${esc(nm(g.turn))}</button>`}Here.chip(m>=0&&!over&&!dealing?nm(m):'')}
 if($('status').st!==st)$('status').textContent=$('status').st=st;note=signal?.note()||note;$('note').textContent=note;$('note').hidden=!note;if($('act').act!==act)$('act').innerHTML=$('act').act=act;$('hand').innerHTML=hand;
 $('modeBtn').textContent=solo()?'Go to the online table':'Play alone';$('listBtn').hidden=!(listing&&!solo());$('listBtn').textContent='On the main page: '+(listing?.listed?'yes':'no');
 $('players').innerHTML=on?[...seats.keys()].map(i=>`<div class="row"><span>${i+1}. ${esc(nm(i))}${TM?', team '+TEAM[i%2]:''}</span>${!solo()&&!isBot(i)&&(i===m||seats[i].away)?`<button data-free="${i}">${i===m?'Leave seat':'Give seat to a bot'}</button>`:''}</div>`).join(''):'Not connected yet.';
 paintVoice();listing?.notify();one?.at(mode==='online'&&seats?mine()>=0:null);pics?.share();chat.tick();looks.tick();sarBtn?.tick();signal?.tick();if(want&&!busy)setTimeout(push,350);drive()}

document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches?.('g[data-cell]')){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}))}});
document.addEventListener('click',e=>{const b=e.target.closest('button,[data-cell]');if(!b)return;const d=b.dataset,g=game,m=mine();if(d.here){if(d.here==='ask')askHere();else if(d.here==='take'&&Here.ask>=0){Here.take();sound('play');render()}else if(d.here==='pass'){Here.passed=g.v;render()}return}
 if(BD&&(d.cell!=null||d.go)){if(m>=0&&g?.phase==='play'&&mode!=='wait')W.tap(d.cell??d.go,g,m,wish,()=>{render()});return}
 if(d.cv){if(CV&&m>=0&&g?.phase==='play')CV.tap(d.cv,g,m);return}
 if(d.opt){const[k,v]=d.opt.split('-');if(g&&(g.phase==='lobby'||g.phase==='over'))commit({...g,v:g.v+1,opts:{...g.opts,[k]:v==='1'},moved:null,hit:null,shown:null});return}
 if(d.hue){if(d.hue==='no'){hue=false;render()}else goSolo(+d.hue);return}
 if(d.sit){hue=false;sit(+d.sit)}else if(d.free)free(+d.free);else if(d.do==='leave')quit();else if(d.do==='solo')goSolo();else if(d.do==='home')location.href='home.html';else if(d.do==='list')listing.set(true);
 else if(d.do==='deal'){if(g.phase==='lobby'||(g.phase==='over'&&(m>=0||Here.on)))deal()}
 else if(d.do==='offer'&&E.offer)wish(x=>E.mayOffer(x,m),x=>E.offer(x,m));
 else if((d.do==='takeit'||d.do==='refuse')&&E.answer)wish(x=>x.offer?.to===m,x=>E.answer(x,m,d.do==='takeit'));
 else if(d.do==='showrung'){const v=g.v;wish(x=>x.turn===m&&x.v===v,x=>E.call(x,m))}
 else if(K==='o'&&d.c&&g.phase==='rung'&&g.turn===m)commit(E.choose(g,d.c));
 else if(d.call&&g.phase==='rung'&&g.turn===m)commit(E.choose(g,d.call));
 else if(d.lc&&m>=0&&g.phase==='play'){const c=aceUp,k=d.lc;if(k==='no'){aceUp='';render()}else if(SUITS.includes(k)){aceUp='';wish(x=>x.turn===m&&x.hands[m].includes(c),x=>E.play(x,m,c,k))}else{const v=g.v;wish(x=>k==='say'?x.one===m:x.turn===m&&x.v===v,x=>k==='say'?E.say(x,m):k==='pass'?E.pass(x,m):E.draw(x,m))}}
 else if(LC&&d.c&&d.c[0]==='A'&&m>=0&&g.phase==='play'&&g.turn===m&&g.hands[m].length>1&&E.legal(g,m).includes(d.c)){aceUp=d.c;render()}
 else if(d.c&&CV?.card&&m>=0&&g.phase==='play'){if(g.turn===m&&E.legal(g,m).includes(d.c))CV.card(d.c)}
 else if(d.c&&m>=0&&g.phase==='play'){if(showLeft())return;if(K==='b'){sel.has(d.c)?sel.delete(d.c):sel.size<4&&sel.add(d.c);render()}else if(g.turn===m&&!g.offer&&E.legal(g,m).includes(d.c)){const n=g.hands[m].length,c=d.c,k=signal?.take(g,m,c);wish(x=>x.turn===m&&x.hands[m].length===n,x=>k?signal.mark(E.play(x,m,c),m,c,k):E.play(x,m,c))}}
 else if((d.rank||d.do==='put')&&g.turn===m&&sel.size>=E.least(g,m)){const cs=[...sel],r=d.rank;wish(x=>x.turn===m&&cs.every(c=>x.hands[m].includes(c))&&(!r||!x.rank),x=>E.play(x,m,cs,r))}
 else if(d.do==='pass'){const id=g.last?.id;wish(x=>x.turn===m&&x.last?.id===id,x=>E.pass(x,m))}
 else if(d.do==='bluff'&&g.last){const id=g.last.id;wish(x=>x.last?.id===id,x=>E.call(x,m))}});
$('menuBtn').onclick=()=>$('menu').showModal();$('closeBtn').onclick=()=>$('menu').close();$('hereBtn').onclick=()=>{$('menu').close();askHere()};$('modeBtn').onclick=()=>{$('menu').close();solo()?goOnline():goSolo()};
$('listBtn').onclick=()=>listing.set(!listing.listed);
$('name').oninput=()=>save('rung-name',$('name').value);$('name').onchange=()=>{const m=mine();if(m>=0&&!solo())seatRef(m).set({id:me,name:myName()}).catch(()=>{})};
addEventListener('resize',()=>render());render();if(keep.get('baaz-here-go')===code){keep.set('baaz-here-go',null);askHere()}

(async()=>{
 const slow=setTimeout(()=>{if(mode==='wait'){msg='The online table can\'t be reached yet. Check your internet. It will keep trying, and you can play alone meanwhile.';render()}},12000);
 if(!window.crypto?.subtle){msg='Online play needs a web address that starts with https. You can still play alone.';render();return}
 const got=()=>{if(solo()||!server||!live.seats)return;clearTimeout(slow);if(mode==='wait'){mode='online';msg=''}seats=live.seats;if(!busy)game=server;render()};
 db=openTable(code,BROKERS(),up=>{if(offline!==!up){offline=!up;render()}if(up&&!document.hidden){seenAt=Date.now();setTimeout(wake,600)}});
 voice=openVoice(db,me,()=>$('name').value.trim().slice(0,14),quiet=>{if(quiet)return paintVoice();if(voice.moved){voice.moved=false;msg='Voice moved to your other screen, where you joined last.';return render()}if(Object.values(voice.peers).some(p=>p.blocked)){msg='Tap the screen once to hear the others.';return render()}if(msg.startsWith('Tap the screen'))msg='';const bad=Object.values(voice.peers).find(p=>p.fails>=2&&!p.ok&&!p.via&&!p.tab);
  if(voice.on&&bad){const s=seats?.find(s=>s.id===bad.pid);msg=`Voice can't reach ${s?s.name:'one player'} on this network. Try Wi-Fi, or a different network.`}else if(msg.startsWith('Voice can'))msg='';render()});
 gameRef().onSnapshot(s=>{const d=s.exists?s.data():null;server=d&&d.phase&&(d.phase==='lobby'||(d.n===N&&(BD?!d.hands&&d.round>0&&(K!=='l'||Array.isArray(d.dice)):d.hands?.length===N)))?d:{...EMPTY,v:d?.v||0};got()});
 db.collection('tables/main/seats').onSnapshot(q=>{const a=NOBODY();for(const x of q.docs){const i=+x.id.slice(1),d=x.data();if(a[i]&&d.id)a[i]={id:String(d.id),name:String(d.name||'').slice(0,14),away:!!d.away}}/* back from away: a fresh wait */if(live.seats?.some((s,i)=>s.away&&!a[i].away))seenAt=Date.now();live.seats=a;got();if(!woke&&!document.hidden){woke=true;wake()}});
 obeyOwner(db,code,me,()=>listing?.stop());closeWhenIdle(db,code,()=>!solo()&&!offline,()=>voice?.on&&!solo(),()=>listing?.stop());account.start();one=oneSeat(code,me,db);
 TableNews.whileAlone(me,()=>solo()&&!Here.on,code,c=>{location.href=(tableOf(c).key==='6'?'index.html#':'play.html#')+c});
 pics=pictures(db,me,()=>mode==='online'&&mine()>=0,render);
 listing=listTable(db,code,()=>{if(mode!=='online'||!seats)return null;const m=mine();return{mine:m>=0,lead:m>=0&&active(m)&&!seats.some((s,i)=>i<m&&active(i)),names:seats.filter(s=>s.id).map(s=>s.name||'Player'),ids:seats.filter(s=>s.id).map(s=>s.id),seated:seats.filter(s=>s.id).length,playing:game?.phase!=='lobby'}},render);
 try{await db.start}catch{msg='The online table could not start in this browser. You can still play alone.';render()}
})();
}
