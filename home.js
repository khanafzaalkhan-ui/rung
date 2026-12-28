{
const $=i=>document.getElementById(i),load=k=>{try{return localStorage.getItem(k)}catch{return null}},save=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};

/* the player: a name and a picture, kept on this phone */
const who=()=>(load('rung-name')||'').trim(),inn=()=>!!account.info();let editing=!who()||!inn(),fresh=null,old=load('baaz-had')==='1',working=false,then=null;
/* a friend's invite link brought us here: go on to that table after signing up */
let going=null;try{going=sessionStorage.getItem('baaz-then')}catch{}
function me(){const p=fresh??myPic(),n=who(),a=account.info(),up=!a&&!old;$('card').hidden=editing;$('form').hidden=!editing;$('face').innerHTML=$('bigFace').innerHTML=portrait(p,editing?$('name').value:n,'');$('hello').textContent=n;
 $('formTitle').textContent=a?'Your player':up?'Sign up':'Sign in';$('photo').firstChild.textContent=p?'Change photo':'Add a photo';$('noPhoto').hidden=!p;$('nameBox').hidden=$('picBox').hidden=!a&&old;$('ids').hidden=!!a;$('out').hidden=!a;$('swap').hidden=!!a;$('swap').textContent=up?'I already have an account':'I am new here: sign up';$('goBtn').textContent=a?'Save':up?'Sign up':'Sign in';$('pass').autocomplete=up?'new-password':'current-password';
 $('formNote').textContent=a?'Players at your table see your name and photo, never your number or email.':up?'One account for each number or email. Choose a new password only for this game and remember it. Other players see only your name and photo.':'Use the same details in the app and on every phone, and you are the same player everywhere.';
 $('acct').textContent=a?'Signed in with '+(a.label.includes('@')?a.label.replace(/^(.{2}).*(@.*)$/,'$1•••$2'):a.label.slice(0,3)+'•••'+a.label.slice(-4)):'';$('acct').hidden=!a}
$('name').value=who();$('name').oninput=me;$('show').onchange=()=>$('pass').type=$('show').checked?'text':'password';$('swap').onclick=()=>{old=!old;$('warn').textContent='';me()};
$('file').onchange=async()=>{const f=$('file').files[0];$('file').value='';if(!f)return;try{fresh=await shrink(f);$('warn').textContent=''}catch{$('warn').textContent='That picture could not be used. Try another one.'}me()};
$('noPhoto').onclick=()=>{fresh='';me()};
const stop=(t,e)=>{$('warn').textContent=t;if(e)$(e).focus()};
$('form').onsubmit=async e=>{e.preventDefault();if(working)return;const up=!inn()&&!old,n=$('name').value.trim();if((inn()||up)&&!n)return stop('Type your name first.','name');
 if(!inn()){const l=account.login($('whoId').value),p=$('pass').value;if(!l)return stop('Type a full mobile number, like 0300 1234567, or an email address.','whoId');const w=up?account.weak(p,l):p?'':'Type your password.';if(w)return stop(w,'pass');
  working=true;$('goBtn').disabled=$('swap').disabled=true;stop(up?'Making your account':'Signing in');const free=t=>{working=false;$('goBtn').disabled=$('swap').disabled=false;stop(t)};
  try{const f=await account.find(l,p);
   if(!f.right){if(f.taken){f.close();if(up)old=true;me();return free(up?'This number or email already has an account. Sign in with its password.':'That password is not right for this number or email.')}if(!up){f.close();return free('There is no account with this number or email yet. Tap "I am new here" to sign up.')}}
   if(!f.me&&!up){f.close();old=false;me();return free('Your account is here, but your name needs to be typed again.')}
   if(f.me&&f.me.id!==load('rung-id'))for(const x of mine)if(x.my>=0)try{await vacate({...x,names:x.full||[]},lobby)}catch{}
   if(!f.me){save('rung-name',n);if(fresh!==null)keep.set('baaz-pic',fresh)}
   await account.use(f,true);stop(f.me?'Welcome back, '+f.me.name+'!':'Welcome, '+n+'!');const to=going;try{sessionStorage.removeItem('baaz-then')}catch{}setTimeout(()=>{if(to&&tableOf(to))location.href=(tableOf(to).key==='6'?'index.html#':'play.html#')+to;else location.reload()},800)}
  catch{free('That did not go through. Check your internet connection and try again.')}return}
 save('rung-name',n);if(fresh!==null)keep.set('baaz-pic',fresh);fresh=null;editing=false;stop('');me();account.touch();if(then){const f=then;then=null;f()}};
$('edit').onclick=()=>{editing=true;$('name').value=who();me()};
$('out').onclick=async()=>{for(const x of mine)if(x.my>=0)try{await vacate({...x,names:x.full||[]},lobby)}catch{}account.leave();location.reload()};
const signed=f=>{if(who()&&inn()&&!editing)return f();then=f;editing=true;me();stop(inn()?'Type your name and save it to go on.':'Sign up or sign in first. It takes a minute.');$('form').scrollIntoView({behavior:'smooth',block:'center'})};
signboard($('sign'));me();if(inn())try{sessionStorage.removeItem('baaz-then')}catch{}else if(going)stop('Sign up or sign in first, then your table opens.');
const go=code=>signed(()=>location.href=(tableOf(code).key==='6'?'index.html#':'play.html#')+code);
const ALL=[['6',GAME6],...['r','t','h','b','k','l','c','x'].map(k=>[k,GAMES[k]])];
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
lobby.collection('open').onSnapshot(q=>{ready=true;tables.clear();for(const d of q.docs){const t=d.data(),T=tableOf(d.id);if(!T||t.code!==d.id||typeof t.at!=='number')continue;if(idleFor(t)>QUIET*2){lobby.forget('open/'+d.id);continue}if(t.listed===true&&tables.size<80)tables.set(d.id,{T,names:(Array.isArray(t.names)?t.names:[]).slice(0,T.n).map(n=>String(n).slice(0,14)),who:(Array.isArray(t.who)?t.who:[]).map(String),playing:t.playing===true,at:Math.min(t.at,Date.now()),act:Math.min(typeof t.act==='number'?t.act:t.at,Date.now())})}onceEach();draw()});
/* nobody is shown at two tables: a player counts only where he was active last */
function onceEach(){const last=new Map();for(const[c,t]of tables)for(const w of t.who)if(!last.has(w)||tables.get(last.get(w)).act<t.act)last.set(w,c);for(const[c,t]of tables)if(t.who.length===t.names.length)t.names=t.names.filter((n,i)=>last.get(t.who[i])===c)}
shut=closedTables(lobby,()=>{const r=keep.get('baaz-recent')||[],k=r.filter(x=>!shut.has(x.code));if(k.length!==r.length)keep.set('baaz-recent',k);draw.key='';draw()});
lobby.start.catch(()=>{$('none').textContent='The table list could not start in this browser.'});setInterval(()=>{draw();recent()},5000);
/* new table */
let pick='6',size=6,listed=load('baaz-open')!=='no';
function choose(){
 $('games').replaceChildren(...ALL.flatMap(([k,g])=>{const b=document.createElement('button'),s=document.createElement('strong'),p=document.createElement('span');b.className='game';b.setAttribute('aria-pressed',k===pick);s.textContent=g.name;p.textContent=g.what;b.append(s,p);const row=document.createElement('div');row.className='gamerow';row.append(b);rulesButton(row,g.name,()=>[...g.rules,...(k==='6'?[]:[`If a player does nothing for ${g.idle?'1 minute':'30 seconds'} on their turn, a bot plays for them until they come back.`])]);b.onclick=()=>{pick=k;size=k==='l'||g.size.at(-1)>4&&k!=='6'?4:g.size[0];choose()};const hd=k==='6'?'Card games':k==='l'?'Board games':'';if(!hd)return[row];const t=document.createElement('h3');t.textContent=hd;return[t,row]}));
 const g=ALL.find(x=>x[0]===pick)[1];$('sizes').hidden=g.size.length<2;$('chips').replaceChildren(...g.size.map(n=>{const b=document.createElement('button');b.textContent=n;b.className='chip';b.setAttribute('aria-pressed',n===size);b.setAttribute('aria-label',n+' players');b.onclick=()=>{size=n;choose()};return b}));
 $('who1').setAttribute('aria-pressed',listed);$('who0').setAttribute('aria-pressed',!listed);$('whoNote').textContent=listed?'The table shows in the list above. Anyone who opens Online Baithak can see the players\' names, sit, watch and join its voice chat.':'The table stays off the main page. Only people with your link, and the owner of Online Baithak, can see it.';
 $('start').textContent=`Start ${g.name}`}
$('who1').onclick=()=>{listed=true;save('baaz-open','yes');choose()};$('who0').onclick=()=>{listed=false;save('baaz-open','no');choose()};
$('start').onclick=()=>{const code=newCode(pick,size);signed(()=>{keep.set('baaz-new',{code,listed});go(code)})};choose();
/* tables this phone was at: these are read directly, so hidden ones show their players here too, but only on this phone */
const mine=[...(keep.get('baaz-recent')||[]).filter(x=>x&&tableOf(String(x.code))&&Date.now()-x.at<7*864e5).slice(0,3),...(keep.get('baaz-seats')||[]).filter(c=>tableOf(String(c))).map(code=>({code,at:Date.now()}))].filter((x,i,l)=>l.findIndex(y=>y.code===x.code)===i).map(x=>({code:x.code,at:x.at,used:0,T:tableOf(x.code),names:null,listed:null,db:null}));
function recent(){const show=mine.filter(x=>!x.gone&&!shut.has(x.code)&&!(!(x.my>=0)&&tables.get(x.code)?.names.length&&idleFor(tables.get(x.code))<KEEP)&&x.names?.length&&Date.now()-(x.used||x.at)<QUIET),key=JSON.stringify(show.map(x=>[x.code,x.names,x.listed,x.my]));if(key===recent.key)return;recent.key=key;$('backBox').hidden=!show.length;
 $('back').replaceChildren(...show.map(x=>{const w=document.createElement('div');w.append(card(x.code,x.T,x.names,x.my>=0?x.listed?'You sit here':'You sit here, hidden':x.listed?'':'Hidden'));if(!x.listed){const b=document.createElement('button');b.className='showit';b.textContent='Show this table to everyone';b.onclick=()=>{b.disabled=true;b.textContent='Showing it';x.db.doc('info/main').set({listed:true}).then(()=>lobby.doc('open/'+x.code).set({code:x.code,names:x.names,playing:x.playing===true,listed:true,at:Date.now()})).catch(()=>{b.disabled=false;b.textContent='Try again'})};w.append(b)}if(x.my>=0){const l=document.createElement('button');l.className='showit';l.textContent='Leave this table';l.onclick=async()=>{l.disabled=true;try{await vacate({...x,names:x.full||[]},lobby);forget(x)}catch{l.disabled=false;l.textContent='Try again'}};w.append(l)}return w}))}
const forget=x=>{x.gone=true;x.my=-1;keep.set('baaz-recent',(keep.get('baaz-recent')||[]).filter(r=>r.code!==x.code));recent()};
const follow=(x,i)=>setTimeout(()=>{x.db=openTable(x.code,BROKERS(),()=>{});x.db.collection('tables/main/seats').onSnapshot(q=>{const s=[];x.my=-1;x.ids=[];for(const d of q.docs){const v=d.data(),k=+d.id.slice(1);if(v.id&&v.id===load('rung-id'))x.my=k;if(v.id&&k<x.T.n)x.ids[k]=String(v.id),s[k]=String(v.name||'Player').slice(0,14)}x.full=s;x.names=s.filter(Boolean);draw();recent()});x.db.doc('info/main').onSnapshot(d=>{x.listed=!!(d.exists&&d.data().listed);recent()});x.db.doc('tables/main').onSnapshot(d=>{x.playing=!!(d.exists&&d.data().hands)});x.db.doc('info/alive').onSnapshot(d=>{if(d.exists)x.used=Math.min(+d.data().at||0,Date.now());recent()});x.db.doc('info/ended').onSnapshot(d=>{if(d.exists)forget(x)});x.db.doc('owner/order').onSnapshot(async d=>{if(d.exists&&d.data().closed&&await genuine(d.data(),x.code))forget(x)})},400*i);mine.forEach(follow);
/* signing in */
account.start(id=>{if(id)location.reload();else{if(!editing)me()}},l=>l.filter(c=>!mine.some(x=>x.code===c)).forEach((code,i)=>{const x={code,at:Date.now(),used:0,T:tableOf(code),names:null,listed:null,db:null};mine.push(x);follow(x,i)}));
account.guard(()=>{account.leave();keep.set('baaz-note','Your account was reset by the owner. Please sign up again.');location.reload()});
if(window.BaazApp){$('paste').hidden=false;$('paste').onclick=()=>{const c=BaazApp.invite();if(c&&tableOf(c))go(c);else $('paste').textContent='Copy the invite link first, then tap here'}}
async function newer(){try{const r=await fetch('version.txt?'+Date.now(),{cache:'no-store'});const t=(await r.text()).trim();if(r.ok&&/^[0-9a-f]{10}$/.test(t)&&t!=='bf61ff44bc')$('fresh').hidden=false}catch{}}
$('fresh').onclick=()=>location.reload();setTimeout(newer,4000);setInterval(newer,120000);

}
