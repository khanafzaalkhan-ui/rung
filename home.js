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
const ALL=[['6',GAME6],...['r','t','h','b'].map(k=>[k,GAMES[k]])];
const RING={3:[[50,88],[88,30],[12,30]],4:[[50,88],[91,50],[50,12],[9,50]],5:[[50,88],[90,60],[74,14],[26,14],[10,60]],6:[[50,88],[88,70],[88,30],[50,12],[12,30],[12,70]]};
const mini=(n,full)=>`<svg viewBox="0 0 100 70" aria-hidden="true"><ellipse cx="50" cy="35" rx="40" ry="26" fill="#115253"/><ellipse cx="50" cy="35" rx="38.500" ry="24.500" fill="#1d8583"/><ellipse cx="50" cy="35" rx="33.500" ry="19.500" fill="#fffaf0"/><ellipse cx="50" cy="35" rx="32" ry="18" fill="#7a4826"/>${RING[n].map(([x,y],i)=>`<circle cx="${x}" cy="${y*.7}" r="7.500" fill="${i<full?'#ffc94d':'#ffffff'}" stroke="#115253" stroke-width="2"/>`).join('')}</svg>`;
/* open tables, heard live */
const tables=new Map();let linked=false,asked=0;
function card(code,big,small,pic,names,tag){const b=document.createElement('button'),d=document.createElement('div'),el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;e.textContent=x;return e};b.className='tbl';b.innerHTML=pic;const top=el('strong','',big);if(tag)top.append(el('i','',tag));d.append(top,el('span','',small));if(names){const u=el('div','who','');names.forEach(n=>u.append(el('b','',n)));d.append(u)}b.append(d);b.onclick=()=>go(code);return b}
function draw(){
 const now=Date.now();for(const[c,t]of tables)if(now-t.at>42000||!t.seated)tables.delete(c);
 const list=[...tables.entries()].sort((a,b)=>(a[1].seated>=a[1].T.n)-(b[1].seated>=b[1].T.n)||b[1].seated-a[1].seated||(a[0]<b[0]?-1:1)),key=JSON.stringify(list.map(([c,t])=>[c,t.names,t.playing]))+linked+(asked&&now-asked>3500);
 if(key===draw.key)return;draw.key=key;
 $('open').replaceChildren(...list.map(([c,t])=>{const e=t.T.n-t.seated;return card(c,t.T.name,`${t.seated} ${t.seated===1?'player':'players'}, ${e?e+' empty seat'+(e===1?'':'s'):'table full, you can watch'}`,mini(t.T.n,t.seated),t.names,t.playing?'Playing':'Waiting')}));
 $('none').hidden=!!list.length;$('none').textContent=!linked?'Looking for open tables':asked&&now-asked>3500?'No open tables right now. Start one and your friends will see it here.':'Looking for open tables'}
const lobby=openTable(LOBBY,BROKERS(),up=>{linked=up;if(up){asked=asked||Date.now();lobby.say({t:'ask'}).catch(()=>{})}draw()});
lobby.onSay(m=>{if(m.t!=='table'||typeof m.code!=='string'||tables.size>=60&&!tables.has(m.code))return;const T=tableOf(m.code);if(!T)return;tables.set(m.code,{T,seated:Math.max(0,Math.min(T.n,m.seated|0)),names:(Array.isArray(m.names)?m.names:[]).slice(0,T.n).map(n=>String(n).slice(0,14)),playing:m.playing===true,at:Date.now()});draw()});
lobby.start.catch(()=>{$('none').textContent='The table list could not start in this browser.'});
setInterval(()=>{if(!document.hidden&&linked)lobby.say({t:'ask'}).catch(()=>{})},20000);setInterval(draw,1000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&linked)lobby.say({t:'ask'}).catch(()=>{})});
/* new table */
let pick='6',size=6,listed=load('baaz-open')!=='no';
function choose(){
 $('games').replaceChildren(...ALL.map(([k,g])=>{const b=document.createElement('button'),s=document.createElement('strong'),p=document.createElement('span');b.className='game';b.setAttribute('aria-pressed',k===pick);s.textContent=g.name;p.textContent=g.what;b.append(s,p);b.onclick=()=>{pick=k;size=g.size.at(-1)>4&&k!=='6'?4:g.size[0];choose()};return b}));
 const g=ALL.find(x=>x[0]===pick)[1];$('sizes').hidden=g.size.length<2;$('chips').replaceChildren(...g.size.map(n=>{const b=document.createElement('button');b.textContent=n;b.className='chip';b.setAttribute('aria-pressed',n===size);b.setAttribute('aria-label',n+' players');b.onclick=()=>{size=n;choose()};return b}));
 $('who1').setAttribute('aria-pressed',listed);$('who0').setAttribute('aria-pressed',!listed);$('whoNote').textContent=listed?'The table shows in the list above. Anyone who opens 6 Baaz can see the players\' names, sit, watch and join its voice chat.':'The table is hidden. Only people you send the link to can find it.';
 $('start').textContent=`Start ${g.name}`}
$('who1').onclick=()=>{listed=true;save('baaz-open','yes');choose()};$('who0').onclick=()=>{listed=false;save('baaz-open','no');choose()};
$('start').onclick=()=>{const code=newCode(pick,size);signed(()=>{keep.set('baaz-new',{code,listed});go(code)})};choose();
/* tables this phone was at */
const back=(keep.get('baaz-recent')||[]).filter(x=>x&&tableOf(String(x.code))&&Date.now()-x.at<7*864e5).slice(0,4);$('backBox').hidden=!back.length;
const ago=t=>{const m=Math.round((Date.now()-t)/6e4);return m<2?'just now':m<60?m+' minutes ago':m<1440?Math.round(m/60)+(Math.round(m/60)===1?' hour ago':' hours ago'):Math.round(m/1440)+(Math.round(m/1440)===1?' day ago':' days ago')};
$('back').replaceChildren(...back.map(x=>{const T=tableOf(x.code);return card(x.code,T.name,ago(x.at),mini(T.n,0))}));
if(window.BaazApp){$('paste').hidden=false;$('paste').onclick=()=>{const c=BaazApp.invite();if(c&&tableOf(c))go(c);else $('paste').textContent='Copy the invite link first, then tap here'}}
async function newer(){try{const r=await fetch('version.txt?'+Date.now(),{cache:'no-store'});const t=(await r.text()).trim();if(r.ok&&/^[0-9a-f]{10}$/.test(t)&&t!=='417a6f35cc')$('fresh').hidden=false}catch{}}
$('fresh').onclick=()=>location.reload();setTimeout(newer,4000);setInterval(newer,120000);

}
