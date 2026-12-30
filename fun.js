/* A little celebration for winners and friendly teasing for losers. Everything is worked out from the table itself,
   so every phone shows the same thing. Lines: [as friends say it, English]. */
const TEASE={cry:[['Rona nahin!','No crying!'],['Agli baar sahi!','Better luck next time!'],['Seekh ke aao!','Go and practise!'],['Chai pilao ab!','Now you buy the tea!']],near:['Itna kareeb!','So close!']};
const teaseOf=(g,k=0)=>TEASE.cry[(g.round+g.v+k)%TEASE.cry.length];
/* the end of a round: who wears the crown, who gets teased and how. n: players */
function roast(key,g,n){const all=[...Array(n).keys()],pick=teaseOf(g);let win=[],lose=[],face='😭',line=pick,on=-1;
 if(key==='6'||key==='r'||key==='o'||key==='v'){if(!(g.won>=0))return{win,lose,face,line,on};win=all.filter(i=>i%2===g.won);lose=all.filter(i=>i%2!==g.won);const L=1-g.won,got=(key==='6'?g.sars:g.got)[L],need=key==='6'?g.need[L]:7;on=lose.includes(g.caller)?g.caller:lose[0];
  if(key==='6'&&g.rejected){face='🐔';line=g.refuser>=0?['Challenge se dar gaye!','Scared of the challenge!']:['Double se dar gaye!','Scared of the double!'];on=g.refuser>=0?g.refuser:g.caller}
  else if(key==='6'&&g.bitalTo>=0){face='😂';line=null}
  else if(key==='6'&&g.caller%2===L&&(g.need[L]===7||g.raised)){face='🤡';line=['Yeh tha challenge?','That was the challenge?']}
  else if((key==='r'||key==='o'||key==='v')&&g.gc>=0){face='🐔';line=['GC! Ek sar bhi nahin!','GC! Not even one sar!']}
  else if(!got){face='🐔';line=['Kot! Ek sar bhi nahin!','Not even one sar!']}
  else if(need-got===1){line=TEASE.near}
  else if(on===g.caller){face='🤡';line=['Apne hi rung mein haar!','Lost with your own rung!']}}
 else if(key==='t'){if(!(g.won>=0))return{win,lose,face,line:null,on};win=[g.won];lose=all.filter(i=>i!==g.won);on=lose.reduce((a,i)=>g.got[i]<g.got[a]?i:a);if(!g.got[on]){face='🐔';line=['Ek sar bhi nahin!','Not even one sar!']}else if(g.got[g.won]-g.got[on]===1)line=TEASE.near;else if(on===g.caller){face='🤡';line=['Apne hi rung mein haar!','Lost with your own rung!']}}
 else if(key==='h'){if(g.loser>=0){win=all.filter(i=>i!==g.loser);on=g.loser;const c=g.hands[on].length;line=c>14?[`${c} patte! Dukaan kholo!`,`${c} cards! Open a shop!`]:pick}}
 else if(key==='b'){win=[g.won];lose=all.filter(i=>i!==g.won);on=lose.reduce((a,i)=>g.hands[i].length>g.hands[a].length?i:a);const c=g.hands[on].length;line=c>14?[`${c} patte! Dukaan kholo!`,`${c} cards! Open a shop!`]:c<3?TEASE.near:[`${c} patte reh gaye!`,`Stuck with ${c} cards!`];if(c>14)face='🤡'}
 else if(key==='k'){win=[g.won];on=1-g.won;lose=[on];const c=g.hands[on].length;if(c>9){face='🤡';line=[`${c} patte! Dukaan kholo!`,`${c} cards! Open a shop!`]}else line=c===1?TEASE.near:[`${c} patte reh gaye!`,`Stuck with ${c} cards!`]}
 else if(key==='l'){const home=i=>g.pos[i].filter(p=>p===56).length,side=i=>g.team?i%2:i;if(!(g.won>=0))return{win,lose:all,face:'🥱',line:['Kisi ne nahin maara!','Nobody killed anyone!'],on:0};win=all.filter(i=>side(i)===g.won);lose=all.filter(i=>side(i)!==g.won);on=lose.reduce((a,i)=>home(i)<home(a)?i:a);if(g.big?.length){on=g.big[0];return{win,lose,face:'🤡',line:['Bari haar! Ek bhi maar nahin!','Big loss! Not one kill!'],on,big:g.big}}if(!home(on)){face='🐔';line=['Ek goti bhi ghar nahin!','Not one piece home!']}else if(home(on)===3)line=['Bas ek goti reh gayi!','Just one piece short!']}
 else if('sfdgamqeuwnpj'.includes(key)){const two=key==='m'||key==='e'||key==='n',side=i=>two?i%2:i;if(!(g.won>=0))return{win,lose:all,face:'🤝',line:['Barabar ki takkar!','An even fight!'],on:0};win=all.filter(i=>side(i)===g.won);lose=all.filter(i=>side(i)!==g.won);on=lose[(g.round+g.v)%lose.length];
  if(key==='s'){on=lose.reduce((a,i)=>g.pos[i]>g.pos[a]?i:a);if(g.pos[on]>90)line=TEASE.near}
  else if(key==='m'&&g.kot){face='🐔';line=g.kot==='all'?['Ek sar bhi nahin!','Not even one sar!']:['Ek dehla bhi nahin!','Not even one ten!']}
  else if(key==='q'||key==='u'){on=lose.reduce((a,i)=>g.hands[i].length>g.hands[a].length?i:a);const c=g.hands[on].length;if(key==='q')line=c===1?TEASE.near:[`${c} patte reh gaye!`,`Stuck with ${c} cards!`]}
  else if(key==='p'){on=lose.reduce((a,i)=>g.plus[i]<g.plus[a]?i:a);if(!g.plus[on]){face='🐔';line=['Ek patta bhi nahin!','Not even one card!']}else if(lose.some(i=>g.plus[g.won]-g.plus[i]<=10)){on=lose.reduce((a,i)=>g.plus[i]>g.plus[a]?i:a);line=TEASE.near}else face='🥷'}
  else if(key==='j'){on=lose.reduce((a,i)=>g.total[i]<g.total[a]?i:a);face='😅';line=['Qismat kharab!','Bad luck!']}
  else if(key==='w'){on=lose.reduce((a,i)=>g.total[i]<g.total[a]?i:a);face='🥷'}
  else if(key==='f'){face='🙈';line=['Dekha hi nahin!','You did not see it!']}}
 else if(key==='x'||key==='c'){if(!(g.won>=0)){lose=all;face=key==='x'?'🥱':'🤝';on=0;line=key==='x'?['Koi nahin jeeta!','Nobody could win!']:['Barabar ki takkar!','An even fight!']}
  else{win=[g.won];lose=[1-g.won];on=1-g.won;const moves=key==='c'?+g.fen.split(' ')[5]:0;
   if(key==='x'){face='🙈';line=['Dekha hi nahin!','You did not see it!']}
   else if(g.why==='time'){face='⏰';line=['Waqt khatam!','Out of time!']}
   else if(g.why==='resign'){face='🏃';line=['Maidan chhod diya!','Ran away!']}
   else if(moves<=12){face='🤡';line=[`${moves} chaalon mein khatam!`,`Over in ${moves} moves!`]}
   else line=['Badshah gaya!','The king has fallen!']}}
 return{win,lose,face,line,on}}
/* something funny in the middle of a game: [{i: seat, face, line}] */
function moment(key,g,p){const L=[],add=(i,face,line)=>L.push({i,face,line});if(g.round!==p.round||g.v-p.v>2)return L;
 if(key==='l'){if(!Array.isArray(g.dice))return L;if(g.moved&&g.hit){for(const s of new Set(g.hit.map(h=>h.s))){const c=g.hit.filter(h=>h.s===s).length;add(s,'😭',p.killer?.[s]&&!g.killer?.[s]?['Killer ka tag gaya!','Killer tag lost!']:c>1?[`${c} gotiyan gayin!`,`${c} pieces gone!`]:g.hit.find(h=>h.s===s).from>38?['Ghar ke paas aa ke!','So near home!']:['Goti gayi!','Piece gone!'])}g.killer?.[g.moved.s]&&!p.killer?.[g.moved.s]?add(g.moved.s,'😎',['Killer ban gaya!','A killer now!']):add(g.moved.by,'😎')}
  if(g.missed&&g.moved)add(g.moved.by,'🤦',['Maarna bhool gaye!','Forgot to kill!']);
  if(!g.moved&&g.shown?.out==='three')add(g.shown.s,'😅',['Teen chhakke, baari gayi!','Three sixes, turn gone!']);
  if(!g.moved&&g.shown?.out==='open')add(g.shown.s,'🤝',['Madadgar ban gaya!','A helping hand!']);
  if(g.moved?.to===56&&!g.missed&&g.phase==='play')add(g.moved.by,'🎉')}
 else if(key==='c'){const i=[0,1].find(k=>(g.took?.[k]||'').length>(p.took?.[k]||'').length);if(i!=null&&g.phase==='play'){const was=p.took[i]||'',now=[...g.took[i]];for(const x of was){const k=now.indexOf(x);if(k>=0)now.splice(k,1)}if(now[0]==='q')add(1-i,'😱',['Rani gayi!','The queen is gone!']);else if(now[0]==='r')add(1-i,'😬')}}
 else if(key==='k'){const l=g.last;if(l.caught){add(l.caught.s,'🤦',['Last card bolna bhool gaya!','Forgot to say Last card!']);add(1-l.caught.s,'😂')}else if(l.said||l.k==='say')add(l.s,'😎',['Last card!','Last card!']);else if(l.k==='pick')add(l.s,'😭',[`${l.n} patte uthao!`,`Pick up ${l.n} cards!`])}
 else if(key==='h'){if(g.done&&g.pickup>=0&&g.phase==='play'){const c=g.trick.length;add(g.pickup,'😭',[`${c} patte uthao!`,`Pick up ${c} cards!`]);add(g.by,'😈')}}
 else if(key==='b'){const r=g.reveal;if(r&&!p.reveal&&g.phase==='play')r.truth?(add(r.by,'🤦',['Galat pakra!','Wrong call!']),add(r.s,'😇')):(add(r.s,'🤥',['Jhoota pakra gaya!','Caught lying!']),add(r.by,'😎'))}
 else if(g.phase==='play'&&g.trick.length===(key==='6'?6:key==='t'?3:4)&&g.winner>=0){const led=g.trick[0].c[1],w=g.trick.find(t=>t.s===g.winner),ace=g.trick.find(t=>t.c==='A'+led);
  if(ace&&led!==g.rung&&w.c[1]===g.rung){add(ace.s,'😭',['Ikka kat gaya!','Your ace got cut!']);add(w.s,'😎')}else if(g.took>=0&&g.taken>=5)add(g.winner,'😎',[`${g.taken} sar le gaya!`,`Took ${g.taken} sars!`])}
 return L}
/* show a face, and maybe a line, beside a seat */
function pop(i,face,line,ms=2700){const seat=document.querySelector(`.seat[data-i="${i}"]`),box=document.getElementById('party'),T=document.getElementById('table').getBoundingClientRect();if(!seat||!box||document.hidden)return;
 box.querySelector(`.jeer[data-for="${i}"]`)?.remove();const r=seat.getBoundingClientRect(),low=r.top+r.height/2>T.top+T.height/2,d=document.createElement('div'),f=document.createElement('span');d.className='jeer '+(low?'low':'');d.dataset.for=i;f.textContent=face;d.append(f);
 if(line){const b=document.createElement('b');let en=false;try{en=localStorage.getItem('rung-bots')==='en'}catch{}if(line.own){b.className='own';b.dir='auto';b.textContent=line.own;d.classList.add('txt')}else b.textContent=line[en?1:0];d.append(b)}
 box.append(d);const w=d.offsetWidth/2+6;d.style.left=Math.max(w,Math.min(innerWidth-w,r.left+r.width/2))+'px';d.style.top=(low?r.top-4:r.bottom+4)+'px';setTimeout(()=>d.remove(),ms);return d}
/* later(f, ms) runs f only if the round is still over */
function celebrate(key,g,n,later,wait,sound){const R=roast(key,g,n);later(()=>R.win.forEach(i=>pop(i,key==='h'?'😂':'👑',null,4200)),wait+150);if(R.on>=0&&(R.line||R.lose.length))later(()=>{if(R.win.length)sound('sad');R.lose.filter(i=>i!==R.on).forEach(i=>pop(i,R.big&&!R.big.includes(i)?'😭':R.face,null,3000));pop(R.on,R.face,R.line,3000)},wait+1500)}
/* an Ace has just been cut: the last card laid is the first rung card on a sar that holds the Ace of the suit led */
const aceCut=(t,rung)=>{const x=t?.at(-1),led=t?.[0]?.c?.[1];return !!x&&t.length>1&&!!rung&&!x.dead&&x.c[1]===rung&&led!==rung&&t.slice(0,-1).some(y=>y.c==='A'+led&&!y.dead)&&!t.slice(0,-1).some(y=>y.c[1]===rung&&!y.dead)};
function banter(key,g,p,sound){const L=moment(key,g,p);if(!L.length||document.hidden)return;setTimeout(()=>{if(L.some(x=>x.line))sound(L[0].face==='😎'||L[0].face==='🎉'?'pass':'sad');L.forEach(x=>pop(x.i,x.face,x.line))},key==='b'?1300:key==='l'||key==='c'?450:250)}
