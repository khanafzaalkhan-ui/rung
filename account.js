/* Signing in with a phone number or email and a password, so the app, the browser and other phones are the same player.
   There is no server: the two together make a secret key on the phone, and the player's name, photo and seat are kept encrypted under it.
   The password is never sent anywhere. The number or email goes to nobody but the owner of Online Baithak, locked so that only the owner can read it, and only after the player has been told, on the sign-up page or by a notice. */
const account=(()=>{
 const info=()=>{const a=keep.get('baaz-account');return a&&/^acc[a-f0-9]{64}$/.test(a.code)?a:null},wait=ms=>new Promise(r=>setTimeout(r,ms)),get=k=>{try{return localStorage.getItem(k)||''}catch{return''}},put=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch{}};
 /* 0300 1234567, +92 300 1234567 and 923001234567 are the same number */
 function login(s){s=String(s||'').normalize('NFKC').replace(/[\u06F0-\u06F9]/g,c=>c.charCodeAt(0)-0x6F0).replace(/[\u0660-\u0669]/g,c=>c.charCodeAt(0)-0x660).trim();
  if(s.includes('@')){s=s.toLowerCase();return/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s)?{key:s,label:s}:null}
  if(/[^\d\s()+.\-]/.test(s))return null;const plus=s.startsWith('+');let d=s.replace(/\D/g,'');if(d.startsWith('00'))d=d.slice(2);else if(!plus&&d.startsWith('0'))d='92'+d.slice(1);else if(!plus&&/^3\d{9}$/.test(d))d='92'+d;return d.length>=10&&d.length<=15?{key:d,label:'+'+d}:null}
 function weak(p,l){if(p.length<6)return'Use a password of at least 6 letters or numbers.';if(/^(.)\1+$/.test(p)||'01234567890123456789 98765432109876543210 abcdefghijklmnop qwertyuiop password'.includes(p.toLowerCase())||l.key.includes(p.toLowerCase()))return'That password is too easy to guess. Choose another one.';return''}
 const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
 async function codeOf(l,p){const e=new TextEncoder(),k=await crypto.subtle.importKey('raw',e.encode(p.normalize('NFKC')),'PBKDF2',false,['deriveBits']),b=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:e.encode('6baaz player|'+l.key),iterations:600000},k,256);return'acc'+hex(b)}
 /* one number or email, one account: a scrambled mark says that it is taken, and which password key belongs to it */
 async function regOf(l){return'num'+(await codeOf({key:'number|'+l.key},'6baaz number')).slice(3)}
 const print=async code=>hex(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('6baaz mark '+code))).slice(0,32);
 const valid=async(reg,mark,reset)=>!!mark&&!(reset&&reset.closed&&reset.at>mark.at&&await genuine(reset,reg));
 const good=d=>d&&typeof d.id==='string'&&/^[a-z0-9]{6,24}$/.test(d.id)&&typeof d.name==='string'&&d.name.trim()&&typeof d.at==='number';
 const mineNow=at=>({id:get('rung-id'),name:get('rung-name').trim().slice(0,14),pic:myPic(),sex:mySex(),at});
 const adopt=d=>{put('rung-id',d.id);put('rung-name',d.name.trim().slice(0,14));keep.set('baaz-pic',typeof d.pic==='string'&&PIC.test(d.pic)?d.pic:'');if(SEX.includes(d.sex))keep.set('baaz-sex',d.sex);keep.set('baaz-me-at',d.at)};
 let db=null,first=null,heard=null;
 /* a small tally for the owner's statistics: kept in the player's own account, and sent locked so that only the owner can read it */
 const pad=n=>String(n).padStart(2,'0'),day=(t=Date.now())=>{const d=new Date(t);return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())},obj=o=>o&&typeof o==='object'&&!Array.isArray(o)?o:{};
 const bare=()=>({log:[],made:0,last:0,act:[],p:{},w:{},g:{},s:{},gd:{},av:{},ad:{},ac:{},lg:''}),stats=()=>({...bare(),...obj(keep.get('baaz-stats'))}),top=(a,b)=>{const o={...obj(a)};for(const[k,v]of Object.entries(obj(b)))o[k]=Math.max(+o[k]||0,+v||0);return o};
 const recent=o=>Object.fromEntries(Object.entries(o).sort().slice(-31));
 /* ads: av counts showings by place, ac counts taps, ad counts showings by day for two weeks */
 const fortnight=o=>{const from=day(Date.now()-13*864e5);return Object.fromEntries(Object.entries(o).filter(([k])=>k>=from).sort().slice(-150))};
 /* two phones of one player: every counter keeps the higher number */
 /* the last 60 finished games: which game, when (in minutes), 1 with others or 0 alone, 1 if won */
 const games=(...l)=>[...new Map(l.flat().filter(x=>Array.isArray(x)&&x[1]>0).map(x=>[x[0]+x[1],x])).values()].sort((a,b)=>a[1]-b[1]).slice(-60);
 const merge=(a,b)=>{a={...bare(),...a};b={...bare(),...b};return{made:a.made&&b.made?Math.min(a.made,b.made):a.made||b.made,last:Math.max(a.last,b.last),act:[...new Set([...a.act,...b.act])].sort().slice(-31),log:games(a.log,b.log),p:top(a.p,b.p),w:top(a.w,b.w),g:top(a.g,b.g),s:top(a.s,b.s),gd:recent(top(a.gd,b.gd)),av:top(a.av,b.av),ac:top(a.ac,b.ac),ad:fortnight(top(a.ad,b.ad)),...((+a.okAt||0)>=(+b.okAt||0)?{ok:a.ok,okAt:a.okAt}:{ok:b.ok,okAt:b.okAt}),lg:(a.last>=b.last?a:b).lg}};
 let post=null,postT=0;const statId=async()=>'st/'+hex(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('6baaz stat '+get('rung-id')))).slice(0,20);
 async function report(){const id=await statId();if(!post){const d=openTable(STATS,BROKERS(),()=>{},{only:id});post=new Promise(r=>d.doc(id).onSnapshot(()=>r(d)))}const d=await post,{lg,ok,okAt,...s}=stats();await d.doc(id).set(await forOwner({...s,contact:ok===1?info()?.label||'':'',said:okAt?ok===1?1:0:-1,name:get('rung-name').trim().slice(0,14),at:Date.now()}))}
 const note=s=>{keep.set('baaz-stats',s);if(db)db.db.doc('stats').set(s).catch(()=>{});keep.set('baaz-stat-due',null);clearTimeout(postT);postT=setTimeout(()=>report().catch(()=>keep.set('baaz-stat-due',1)),600)};
 /* showings are many, so they are sent together, at most once a minute */
 let adT=0;const flush=()=>{clearTimeout(adT);adT=0;if(db&&info()&&keep.get('baaz-stat-due'))note(stats())};document.addEventListener('visibilitychange',()=>{if(document.hidden)flush()});
 function visit(made){const s=stats(),d=day(),n=get('rung-name'),was=JSON.stringify([s.made,s.act.at(-1),keep.get('baaz-stat-name')]);if(made&&(!s.made||made<s.made))s.made=made;if(!s.made)s.made=keep.get('baaz-me-at')||Date.now();if(!s.act.includes(d))s.act=[...s.act,d].slice(-31);if(was===JSON.stringify([s.made,d,n]))return;s.last=Date.now();keep.set('baaz-stat-name',n);note(s)}
 function open(code){let linked,got;const link=new Promise(r=>linked=r),d=openTable(code,BROKERS(),up=>{if(up)linked(true)},true),x={db:d,me:null,link,loaded:new Promise(r=>got=r)};d.doc('me').onSnapshot(s=>{x.me=s.exists?s.data():null;x.changed?.();got()});return x}
 /* look for a player with these details */
 async function find(l,p){const[code,reg]=await Promise.all([codeOf(l,p),regOf(l)]),x=open(code),n=openTable(reg,BROKERS(),()=>{},true);let mark=null,reset=null,seen;const saw=new Promise(r=>seen=r);n.doc('mark').onSnapshot(s=>{mark=s.exists?s.data():null;seen()});n.doc('reset').onSnapshot(s=>{reset=s.exists?s.data():null});if(!await Promise.race([x.link,wait(12000).then(()=>false)])){x.db.close();throw new Error('offline')}await x.loaded;await saw;for(let i=0;i<12&&!(x.me&&mark);i++)await wait(250);const taken=await valid(reg,mark,reset),right=taken&&mark.k===await print(code);
  return{db:x.db,reg,n,code,label:l.label,taken,right,me:right&&good(x.me)?x.me:null,close(){x.db.close();n.close()}}}
 return{info,login,weak,find,regOf,
  /* the main page also looks after the mark, and hears when the owner has reset this account */
  guard(gone){const a=info();if(!a?.reg)return;const n=openTable(a.reg,BROKERS(),()=>{},true);let mark=null,ok=false;n.doc('mark').onSnapshot(s=>{mark=s.exists?s.data():null;if(!ok){ok=true;wait(4000).then(async()=>{if(mark&&info()&&mark.k===await print(a.code))visit(mark.at);if(!mark&&info())n.doc('mark').set({k:await print(a.code),at:keep.get('baaz-me-at')||Date.now()}).catch(()=>{})})}});
   n.doc('reset').onSnapshot(async s=>{if(!s.exists)return;const r=s.data();await wait(1500);if(info()&&r.closed&&await genuine(r,a.reg)&&(mark?mark.at<r.at||mark.k!==await print(a.code):true)){try{const id=await statId(),d=openTable(STATS,BROKERS(),()=>{},{only:id});await new Promise(r=>d.doc(id).onSnapshot(r));d.forget(id);await wait(600)}catch{}gone()}})},
  /* use what was found, or start a new account with the player on this phone */
  async use(f,make){if(f.me)adopt(f.me);else if(make){if(!get('rung-id'))put('rung-id','p'+Math.random().toString(36).slice(2,12));const at=Date.now();keep.set('baaz-me-at',at);keep.set('baaz-stats',{...stats(),ok:1,okAt:at});/* the sign-up page says that the owner sees the number or email */await f.db.doc('me').set(mineNow(at));if(!f.right)await f.n.doc('mark').set({k:await print(f.code),at});await wait(900)}else return false;
   keep.set('baaz-account',{code:f.code,label:f.label,reg:f.reg});try{const s=await f.db.doc('seats').get();if(s.exists&&Array.isArray(s.data().list))keep.set('baaz-seats',s.data().list.map(String).slice(0,6))}catch{}return true},
  /* on every page: keep this phone and the account the same; the newest change wins. redo: called when the player changed */
  start(redo,seats){const a=info();if(!a)return;db=open(a.code);heard=new Promise(r=>first=r);
   db.db.doc('seats').onSnapshot(s=>{if(s.exists&&Array.isArray(s.data().list)){const l=s.data().list.map(String).filter(c=>whichTable(c)).slice(0,6);keep.set('baaz-seats',l);seats?.(l)}first()});
   const same=()=>{if(!info())return;const r=good(db.me)?db.me:null,at=keep.get('baaz-me-at')||0;if(r&&r.at>at){const id=r.id!==get('rung-id');adopt(r);redo?.(id)}else if(r&&r.at<at)this.push()};
   db.db.doc('stats').onSnapshot(s=>{if(s.exists&&info())keep.set('baaz-stats',merge(stats(),obj(s.data())))});
   db.changed=same;db.loaded.then(async()=>{await wait(4000);/* the relays may forget: whoever is signed in puts it back */if(!db.me&&info()&&get('rung-name'))this.push();else same();if(info())visit();setTimeout(flush,1500)})},
  /* an ad was shown (place: 'b' signboard, 't' table) or tapped */
  ad(id,place){const s=stats(),up=(o,k)=>o[k]=(+o[k]||0)+1;if(place)up(s.av,id+'.'+place),up(s.ad,day()+'|'+id);else up(s.ac,id);s.ad=fortnight(s.ad);keep.set('baaz-stats',s);keep.set('baaz-stat-due',1);if(!place)flush();else if(!adT)adT=setTimeout(flush,window.AD_MS||60000)},
  /* a game has ended. solo: against bots only; won: by this player; lead: the one phone at the table that counts the game itself */
  game(key,id,solo,won,lead){if(!info())return;const s=stats(),up=(o,k)=>o[k]=(+o[k]||0)+1;if(!solo&&s.lg===id)return;s.last=Date.now();const d=day();if(!s.made)s.made=keep.get('baaz-me-at')||Date.now();if(!s.act.includes(d))s.act=[...s.act,d].slice(-31);s.log=games(s.log||[],[[key,Math.floor(Date.now()/6e4),solo?0:1,won?1:0]]);if(solo)up(s.s,key);else{s.lg=id;up(s.p,key);if(won){const was=badgeOf(winsOf(s));up(s.w,key);const now=badgeOf(winsOf(s));if(now>was)document.dispatchEvent(new CustomEvent('newbadge',{detail:now}))}if(lead){up(s.g,key);up(s.gd,d);s.gd=recent(s.gd)}}note(s)},
  /* may the owner see the number or email? true, false, or null if this player was never asked */
  shares(){const s=stats();return s.okAt?s.ok===1:null},
  share(yes){note({...stats(),ok:yes?1:0,okAt:Date.now()})},
  ready:()=>heard?Promise.race([heard,wait(5000)]):Promise.resolve(),
  /* a new name or photo */
  touch(){keep.set('baaz-me-at',Date.now());this.push()},
  push(){if(!db)return;const d=mineNow(keep.get('baaz-me-at')||Date.now());if(good(d))db.db.doc('me').set(d).catch(()=>{})},
  sat(list){if(db)db.db.doc('seats').set({list,at:Date.now()}).catch(()=>{})},
  leave(){for(const k of['baaz-account','baaz-me-at','baaz-pic','baaz-sex','baaz-seats','baaz-recent','baaz-stats','baaz-stat-name','baaz-stat-due','baaz-told','baaz-mates','baaz-news-log','baaz-news-quiet','rung-id','rung-name'])put(k,null);put('baaz-had','1')}}})();
