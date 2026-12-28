{
const $=i=>document.getElementById(i),load=k=>{try{return localStorage.getItem(k)}catch{return null}},save=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};

/* the player: a name and a picture, kept on this phone */
const who=()=>(load('rung-name')||'').trim();let editing=!who(),fresh=null;
function me(){const p=fresh??myPic(),n=who();$('card').hidden=editing;$('form').hidden=!editing;$('face').innerHTML=$('bigFace').innerHTML=portrait(p,editing?$('name').value:n,'');$('hello').textContent=n;$('formTitle').textContent=n?'Your player':'Make your player';$('photo').firstChild.textContent=p?'Change photo':'Add a photo';$('noPhoto').hidden=!p;$('out').hidden=!n}
$('name').value=who();$('name').oninput=me;
$('file').onchange=async()=>{const f=$('file').files[0];$('file').value='';if(!f)return;try{fresh=await shrink(f);$('warn').textContent=''}catch{$('warn').textContent='That picture could not be used. Try another one.'}me()};
$('noPhoto').onclick=()=>{fresh='';me()};
$('form').onsubmit=e=>{e.preventDefault();const n=$('name').value.trim();if(!n){$('warn').textContent='Type your name first.';$('name').focus();return}save('rung-name',n);if(fresh!==null)keep.set('baaz-pic',fresh);fresh=null;editing=false;$('warn').textContent='';me();if(then){const f=then;then=null;f()}};
$('edit').onclick=()=>{editing=true;$('name').value=who();me()};
$('out').onclick=()=>{save('rung-name','');keep.set('baaz-pic','');fresh=null;$('name').value='';editing=true;me()};
let then=null;const signed=f=>{if(who()&&!editing)return f();then=f;editing=true;me();$('warn').textContent='Type your name and save it to go on.';$('form').scrollIntoView({behavior:'smooth',block:'center'});$('name').focus({preventScroll:true})};
me();
const go=code=>signed(()=>location.href=(tableOf(code).key==='6'?'index.html#':'play.html#')+code);
const ALL=[['6',GAME6],...['r','t','h','b','l','c','x'].map(k=>[k,GAMES[k]])];
const RING={2:[[50,88],[50,12]],3:[[50,88],[88,30],[12,30]],4:[[50,88],[91,50],[50,12],[9,50]],5:[[50,88],[90,60],[74,14],[26,14],[10,60]],6:[[50,88],[88,70],[88,30],[50,12],[12,30],[12,70]]};
const ICON={l:['#f5b921','#2fa866','#3480d6','#e0573f'].map((c,i)=>`<rect x="${32+i%2*20}" y="${17+(i>>1)*20}" width="16" height="16" rx="3" fill="${c}"/>`).join(''),x:'<path d="M43 20v30M57 20v30M35 28h30M35 42h30" stroke="#fffaf0" stroke-width="2.500"/><path d="M36.500 21.500l4 4m0-4l-4 4" stroke="#ffc94d" stroke-width="2.500"/><circle cx="50" cy="35" r="3" fill="none" stroke="#9fe0da" stroke-width="2.500"/>',c:Array.from({length:16},(_,k)=>`<rect x="${34+k%4*8}" y="${19+(k>>2)*8}" width="8" height="8" fill="${(k+(k>>2))%2?'#8a5a33':'#f3dfb8'}"/>`).join('')};
const mini=(n,full,key)=>ICON[key]?`<svg viewBox="0 0 100 70" aria-hidden="true"><rect x="27" y="12" width="46" height="46" rx="6" fill="#1d8583"/><rect x="30" y="15" width="40" height="40" rx="3" fill="${key==='x'?'#7a4826':'#fffaf0'}"/>${ICON[key]}${({2:[[14,35],[86,35]],3:[[14,20],[86,20],[14,50]],4:[[14,20],[86,20],[86,50],[14,50]]})[n].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="7.500" fill="${i<full?'#ffc94d':'#ffffff'}" stroke="#115253" stroke-width="2"/>`).join('')}</svg>`:`<svg viewBox="0 0 100 70" aria-hidden="true"><ellipse cx="50" cy="35" rx="40" ry="26" fill="#115253"/><ellipse cx="50" cy="35" rx="38.500" ry="24.500" fill="#1d8583"/><ellipse cx="50" cy="35" rx="33.500" ry="19.500" fill="#fffaf0"/><ellipse cx="50" cy="35" rx="32" ry="18" fill="#7a4826"/>${RING[n].map(([x,y],i)=>`<circle cx="${x}" cy="${y*.7}" r="7.500" fill="${i<full?'#ffc94d':'#ffffff'}" stroke="#115253" stroke-width="2"/>`).join('')}</svg>`;
/* open tables */
const note=keep.get('baaz-note');if(note){$('news').textContent=note;$('news').hidden=false;keep.set('baaz-note',null)}
const tables=new Map(),KEEP=QUIET;let ready=false,linked=false,shut=new Set();
const quiet=at=>{const m=Math.round((Date.now()-at)/6e4);return m<3?'':m<60?`Quiet for ${m} minutes`:'Quiet for over an hour'};
function card(code,T,names,tag){const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;e.textContent=x;return e},b=document.createElement('button'),d=document.createElement('div'),top=el('strong','',T.name),n=names.length,e=T.n-n;b.className='tbl';b.innerHTML=mini(T.n,n,T.key);if(tag)top.append(el('i',/^Quiet|idden$/.test(tag)?'dim':'',tag));
 d.append(top,el('span','',n?`${n} ${n===1?'player':'players'}, ${e?e+' empty seat'+(e===1?'':'s'):'table full, you can watch'}`:`Nobody sitting, ${T.n} empty seats`));const u=el('div','who','');names.forEach(x=>u.append(el('b','',x)));if(n)d.append(u);b.append(d);b.onclick=()=>go(code);return b}
function draw(){
 const now=Date.now(),list=[...tables.entries()].filter(([c,t])=>!shut.has(c)&&!mine.some(x=>x.code===c&&x.my>=0&&!x.gone)&&t.names.length&&idleFor(t)<KEEP).sort((a,b)=>(a[1].names.length>=a[1].T.n)-(b[1].names.length>=b[1].T.n)||b[1].at-a[1].at),key=JSON.stringify(list.map(([c,t])=>[c,t.names,t.playing,quiet(t.act)]))+linked+ready;
 if(key===draw.key)return;draw.key=key;
 $('open').replaceChildren(...list.map(([c,t])=>card(c,t.T,t.names,quiet(t.act)||(t.playing?'Playing':'Waiting'))));
 $('none').hidden=!!list.length;$('none').textContent=ready?'No open tables right now. Start one and your friends will see it here.':'Looking for open tables';recent()}
const lobby=openTable(LOBBY,BROKERS(),up=>{linked=up;draw()},true);
lobby.collection('open').onSnapshot(q=>{ready=true;tables.clear();for(const d of q.docs){const t=d.data(),T=tableOf(d.id);if(!T||t.code!==d.id||typeof t.at!=='number')continue;if(idleFor(t)>QUIET*2){lobby.forget('open/'+d.id);continue}if(t.listed===true&&tables.size<80)tables.set(d.id,{T,names:(Array.isArray(t.names)?t.names:[]).slice(0,T.n).map(n=>String(n).slice(0,14)),playing:t.playing===true,at:Math.min(t.at,Date.now()),act:Math.min(typeof t.act==='number'?t.act:t.at,Date.now())})}draw()});
shut=closedTables(lobby,()=>{const r=keep.get('baaz-recent')||[],k=r.filter(x=>!shut.has(x.code));if(k.length!==r.length)keep.set('baaz-recent',k);draw.key='';draw()});
lobby.start.catch(()=>{$('none').textContent='The table list could not start in this browser.'});setInterval(()=>{draw();recent()},5000);
/* new table */
let pick='6',size=6,listed=load('baaz-open')!=='no';
function choose(){
 $('games').replaceChildren(...ALL.flatMap(([k,g])=>{const b=document.createElement('button'),s=document.createElement('strong'),p=document.createElement('span');b.className='game';b.setAttribute('aria-pressed',k===pick);s.textContent=g.name;p.textContent=g.what;b.append(s,p);b.onclick=()=>{pick=k;size=k==='l'||g.size.at(-1)>4&&k!=='6'?4:g.size[0];choose()};const hd=k==='6'?'Card games':k==='l'?'Board games':'';if(!hd)return[b];const t=document.createElement('h3');t.textContent=hd;return[t,b]}));
 const g=ALL.find(x=>x[0]===pick)[1];$('sizes').hidden=g.size.length<2;$('chips').replaceChildren(...g.size.map(n=>{const b=document.createElement('button');b.textContent=n;b.className='chip';b.setAttribute('aria-pressed',n===size);b.setAttribute('aria-label',n+' players');b.onclick=()=>{size=n;choose()};return b}));
 $('who1').setAttribute('aria-pressed',listed);$('who0').setAttribute('aria-pressed',!listed);$('whoNote').textContent=listed?'The table shows in the list above. Anyone who opens 6 Baaz can see the players\' names, sit, watch and join its voice chat.':'The table stays off the main page. Only people with your link, and the owner of 6 Baaz, can see it.';
 $('start').textContent=`Start ${g.name}`}
$('who1').onclick=()=>{listed=true;save('baaz-open','yes');choose()};$('who0').onclick=()=>{listed=false;save('baaz-open','no');choose()};
$('start').onclick=()=>{const code=newCode(pick,size);signed(()=>{keep.set('baaz-new',{code,listed});go(code)})};choose();
/* tables this phone was at: these are read directly, so hidden ones show their players here too, but only on this phone */
const mine=(keep.get('baaz-recent')||[]).filter(x=>x&&tableOf(String(x.code))&&Date.now()-x.at<7*864e5).slice(0,3).map(x=>({code:x.code,at:x.at,used:0,T:tableOf(x.code),names:null,listed:null,db:null}));
function recent(){const show=mine.filter(x=>!x.gone&&!shut.has(x.code)&&!(!(x.my>=0)&&tables.get(x.code)?.names.length&&idleFor(tables.get(x.code))<KEEP)&&x.names?.length&&Date.now()-(x.used||x.at)<QUIET),key=JSON.stringify(show.map(x=>[x.code,x.names,x.listed,x.my]));if(key===recent.key)return;recent.key=key;$('backBox').hidden=!show.length;
 $('back').replaceChildren(...show.map(x=>{const w=document.createElement('div');w.append(card(x.code,x.T,x.names,x.my>=0?x.listed?'You sit here':'You sit here, hidden':x.listed?'':'Hidden'));if(!x.listed){const b=document.createElement('button');b.className='showit';b.textContent='Show this table to everyone';b.onclick=()=>{b.disabled=true;b.textContent='Showing it';x.db.doc('info/main').set({listed:true}).then(()=>lobby.doc('open/'+x.code).set({code:x.code,names:x.names,playing:x.playing===true,listed:true,at:Date.now()})).catch(()=>{b.disabled=false;b.textContent='Try again'})};w.append(b)}if(x.my>=0){const l=document.createElement('button');l.className='showit';l.textContent='Leave this table';l.onclick=async()=>{l.disabled=true;try{await vacate({...x,names:x.full||[]},lobby);forget(x)}catch{l.disabled=false;l.textContent='Try again'}};w.append(l)}return w}))}
const forget=x=>{x.gone=true;x.my=-1;keep.set('baaz-recent',(keep.get('baaz-recent')||[]).filter(r=>r.code!==x.code));recent()};
mine.forEach((x,i)=>setTimeout(()=>{x.db=openTable(x.code,BROKERS(),()=>{});x.db.collection('tables/main/seats').onSnapshot(q=>{const s=[];x.my=-1;for(const d of q.docs){const v=d.data(),k=+d.id.slice(1);if(v.id&&v.id===load('rung-id'))x.my=k;if(v.id&&k<x.T.n)s[k]=String(v.name||'Player').slice(0,14)}x.full=s;x.names=s.filter(Boolean);draw();recent()});x.db.doc('info/main').onSnapshot(d=>{x.listed=!!(d.exists&&d.data().listed);recent()});x.db.doc('tables/main').onSnapshot(d=>{x.playing=!!(d.exists&&d.data().hands)});x.db.doc('info/alive').onSnapshot(d=>{if(d.exists)x.used=Math.min(+d.data().at||0,Date.now());recent()});x.db.doc('info/ended').onSnapshot(d=>{if(d.exists)forget(x)});x.db.doc('owner/order').onSnapshot(async d=>{if(d.exists&&d.data().closed&&await genuine(d.data(),x.code))forget(x)})},400*i));
if(window.BaazApp){$('paste').hidden=false;$('paste').onclick=()=>{const c=BaazApp.invite();if(c&&tableOf(c))go(c);else $('paste').textContent='Copy the invite link first, then tap here'}}
async function newer(){try{const r=await fetch('version.txt?'+Date.now(),{cache:'no-store'});const t=(await r.text()).trim();if(r.ok&&/^[0-9a-f]{10}$/.test(t)&&t!=='2b20490a53')$('fresh').hidden=false}catch{}}
$('fresh').onclick=()=>location.reload();setTimeout(newer,4000);setInterval(newer,120000);

}
