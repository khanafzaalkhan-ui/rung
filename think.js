/* How the bots think in the card games. A bot knows only what a careful player knows: its own cards, the cards already played, who could not follow a suit, and who picked up which cards.
   It deals the unknown cards to the others at random in a way that fits all that, plays the rest of the round quickly with every card it could play now, and takes the card that did best on average.
   Nothing is learned from one game to the next. */
const Think=(()=>{
 const trickGames='6rvotamph',rand=Math.random,mixed=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 /* one possible way the hidden cards could lie */
 function guess(g,i){const H=g.hands,n=H.length,no=g.no||[],known=g.kn||[],shut=g.hid&&i!==g.caller,out=Array.from({length:n},(_,j)=>j===i?[...H[i]]:[]);let pool=[];for(let j=0;j<n;j++)if(j!==i)for(const c of H[j])(known[j]||[]).includes(c)?out[j].push(c):pool.push(c);
  if(shut)pool.push(g.hid);if(g.stock)pool.push(...g.stock);mixed(pool);const x={...g,hands:out,sim:true};if(shut)x.hid=pool.pop();
  const order=[...Array(n).keys()].filter(j=>j!==i).sort((a,b)=>(no[b]||'').length-(no[a]||'').length||rand()-.5);
  for(const j of order){const need=H[j].length-out[j].length,bad=no[j]||'';if(need<=0)continue;const take=[],rest=[];for(const c of pool)take.length<need&&!bad.includes(c[1])?take.push(c):rest.push(c);while(take.length<need)take.push(rest.pop());out[j].push(...take);pool=rest}
  if(g.stock)x.stock=pool;return x}
 /* how good a finished round is for player i */
 const worth={
  r:(x,i)=>(x.won===i%2?1:0)+(x.got[i%2]-x.got[1-i%2])/40+(x.gc>=0?x.gc===i%2?-.4:.2:0),
  t:(x,i)=>(x.won===i?1:0)+x.got[i]/30,
  a:(x,i)=>x.plus[i]/60-x.plus.reduce((a,p,j)=>j===i?a:a+p,0)/600,
  m:(x,i)=>(x.won===i%2?1:0)+(x.tens[i%2].length-x.tens[1-i%2].length)/12+(x.kot?x.won===i%2?.4:-.4:0),
  q:(x,i)=>x.won===i?1:-x.hands[i].length/20,
  p:(x,i)=>(x.won===i?1:0)+(x.plus[i]-Math.max(...x.plus.filter((_,j)=>j!==i)))/200,
  6:(x,i)=>(x.won===i%2?1:0)*(1+x.worth/40)+(x.sars[i%2]-x.sars[1-i%2])/40,
  h:(x,i)=>x.loser===i?-1-x.hands[i].length/80:0};worth.o=worth.v=worth.r;
 function best(key,E,g,ms){if(g.offer)return null;const i=g.turn;if(!trickGames.includes(key)||g.phase!=='play'||g.stage==='bid')return null;const L=E.legal(g,i),ask=!!E.mayCall?.(g,i);if(L.length<2&&!ask)return null;
  const M=L.map(c=>({c,v:0,go:x=>E.play(x,i,c)}));if(ask)M.push({c:'ask',v:0,go:x=>E.call(x,i)});const t0=performance.now(),W=worth[key];let k=0;
  for(;k<60;k++){if(k>3&&performance.now()-t0>ms||performance.now()-t0>ms*2)break;const w=guess(g,i);for(const m of M){let x=m.go(w),q=0;if(!x){m.v=-1e9;continue}while(x.phase==='play'&&q++<420){const y=E.bot(x);if(!y)break;x=y}m.v+=x.phase==='over'?W(x,i):key==='h'?-.5*x.hands[i].length/13:0}}
  if(!k)return null;/* the ordinary choice wins when things are equal */const usual=E.bot(g),u=usual&&(usual.trick?.at(-1)?.c||'');let top=M[0];for(const m of M){m.v=m.v/k+(m.c===u?.004:0)-(key==='h'&&(g.done||!g.trick.length)?.06*Math.min(5,g.led?.[m.c]||0):0);/* not the same card again and again */if(m.v>top.v)top=m}return top.go(g)}
 return{/* less thinking while people talk: the phone needs its time for the voices */move:(key,E,g,ms=window.inVoice?.()?40:130)=>{try{return best(key,E,g,ms)||E.bot(g)}catch{return E.bot(g)}},guess}})();
