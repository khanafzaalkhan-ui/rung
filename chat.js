/* Emojis and short phrases for the players, shown beside their seat on every phone. Only the number of the choice is sent. */
const EMOS=['😂','😎','😭','😡','😱','👏','❤️','🤔','🙏','🔥','😜','🥱'],
 PHRASES=[['👋','Assalam o Alaikum!','Hello, everyone!'],['👏','Shabash!','Well done!'],['🤩','Wah wah!','Wow!'],['⏰','Jaldi karo!','Hurry up!'],['🙏','Sorry yaar!','Sorry, friend!'],['💪','Main jeetunga!','I am going to win!'],['🤨','Yeh kya khela?','What was that?'],['😏','Sambhal ke!','Be careful!'],['🍀','Kismat hai!','Just luck!'],['☕','Chai lao!','Bring the tea!'],['🔁','Ek aur game!','One more game!'],['🤝','Khuda hafiz!','Goodbye!']];
/* seats() gives the seats now on show, mine() my own seat or -1 */
function quickChat({db,me,seats,mine,solo,sound}){const btn=document.getElementById('emoBtn'),tray=document.getElementById('emoTray'),heard={};let sent=0,linked=null;
 const show=(i,k)=>{const p=k<100?null:PHRASES[k-100],e=p?p[0]:EMOS[k];if(!e)return;pop(i,e,p?[p[1],p[2]]:null,3200);sound('pass')};
 const send=k=>{tray.hidden=true;btn.setAttribute('aria-expanded',false);const i=mine();if(i<0||Date.now()-sent<1200)return;sent=Date.now();show(i,k);
  if(solo()){/* a bot answers now and then */const n=seats().length,j=(i+1+Math.floor(Math.random()*(n-1)))%n;if(Math.random()<.7)setTimeout(()=>solo()&&show(j,Math.random()<.5?Math.floor(Math.random()*EMOS.length):101+Math.floor(Math.random()*8)),1300);return}
  db()?.say({t:'emo',pid:me,k}).catch(()=>{})};
 const add=(box,list,base,f)=>list.forEach((x,k)=>{const b=document.createElement('button');b.type='button';f(b,x);b.onclick=()=>send(base+k);box.append(b)});
 const A=document.createElement('div'),B=document.createElement('div');A.className='emos';B.className='says';add(A,EMOS,0,(b,x)=>b.textContent=x);
 const words=()=>{let en=false;try{en=localStorage.getItem('rung-bots')==='en'}catch{}B.replaceChildren();add(B,PHRASES,100,(b,x)=>{const s=document.createElement('span');s.dir='auto';s.textContent=x[en?2:1];b.append(x[0]+' ',s)})};tray.append(A,B);
 btn.onclick=e=>{e.stopPropagation();if(tray.hidden)words();tray.hidden=!tray.hidden;btn.setAttribute('aria-expanded',!tray.hidden)};
 document.addEventListener('click',e=>{if(!tray.hidden&&!e.target.closest('#emoTray')){tray.hidden=true;btn.setAttribute('aria-expanded',false)}});
 return{/* called whenever the table is drawn */
  tick(){const d=db();if(d&&d!==linked){linked=d;d.onSay(m=>{if(m.t!=='emo'||m.pid===me||solo()||!Number.isInteger(m.k)||m.k<0||Date.now()-(heard[m.pid]||0)<900)return;const i=(seats()||[]).findIndex(s=>s.id&&s.id===m.pid);if(i<0)return;heard[m.pid]=Date.now();show(i,m.k)})}
   const on=!!seats()&&mine()>=0;btn.hidden=!on;if(!on)tray.hidden=true;/* on board games the button sits next to Voice */if(document.body.classList.contains('bd')){const v=document.getElementById('voice'),home=v.hidden?v.parentNode:v;if(btn.parentNode!==home)home.append(btn)}}}}
