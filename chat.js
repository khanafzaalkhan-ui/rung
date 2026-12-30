/* Emojis and short phrases for the players, shown beside their seat on every phone. Only the number of the choice is sent.
   Players can also type: the words go, sealed with the table's key, to the phones at the table and are kept nowhere else. */
const EMOS=['😂','😎','😭','😡','😱','👏','❤️','🤔','🙏','🔥','😜','🥱'],
 PHRASES=[['👋','Assalam o Alaikum!','Hello, everyone!'],['👏','Shabash!','Well done!'],['🤩','Wah wah!','Wow!'],['⏰','Jaldi karo!','Hurry up!'],['🙏','Sorry yaar!','Sorry, friend!'],['💪','Main jeetunga!','I am going to win!'],['🤨','Yeh kya khela?','What was that?'],['😏','Sambhal ke!','Be careful!'],['🍀','Kismat hai!','Just luck!'],['☕','Chai lao!','Bring the tea!'],['🔁','Ek aur game!','One more game!'],['🤝','Khuda hafiz!','Goodbye!']];
const CHATMAX=120,cleanText=x=>typeof x==='string'?x.slice(0,400).replace(/[\u0000-\u001f\u007f\u200b\u2028-\u202e\u2060-\u2069\ufeff]+/g,' ').replace(/\s+/g,' ').trim().slice(0,CHATMAX):'';
/* seats() gives the seats now on show, mine() my own seat or -1 */
function quickChat({db,me,seats,mine,solo,sound}){const $$=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e},btn=document.getElementById('emoBtn'),tray=document.getElementById('emoTray'),heard={},hidden=new Set();let sent=0,linked=null,kids=false,unread=0;
 const A=$$('div','emos'),B=$$('div','says'),box=$$('div','chatlog'),form=$$('form','chatform'),inp=$$('input'),go=$$('button','','Send'),note=$$('p','small chatnote'),back=$$('button','unhide','Show hidden players'),x=$$('button','chatx','×'),dot=$$('span','unread own');
 inp.maxLength=CHATMAX;inp.placeholder='Write a message';inp.setAttribute('aria-label','Write a message');inp.autocomplete='off';inp.enterKeyHint='send';inp.dir='auto';go.type='submit';back.type=x.type='button';x.setAttribute('aria-label','Close messages');box.setAttribute('role','log');note.setAttribute('role','status');dot.hidden=true;
 const count=n=>{unread=n;dot.hidden=!n;dot.textContent=n>9?'9+':n},atEnd=()=>box.scrollTop=box.scrollHeight,shut=()=>{tray.hidden=true;inp.blur();btn.setAttribute('aria-expanded',false)};
 const line=(id,name,words,ready)=>{if(!box.querySelector('.msg'))box.replaceChildren();const r=$$('div','msg'+(id===me?' mine':'')),w=$$('span','own',words);r.dataset.id=id;w.dir='auto';if(id!==me){const n=$$('b','own',name),h=$$('button','','🙈');n.dir='auto';h.type='button';h.setAttribute('aria-label','Hide this player');h.onclick=e=>{e.stopPropagation();hidden.add(id);marks()};r.append(n,h)}r.append(w);if(ready)r.classList.add('ready');box.append(r);while(box.children.length>40)box.firstChild.remove();atEnd();if(tray.hidden&&id!==me&&!ready)count(unread+1)};
 const marks=()=>{for(const r of box.querySelectorAll('.msg'))r.hidden=hidden.has(r.dataset.id);back.hidden=!hidden.size;atEnd()};back.onclick=e=>{e.stopPropagation();hidden.clear();marks()};
 const english=()=>{try{return localStorage.getItem('rung-bots')==='en'}catch{return false}};
 const show=(i,k,id)=>{const p=k<100?null:PHRASES[k-100],e=p?p[0]:EMOS[k];if(!e)return;pop(i,e,p?[p[1],p[2]]:null,3200);sound('pass');if(id&&p)line(id,seats()[i].name,e+' '+p[english()?2:1],true)};
 const type=(i,id,w)=>{if(tray.hidden)pop(i,'💬',{own:w},Math.min(9000,4500+w.length*45));if(id!==me)sound('pass');line(id,seats()[i].name,w)};
 const send=k=>{shut();const i=mine();if(i<0||Date.now()-sent<1200)return;sent=Date.now();show(i,k,solo()?'':me);
  if(solo()){/* a bot answers now and then */const n=seats().length,j=(i+1+Math.floor(Math.random()*(n-1)))%n;if(Math.random()<.7)setTimeout(()=>solo()&&show(j,Math.random()<.5?Math.floor(Math.random()*EMOS.length):101+Math.floor(Math.random()*8)),1300);return}
  db()?.say({t:'emo',pid:me,k}).catch(()=>{})};
 const say=what=>{note.textContent=what;note.hidden=!what};say('');
 form.onsubmit=async e=>{e.preventDefault();const w=cleanText(inp.value),i=mine();if(!w||i<0||solo()||kids)return;if(Date.now()-sent<1000)return say('Wait a moment, then send again.');if(!navigator.onLine||!db())return say('No internet. Your message was not sent.');sent=Date.now();try{await db().say({t:'txt',pid:me,x:w})}catch{return say('No internet. Your message was not sent.')}say('');inp.value='';type(i,me,w)};
 const add=(box,list,base,f)=>list.forEach((x,k)=>{const b=$$('button');b.type='button';f(b,x);b.onclick=()=>send(base+k);box.append(b)});
 add(A,EMOS,0,(b,x)=>b.textContent=x);
 const words=()=>{const en=english();B.replaceChildren();add(B,PHRASES,100,(b,x)=>{const s=document.createElement('span');s.dir='auto';s.textContent=x[en?2:1];b.append(x[0]+' ',s)})};
 const mode=()=>{const s=solo();box.hidden=s;form.hidden=s||kids;if(!box.querySelector('.msg'))box.replaceChildren($$('p','small',kids?'On Kids Corner tables only the ready messages can be sent.':'Messages show here. Everyone at this table sees them, also people watching.'))};
 form.append(inp,go);back.hidden=true;tray.append($$('strong','','Messages'),x,box,back,form,note,A,B);btn.append(dot);
 /* the keyboard covers the bottom of the page: keep the panel above it, and leave room for the messages while typing */
 const vv=window.visualViewport,fit=()=>{const k=vv?Math.max(0,innerHeight-vv.height-vv.offsetTop):0;tray.style.bottom=k>60?k+6+'px':'';tray.style.maxHeight=vv&&k>60?vv.height-12+'px':'';if(document.activeElement===inp)atEnd()};vv?.addEventListener('resize',fit);vv?.addEventListener('scroll',fit);
 inp.onfocus=()=>{setTimeout(()=>{if(document.activeElement===inp){tray.classList.add('typing');atEnd()}},120)};inp.onblur=()=>setTimeout(()=>{if(document.activeElement!==inp)tray.classList.remove('typing')},150);
 go.onpointerdown=e=>e.preventDefault();/* the keyboard stays open for the next message */
 x.onclick=e=>{e.stopPropagation();shut()};
 btn.onclick=e=>{e.stopPropagation();if(tray.hidden){words();mode();say('');count(0)}tray.hidden=!tray.hidden;btn.setAttribute('aria-expanded',!tray.hidden);if(tray.hidden)inp.blur();else{fit();atEnd()}};
 /* only a tap that began outside closes the panel: it changes size when typing starts, so a tap on the box can end outside it */
 let inside=false;document.addEventListener('pointerdown',e=>{inside=tray.contains(e.target)},true);document.addEventListener('click',e=>{if(!tray.hidden&&!inside&&!tray.contains(e.target))shut()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!tray.hidden){shut();btn.focus()}});
 return{/* called whenever the table is drawn */
  tick(){const d=db();if(d&&d!==linked){linked=d;kids=false;d.doc('info/main').onSnapshot(s=>{if(d!==linked)return;kids=!!(s.exists&&s.data().kids);mode()});d.onSay(m=>{if(d!==linked||m.t!=='emo'&&m.t!=='txt'||m.pid===me||solo()||hidden.has(m.pid)||Date.now()-(heard[m.pid]||0)<900)return;const w=m.t==='txt'?cleanText(m.x):'';if(m.t==='txt'?!w||kids:!Number.isInteger(m.k)||m.k<0)return;const i=(seats()||[]).findIndex(s=>s.id&&s.id===m.pid);if(i<0)return;heard[m.pid]=Date.now();if(w)type(i,m.pid,w);else show(i,m.k,m.pid)})}
   const on=!!seats()&&mine()>=0;btn.hidden=!on;if(!on&&!tray.hidden)shut();/* on board games the button sits next to Voice */if(document.body.classList.contains('bd')){const v=document.getElementById('voice'),home=v.hidden?v.parentNode:v;if(btn.parentNode!==home)home.append(btn)}}}}
