/* Playing together on one phone: every seat has a name or a bot, and the phone goes from hand to hand.
   Only the player who holds the phone sees cards; before the next player's cards show, that player has to tap. */
const Here=(()=>{const H={on:false,view:-1,last:0,ask:-1,passed:-1,
 begin(names){H.on=true;H.view=H.ask=H.passed=-1;const s=names.map((n,i)=>n?{id:'here'+i,name:n}:{id:'',name:''});H.last=Math.max(0,s.findIndex(x=>x.id));return s},
 stop(){H.on=false;H.view=H.ask=-1;chip('')},
 /* a: whose turn it is, person: is that somebody at this phone; open: a game without hidden cards; hold: the holder still has something to do */
 step(a,person,open,hold,over){if(over){H.view=H.ask=-1;return}if(open){if(hold)return;H.view=person?a:-1;H.ask=-1;if(person)H.last=a;return}if(!person||H.view===a){H.ask=-1;return}if(hold)return;H.ask=a;H.view=-1},
 take(){H.view=H.last=H.ask;H.ask=-1},
 /* what the footer says while the phone changes hands. st: what it would have said */
 words(st,note,name){return{st:`Give the phone to ${name}`,note:st.replace(/\s*Waiting for .*$/,'').trim()||note,act:`<button class="main" data-here="take">${name}, tap to see your cards</button>`}},
 chip,
 /* who plays: a name for each seat, empty for a bot. seat(i): the second line of a seat, options: the game's own choices */
 ask_(n,own,seat,start,options,cancel){const d=document.createElement('dialog'),h=document.createElement('h2'),p=document.createElement('p'),box=document.createElement('div'),op=document.createElement('div'),w=document.createElement('p'),go=document.createElement('button'),no=document.createElement('button'),old=keep.get('baaz-here')||[],F=[];let opts={},done=false;
  d.className='heredlg';h.textContent='Play together on this phone';p.textContent='Type the name of each player. An empty seat is played by a bot.';
  for(let i=0;i<n;i++){const l=document.createElement('label'),t=document.createElement('span'),f=document.createElement('input');t.textContent=seat(i);f.maxLength=14;f.placeholder='Bot';f.autocomplete='off';f.value=i?String(old[i]||'').slice(0,14):own;f.setAttribute('aria-label','Name for seat '+(i+1));l.append(t,f);box.append(l);F.push(f)}
  const paint=()=>{op.innerHTML=options?options(opts):''};paint();op.onclick=e=>{const b=e.target.closest('[data-opt]');if(!b)return;e.stopPropagation();const[k,v]=b.dataset.opt.split('-');opts={...opts,[k]:v==='1'};paint()};
  w.className='warn';w.setAttribute('role','alert');go.className='main';go.textContent='Start';no.textContent='Cancel';go.onclick=()=>{const N=F.map(f=>f.value.trim().slice(0,14));if(N.filter(Boolean).length<2){w.textContent='Type at least two names.';(F.find(f=>!f.value.trim())||F[0]).focus();return}if(new Set(N.filter(Boolean).map(x=>x.toLowerCase())).size<N.filter(Boolean).length){w.textContent='Two players have the same name. Change one.';return}keep.set('baaz-here',N);done=true;d.close();start(N,opts)};
  no.onclick=()=>d.close();d.addEventListener('close',()=>{d.remove();if(!done)cancel?.()});box.className='hereseats';d.append(h,p,box,op,w,go,no);document.body.append(d);d.showModal()}};
 function chip(name){let e=document.getElementById('holder');if(!e){if(!name)return;e=document.createElement('p');e.id='holder';e.className='jeer0';document.getElementById('status').before(e)}e.hidden=!name;if(e.textContent!==name)e.textContent=name}
 return H})();
