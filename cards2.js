/* More card games: Call Break, Mendikot, Satte pe Satta, Seep, Rummy, Dakaiti, and Badshah Wazeer Chor Sipahi.
   Rules first (pure, as in games.js), then how each looks: a view gives the table, the seats' second line, the status line with its buttons, and which cards can be tapped.
   more: the match goes on after this round. */
const scored=(s,n)=>s.score.length===n?[...s.score]:Array(n).fill(0),bySuit=(a,b)=>SUITS.indexOf(a[1])-SUITS.indexOf(b[1])||V(b)-V(a);
const dealt=(n,each,rnd,d=mix(pack(),rnd))=>({hands:Array.from({length:n},(_,i)=>d.slice(i*each,i*each+each)),rest:d.slice(n*each)});

/* ---- Call Break: say how many sars you will win; spades is always the rung; five rounds. Points are kept in tenths ---- */
const CallBreak={side:i=>i,ROUNDS:5,full:g=>g.trick.length===4,
 deal(p,rnd=Math.random){const s=start(p,4,rnd),on=p.more;return{...s,score:scored(s,4),phase:'play',hands:dealt(4,13,rnd).hands,rung:'S',stage:'bid',bids:[0,0,0,0],got:[0,0,0,0],total:on?p.total:[0,0,0,0],plus:null,hand:on?p.hand+1:1,more:false,k:0,winner:-1,turn:(s.dealer+1)%4,won:-1}},
 bid(g,i,n){if(g.phase!=='play'||g.stage!=='bid'||g.turn!==i||!(n>=1&&n<=8)||n%1)return null;const x={...g,v:g.v+1,bids:g.bids.map((b,j)=>j===i?n:b),turn:(i+1)%4};if(x.bids.every(b=>b))x.stage='play';return x},
 legal(g,i){if(g.stage==='bid')return[];const h=g.hands[i],t=CallBreak.full(g)?[]:g.trick;if(!t.length)return h;const b=high(t,'S').c,led=t[0].c[1],f=h.filter(c=>c[1]===led),over=L=>{const u=L.filter(c=>c[1]===b[1]&&V(c)>V(b));return u.length?u:null};
  if(f.length)return b[1]===led&&over(f)||f;const s=h.filter(c=>c[1]==='S');return b[1]==='S'?over(s)||h:s.length?s:h},
 play(g,i,c){if(g.phase!=='play'||g.stage!=='play'||g.turn!==i||!CallBreak.legal(g,i).includes(c))return null;const x={...g,v:g.v+1,no:noted(g,i,g.trick.length%4?g.trick[0].c[1]:'',c),hands:g.hands.map((h,j)=>j===i?without(h,[c]):h),trick:[...(CallBreak.full(g)?[]:g.trick),{s:i,c}],got:[...g.got],winner:-1,turn:(i+1)%4};
  if(x.trick.length<4)return x;const w=high(x.trick,'S').s;x.winner=x.turn=w;x.k++;x.got[w]++;if(x.k<13)return x;
  x.phase='over';x.plus=x.bids.map((b,j)=>x.got[j]>=b?b*10+x.got[j]-b:-b*10);x.total=x.total.map((t,j)=>t+x.plus[j]);x.more=x.hand<CallBreak.ROUNDS;x.next=(g.dealer+1)%4;
  if(!x.more){const m=Math.max(...x.total),L=[0,1,2,3].filter(j=>x.total[j]===m);x.won=L.length===1?L[0]:-1;if(x.won>=0){x.score=[...x.score];x.score[x.won]++}}return x},
 bot(g){const i=g.turn,h=g.hands[i],by=s=>h.filter(c=>c[1]===s);if(g.stage==='bid'){let v=0;for(const s of'HCD'){const L=by(s),n=L.length;if(L.some(c=>c[0]==='A')&&n<7)v+=.95;if(L.some(c=>c[0]==='K')&&n>1&&n<6)v+=.7;if(L.some(c=>c[0]==='Q')&&n>2&&n<5)v+=.25}const S=by('S');v+=S.filter(c=>V(c)>9).length*.85+Math.max(0,S.length-3)*.55;for(const s of'HCD')if(by(s).length<2&&S.length>2)v+=.4;return CallBreak.bid(g,i,Math.max(1,Math.min(8,Math.round(v-.15))))}
  const L=[...CallBreak.legal(g,i)].sort((a,b)=>V(a)+(a[1]==='S'?20:0)-V(b)-(b[1]==='S'?20:0)),t=CallBreak.full(g)?[]:g.trick,want=g.got[i]<g.bids[i];
  if(!t.length){const top=[...L].reverse().find(c=>c[0]==='A'&&c[1]!=='S')||[...L].reverse().find(c=>c[0]==='K'&&c[1]!=='S');return CallBreak.play(g,i,want&&top?top:want&&by('S').length>4?L.at(-1):L[0])}
  const W=L.filter(c=>high([...t,{s:i,c}],'S').s===i);return CallBreak.play(g,i,!W.length||!want&&L.some(c=>!W.includes(c))?L.find(c=>!W.includes(c))||L[0]:t.length===3||W[0][1]==='S'?W[0]:W.at(-1))}};

/* ---- Mendikot (Dehla Pakad): two teams, the tens count; the first player who cannot follow makes the rung ---- */
const Mendikot={side:i=>i%2,full:g=>g.trick.length===4,
 deal(p,rnd=Math.random){const s=start(p,4,rnd);return{...s,score:scored(s,2),phase:'play',hands:dealt(4,13,rnd).hands,rung:'',caller:-1,got:[0,0],tens:[[],[]],k:0,winner:-1,kot:'',turn:(s.dealer+1)%4,won:-1}},
 legal(g,i){const h=g.hands[i],t=Mendikot.full(g)?[]:g.trick;if(!t.length)return h;const f=h.filter(c=>c[1]===t[0].c[1]);return f.length?f:h},
 play(g,i,c){if(g.phase!=='play'||g.turn!==i||!Mendikot.legal(g,i).includes(c))return null;const t=Mendikot.full(g)?[]:g.trick,x={...g,v:g.v+1,no:noted(g,i,t[0]?.c[1]||'',c),hands:g.hands.map((h,j)=>j===i?without(h,[c]):h),trick:[...t,{s:i,c}],got:[...g.got],tens:g.tens.map(l=>[...l]),winner:-1,turn:(i+1)%4};
  if(t.length&&!g.rung&&c[1]!==t[0].c[1]){x.rung=c[1];x.caller=i}if(x.trick.length<4)return x;
  const w=high(x.trick,x.rung).s;x.winner=x.turn=w;x.k++;x.got[w%2]++;for(const y of x.trick)if(y.c[0]==='T')x.tens[w%2].push(y.c);if(x.k<13)return x;
  const[a,b]=x.tens.map(l=>l.length);x.won=a!==b?a>b?0:1:x.got[0]>x.got[1]?0:1;x.kot=x.got[x.won]===13?'all':x.tens[x.won].length===4?'kot':'';x.phase='over';x.score=[...x.score];x.score[x.won]++;x.next=g.dealer%2===x.won?(g.dealer+1)%4:g.dealer;return x},
 bot(g){const i=g.turn,r=g.rung,cost=c=>V(c)+(c[1]===r?20:0)+(c[0]==='T'?9:0),L=[...Mendikot.legal(g,i)].sort((a,b)=>cost(a)-cost(b)||(a<b?-1:1)),t=Mendikot.full(g)?[]:g.trick,low=L[0],ten=L.find(c=>c[0]==='T');
  if(!t.length){const A=L.find(c=>c[0]==='A'&&c[1]!==r);return Mendikot.play(g,i,A||low)}
  const b=high(t,r),mate=b.s%2===i%2,last=t.length===3,rich=t.some(y=>y.c[0]==='T'),rr=r||(L[0][1]!==t[0].c[1]?'any':''),W=L.filter(c=>high([...t,{s:i,c}],rr==='any'?c[1]:r).s===i);
  if(mate&&(last||V(b.c)>=11&&(b.c[1]===r||!r)))return Mendikot.play(g,i,ten||low);if(!W.length||mate&&!rich)return Mendikot.play(g,i,L.find(c=>c[0]!=='T')||low);
  return Mendikot.play(g,i,last?W.find(c=>c[0]==='T')||W[0]:rich||V(W.at(-1))>=11?W.at(-1):L.find(c=>c[0]!=='T')||low)}};

/* ---- Satte pe Satta (Sevens): build each suit up and down from its seven ---- */
const NO=c=>c[0]==='A'?1:V(c)+2,CARD=(n,s)=>(n===1?'A':R13[n-2])+s;
const Satta={side:i=>i,full:()=>false,
 deal(p,rnd=Math.random,n){const d=mix(pack(),rnd),s=start(p,n,rnd),hands=Array.from({length:n},()=>[]);d.forEach((c,k)=>hands[(s.dealer+1+k)%n].push(c));return{...s,score:scored(s,n),phase:'play',hands,rows:{S:null,H:null,C:null,D:null},first:true,last:null,turn:hands.findIndex(h=>h.includes('7H')),won:-1}},
 fits(g,c){if(g.first)return c==='7H';const r=g.rows[c[1]],k=NO(c);return r?k===r[0]-1||k===r[1]+1:k===7},legal:(g,i)=>g.hands[i].filter(c=>Satta.fits(g,c)),
 play(g,i,c){if(g.phase!=='play'||g.turn!==i||!g.hands[i].includes(c)||!Satta.fits(g,c))return null;const k=NO(c),r=g.rows[c[1]],x={...g,v:g.v+1,first:false,hands:g.hands.map((h,j)=>j===i?without(h,[c]):h),rows:{...g.rows,[c[1]]:r?[Math.min(r[0],k),Math.max(r[1],k)]:[7,7]},last:{s:i,c},turn:(i+1)%g.n};
  if(!x.hands[i].length){x.phase='over';x.won=i;x.score=[...x.score];x.score[i]++;x.next=(g.dealer+1)%g.n}return x},
 pass(g,i){return g.phase==='play'&&g.turn===i&&!Satta.legal(g,i).length?{...g,v:g.v+1,last:{s:i,c:''},turn:(i+1)%g.n}:null},
 bot(g){const i=g.turn,h=g.hands[i],L=Satta.legal(g,i);if(!L.length)return Satta.pass(g,i);/* play where more of my own cards wait further out; hold back what only helps the others */
  const worth=c=>{const k=NO(c),own=h.filter(d=>d[1]===c[1]&&d!==c&&(k===7||(k<7?NO(d)<k:NO(d)>k)));return own.reduce((a,d)=>a+Math.abs(NO(d)-7),0)*2+(k===1||k===13?6:0)-(own.length?0:4)+Math.abs(k-7)+dice(g,k)};return Satta.play(g,i,L.reduce((a,c)=>worth(c)>worth(a)?c:a))}};

/* ---- Seep: pick up cards from the floor, build houses of 9 to 13. Two teams of two, or two players ---- */
const pts=c=>c[1]==='S'?NO(c):c[0]==='A'?1:c==='TD'?6:0,sumPts=L=>L.reduce((a,c)=>a+pts(c),0);
/* the most loose cards that can be put in separate groups which each add up to v */
const groups=(L,v)=>{const A=L.filter(c=>NO(c)<=v).sort((a,b)=>NO(b)-NO(a)||pts(b)-pts(a)).slice(0,14),n=A.length,memo=new Map(),fit=[];for(let m=1;m<1<<n;m++){let s=0;for(let k=0;k<n&&s<=v;k++)if(m>>k&1)s+=NO(A[k]);if(s===v)fit.push(m)}
 const val=m=>{let a=0;for(let k=0;k<n;k++)if(m>>k&1)a+=10+pts(A[k]);return a},go=used=>{if(memo.has(used))return memo.get(used);let best=[0,0];for(const f of fit)if(!(f&used)){const r=go(used|f),t=val(f)+r[0];if(t>best[0])best=[t,f|r[1]]}memo.set(used,best);return best};const m=go(0)[1];return A.filter((_,k)=>m>>k&1)};
/* one group that adds up to v, with the most points and cards */
const oneGroup=(L,v)=>{const A=L.filter(c=>NO(c)<=v).slice(0,14);let best=null,top=-1;for(let m=1;m<1<<A.length;m++){let s=0,w=0;for(let k=0;k<A.length&&s<=v;k++)if(m>>k&1){s+=NO(A[k]);w+=1+pts(A[k])}if(s===v&&w>top){top=w;best=A.filter((_,k)=>m>>k&1)}}return best};
const Seep={side:(i,g)=>i%2,full:()=>false,
 deal(p,rnd=Math.random,n){const s=start(p,n,rnd),first=(s.dealer+1)%n;let d;do d=mix(pack(),rnd);while(!d.slice(0,4).some(c=>NO(c)>8));
  /* the first player chooses a house from his first four cards; the floor and the other cards are there but not shown until then */
  const hands=Array.from({length:n},()=>[]);hands[first]=d.splice(0,4);const floor=d.splice(0,4);while(hands.some(h=>h.length<12))for(let k=0;k<n;k++){const j=(first+k)%n;if(hands[j].length<12)hands[j].push(d.shift())}
  return{...s,score:scored(s,2),phase:'play',stage:'bid',hands,stock:d,floor,houses:[],want:0,opened:false,won2:[[],[]],seeps:[0,0],total:p.more?p.total:[0,0],plus:null,more:false,baazi:'',taker:-1,last:null,turn:first,first,won:-1}},
 bid(g,i,v){if(g.phase!=='play'||g.stage!=='bid'||g.turn!==i||!(v>=9&&v<=13)||!g.hands[i].slice(0,4).some(c=>NO(c)===v))return null;return{...g,v:g.v+1,stage:'play',want:v}},
 mates:(g,i,o)=>o.some(j=>j%2===i%2),
 /* everything player i may do with card c: pick (up), house (new), raise, add, down */
 ways(g,i,c){if(g.phase!=='play'||g.stage!=='play'||!g.hands[i].includes(c))return[];const v=NO(c),h=without(g.hands[i],[c]),holds=t=>h.some(d=>NO(d)===t),mine=g.houses.find(o=>o.v===v&&o.by.includes(i)),opening=!g.opened,W=[];
  const house=g.houses.find(o=>o.v===v),loose=groups(g.floor,v);if((house||loose.length)&&!(opening&&v!==g.want))W.push({k:'pick',v,n:loose.length+(house?house.cards.length:0)});
  /* the last card that can pick up my own house must be kept for it */
  if(!(mine&&!holds(v))){for(let t=9;t<=13;t++){if(opening&&t!==g.want||!holds(t))continue;const old=g.houses.find(o=>o.v===t),part=t===v?(old||loose.length?[]:null):v<t?oneGroup(g.floor,t-v):null;if(part)W.push({k:old?'add':'house',v:t,part});
    for(const o of g.houses)if(!o.pakka&&o.v<t&&!(o.by.includes(i))&&o.v+v===t)W.push({k:'raise',v:t,from:o.v})}
   if(!W.some(w=>w.k==='pick')&&!(opening&&v!==g.want))W.push({k:'down',v})}
  return W},
 legal:(g,i)=>g.stage==='bid'?[]:g.hands[i].filter(c=>Seep.ways(g,i,c).length),
 play(g,i,c,k,t,from){if(g.turn!==i)return null;const w=Seep.ways(g,i,c).find(w=>w.k===k&&w.v===t&&(from==null||w.from===from));if(!w)return null;const x={...g,v:g.v+1,opened:true,hands:g.hands.map((h,j)=>j===i?without(h,[c]):h),floor:[...g.floor],houses:g.houses.map(o=>({...o,cards:[...o.cards],by:[...o.by]})),won2:g.won2.map(l=>[...l]),seeps:[...g.seeps],turn:(i+1)%g.n},S=i%2;
  if(k==='pick'){const L=groups(x.floor,t),o=x.houses.find(o=>o.v===t);x.floor=without(x.floor,L);x.houses=x.houses.filter(q=>q!==o);const got=[c,...L,...(o?.cards||[])];x.won2[S].push(...got);x.taker=S;const clear=!x.floor.length&&!x.houses.length,end=x.hands.every(h=>!h.length)&&!x.stock.length,sp=clear&&!end?g.opened?50:25:0;x.seeps[S]+=sp;x.last={s:i,k,c,v:t,n:got.length-1,seep:sp}}
  else if(k==='down'){x.floor.push(c);x.last={s:i,k,c,v:t}}
  else{const base=k==='raise'?x.houses.find(o=>o.v===from):null;let cards=[c,...(w.part||[]),...(base?.cards||[])];x.floor=without(x.floor,w.part||[]);if(base)x.houses=x.houses.filter(o=>o!==base);const same=x.houses.find(o=>o.v===t),more=groups(x.floor,t);x.floor=without(x.floor,more);
   if(same){same.cards.push(...cards,...more);same.pakka=true;if(!same.by.includes(i))same.by.push(i)}else x.houses.push({v:t,cards:[...cards,...more],by:[i],pakka:more.length>0||t===NO(c)});x.last={s:i,k,c,v:t,from}}
  if(x.hands.every(h=>!h.length)){if(x.stock.length){const s=[...x.stock];for(let q=0;q<s.length;q++)x.hands[(g.first+q)%g.n]=[...x.hands[(g.first+q)%g.n],s[q]];x.stock=[]}
   else{const left=[...x.floor,...x.houses.flatMap(o=>o.cards)];if(x.taker>=0&&left.length)x.won2[x.taker].push(...left);x.floor=[];x.houses=[];Seep.close(x)}}return x},
 close(x){const base=x.won2.map(sumPts);x.plus=base.map((b,s)=>b+x.seeps[s]);x.total=x.total.map((t,s)=>t+x.plus[s]);const low=base.findIndex(b=>b<9),lead=x.total[0]-x.total[1];x.phase='over';x.next=(x.dealer+1)%x.n;
  /* the game: 100 points ahead, or the others could not even take nine points in a round */
  x.won=low>=0?1-low:Math.abs(lead)>=100?lead>0?0:1:-1;x.baazi=low>=0?'nine':x.won>=0?'lead':'';x.more=x.won<0;if(x.won>=0){x.score=[...x.score];x.score[x.won]++}},
 bot(g){const i=g.turn,h=g.hands[i],S=i%2;if(g.stage==='bid'){const L=h.slice(0,4).filter(c=>NO(c)>8);return Seep.bid(g,i,NO(L.reduce((a,c)=>pts(c)>pts(a)||pts(c)===pts(a)&&NO(c)>NO(a)?c:a)))}
  let best=null,top=-1e9;h.forEach((c,q)=>{for(const w of Seep.ways(g,i,c)){const x=Seep.play(g,i,c,w.k,w.v,w.from);if(!x)continue;let v=dice(g,q)*.8;const got=sumPts(x.won2[S])-sumPts(g.won2[S]);v+=got*2.2+(x.won2[S].length-g.won2[S].length)*.7+(x.seeps[S]-g.seeps[S])*1.5;
    if(w.k==='down')v-=pts(c)*1.6+NO(c)*.1;if(w.k==='house'||w.k==='add'||w.k==='raise')v+=2+(x.houses.find(o=>o.v===w.v)?.pakka?3:0)+sumPts(x.houses.find(o=>o.v===w.v)?.cards||[])*.5-pts(c)*.4;
    /* leaving a floor that one card can clear is dangerous */
    if(x.phase==='play'&&x.floor.length+x.houses.length){for(let t=1;t<=13;t++)if(x.houses.every(o=>o.v===t)&&groups(x.floor,t).length===x.floor.length){const seenT=[...x.won2.flat(),...x.hands[i]].filter(d=>NO(d)===t).length;v-=(4-Math.min(4,seenT))*6;break}}
    if(v>top){top=v;best=[c,w]}}});return Seep.play(g,i,best[0],best[1].k,best[1].v,best[1].from)}};

/* ---- Rummy: make groups of three or more; at least one of them a run. Draw one, throw one ---- */
const face10=c=>c[0]==='A'?1:Math.min(10,NO(c)),bestMelds=(()=>{const memo=new Map();return hand=>{const key=[...hand].sort().join();if(memo.has(key))return memo.get(key);const A=[...hand].sort((a,b)=>a[1]===b[1]?NO(a)-NO(b):a[1]<b[1]?-1:1),at=new Map(A.map((c,k)=>[c,k])),M=[];
  for(const r of R13){const L=A.filter(c=>c[0]===r);if(L.length===4)M.push({c:L,run:false});if(L.length>=3)for(let k=0;k<L.length;k++){const l=L.length===3?L:L.filter((_,j)=>j!==k);M.push({c:l,run:false});if(L.length===3)break}}
  for(const s of SUITS)for(let a=1;a<=12;a++)for(const len of[3,4,5]){const l=[];for(let k=a;k<a+len;k++){const c=k<=14?CARD(k===14?1:k,s):'';if(!at.has(c))break;l.push(c)}if(l.length===len)M.push({c:l,run:true})}
  for(const m of M)m.bits=m.c.reduce((a,c)=>a|1<<at.get(c),0);let best={left:1e9,groups:[]};const all=A.reduce((a,c)=>a+face10(c),0);
  const go=(k,used,gs,save,run)=>{const left=all-save+(run||!gs.length?0:.5);if(left<best.left)best={left,groups:gs,run};for(let j=k;j<M.length;j++)if(!(M[j].bits&used))go(j+1,used|M[j].bits,[...gs,M[j]],save+M[j].c.reduce((a,c)=>a+face10(c),0),run||M[j].run)};go(0,0,[],0,false);
  const inn=best.groups.flatMap(m=>m.c),out={groups:best.groups.map(m=>m.c),rest:A.filter(c=>!inn.includes(c)),left:Math.floor(best.left),run:!!best.run};out.done=!out.rest.length&&out.run;if(memo.size>4000)memo.clear();memo.set(key,out);return out}})();
const Rummy={side:i=>i,full:()=>false,each:n=>n<4?10:7,
 deal(p,rnd=Math.random,n){const s=start(p,n,rnd),{hands,rest}=dealt(n,Rummy.each(n),rnd),top=rest.pop();return{...s,score:scored(s,n),phase:'play',hands,stock:rest,heap:[top],stage:'draw',took:'',last:null,k:0,show:null,turn:(s.dealer+1)%n,won:-1}},
 draw(g,i,from){if(g.phase!=='play'||g.turn!==i||g.stage!=='draw')return null;const x={...g,v:g.v+1,hands:g.hands.map(h=>[...h]),stock:[...g.stock],heap:[...g.heap],stage:'throw',took:''};
  if(from==='heap'){if(!x.heap.length)return null;const c=x.heap.pop();x.hands[i].push(c);x.took=c;x.last={s:i,k:'heap',c};return x}
  if(!x.stock.length){const t=x.heap.pop();x.stock=mix(x.heap,Math.random);x.heap=[t]}x.hands[i].push(x.stock.pop());x.last={s:i,k:'deck'};return x},
 /* the card just taken from the open cards may not be thrown back at once */
 legal:(g,i)=>g.stage==='throw'?g.hands[i].filter(c=>c!==g.took):[],wins:(g,i)=>Rummy.legal(g,i).filter(c=>bestMelds(without(g.hands[i],[c])).done),
 play(g,i,c){if(g.phase!=='play'||g.turn!==i||!Rummy.legal(g,i).includes(c))return null;const x={...g,v:g.v+1,k:g.k+1,hands:g.hands.map((h,j)=>j===i?without(h,[c]):h),heap:[...g.heap,c],stage:'draw',took:'',last:{s:i,k:'throw',c},turn:(i+1)%g.n},end=w=>{x.phase='over';x.won=w;x.show=bestMelds(x.hands[w]).groups;x.score=[...x.score];x.score[w]++;x.next=w;return x};
  if(bestMelds(x.hands[i]).done)return end(i);if(x.k>=60*g.n)return end(x.hands.reduce((a,h,j)=>bestMelds(h).left<bestMelds(x.hands[a]).left?j:a,0));return x},
 near(h){const m=bestMelds(h),R=m.rest;let p=0;for(let a=0;a<R.length;a++)for(let b=a+1;b<R.length;b++){if(R[a][0]===R[b][0])p+=2.2;else if(R[a][1]===R[b][1]&&Math.abs(NO(R[a])-NO(R[b]))<3)p+=2}return m.left-(m.run?6:0)-p*1.4},
 bot(g){const i=g.turn,h=g.hands[i];if(g.stage==='draw'){const c=g.heap.at(-1),now=Rummy.near(h),then=Math.min(...h.map(d=>Rummy.near([...without(h,[d]),c]))),in_=bestMelds([...h,c]).groups.some(m=>m.includes(c));return Rummy.draw(g,i,in_&&then<now-4?'heap':'deck')}
  const w=Rummy.wins(g,i);if(w.length)return Rummy.play(g,i,w[0]);const L=Rummy.legal(g,i);let best=L[0],top=1e9;L.forEach((c,k)=>{const v=Rummy.near(without(h,[c]))+dice(g,k)*(.5+g.k/(6*g.n));if(v<top){top=v;best=c}});return Rummy.play(g,i,best)}};

/* ---- Badshah Wazeer Chor Sipahi: four slips; the Wazeer must find the Chor ---- */
const ROLE={B:['Badshah','👑',1000],W:['Wazeer','📜',800],S:['Sipahi','💂',500],C:['Chor','🥷',0]};
const Wazeer={side:i=>i,ROUNDS:10,full:()=>false,
 deal(p,rnd=Math.random){const s=start(p,4,rnd),on=p.more,r=mix([...'BWSC'],rnd);return{...s,score:scored(s,4),phase:'play',hands:r.map(x=>[x]),stage:'call',total:on?p.total:[0,0,0,0],plus:null,hand:on?p.hand+1:1,more:false,guess:-1,right:false,turn:r.indexOf('B'),won:-1}},
 who:(g,r)=>g.hands.findIndex(h=>h[0]===r),legal:()=>[],
 call(g,i){return g.phase==='play'&&g.stage==='call'&&g.turn===i?{...g,v:g.v+1,stage:'guess',turn:Wazeer.who(g,'W')}:null},
 guess(g,i,j){if(g.phase!=='play'||g.stage!=='guess'||g.turn!==i||!'SC'.includes(g.hands[j]?.[0]||'-'))return null;const right=g.hands[j][0]==='C',x={...g,v:g.v+1,phase:'over',guess:j,right,next:(g.dealer+1)%4};x.plus=g.hands.map(([r])=>r==='W'?right?800:0:r==='C'?right?0:800:ROLE[r][2]);x.total=g.total.map((t,k)=>t+x.plus[k]);
  const m=Math.max(...x.total),L=[0,1,2,3].filter(k=>x.total[k]===m);x.more=g.hand<Wazeer.ROUNDS||L.length>1;if(!x.more){x.won=L[0];x.score=[...g.score];x.score[x.won]++}return x},
 bot(g){const i=g.turn;if(g.stage==='call')return Wazeer.call(g,i);const L=[0,1,2,3].filter(j=>'SC'.includes(g.hands[j][0]));return Wazeer.guess(g,i,L[dice(g,1)<.5?0:1])}};
/* ---- Dakaiti (Stealing Bundles): everyone alone; pick up cards of the same kind from the table, or steal them from the top of another player's pile ---- */
const PCV=c=>c[0]==='A'?20:'TJQK'.includes(c[0])?10:5,PC=L=>L.reduce((a,c)=>a+PCV(c),0);
/* the cards of one kind that lie on top of a pile */
const topRun=L=>{let k=L.length;while(k&&L[k-1][0]===L.at(-1)[0])k--;return L.slice(k)};
const Patta={side:i=>i,full:()=>false,
 deal(p,rnd=Math.random,n){const s=start(p,n,rnd),{hands,rest}=dealt(n,4,rnd),turn=(s.dealer+1)%n;const floor=rest.splice(0,4),c=rest.pop();hands[turn].push(c);return{...s,score:scored(s,n),phase:'play',hands,floor,stock:rest,piles:Array.from({length:n},()=>[]),drew:c,last:null,plus:null,turn,won:-1}},
 /* what card c would pick up: from the table, and from whom */
 gets:(g,c)=>({floor:g.floor.filter(d=>d[0]===c[0]),from:g.piles.map((L,j)=>L.length&&L.at(-1)[0]===c[0]?j:-1).filter(j=>j>=0)}),
 fits(g,c){const w=Patta.gets(g,c);return w.floor.length+w.from.length>0},
 legal(g,i){const h=g.hands[i],f=h.filter(c=>Patta.fits(g,c));return f.length?f:h},
 play(g,i,c){if(g.phase!=='play'||g.turn!==i||!Patta.legal(g,i).includes(c))return null;const w=Patta.gets(g,c),x={...g,v:g.v+1,hands:g.hands.map((h,j)=>j===i?without(h,[c]):[...h]),floor:[...g.floor],piles:g.piles.map(l=>[...l]),stock:[...g.stock],drew:'',turn:(i+1)%g.n};
  if(w.floor.length||w.from.length){const got=[],from=w.from.filter(j=>j!==i);for(const j of from){const r=topRun(x.piles[j]);x.piles[j].splice(-r.length);got.push(...r)}const stolen=got.length;x.floor=without(x.floor,w.floor);x.piles[i].push(...got,...w.floor,c);x.last={s:i,k:'take',c,n:got.length+w.floor.length,stolen,from}}
  else{x.floor.push(c);x.last={s:i,k:'down',c}}
  /* whoever picks something up takes a new card from the deck and goes on; the turn ends with a card put on the table. Without a deck, players with no cards left are passed over */
  if(x.last.k==='take')x.turn=i;for(let k=0;k<g.n&&!x.stock.length&&!x.hands[x.turn].length;k++)x.turn=(x.turn+1)%g.n;
  if(x.stock.length){x.drew=x.stock.pop();x.hands[x.turn].push(x.drew)}else if(x.hands.every(h=>!h.length)){x.phase='over';x.plus=x.piles.map(PC);const m=Math.max(...x.plus),L=x.plus.map((p,j)=>p===m?j:-1).filter(j=>j>=0);x.won=L.length===1?L[0]:-1;if(x.won>=0){x.score=[...x.score];x.score[x.won]++}x.next=(g.dealer+1)%g.n}return x},
 bot(g){const i=g.turn,h=g.hands[i],L=Patta.legal(g,i),seen=[...g.floor,...g.piles.flat(),...h],out=c=>4-seen.filter(d=>d[0]===c[0]).length,can=Patta.fits(g,L[0]);let best=L[0],top=-1e9;L.forEach((c,q)=>{let v=dice(g,q)*2;
   if(can){const x=Patta.play(g,i,c),run=topRun(x.piles[i]);v+=PC(x.piles[i])-PC(g.piles[i])+(x.last.stolen?PC(topRun(g.piles[x.last.from[0]]))*.5:0)+out(c)*PC(run)*(L.some(d=>d[0]!==c[0])?.13:-.13)/* what can be stolen back goes under the next one */}
   else v-=out(c)*(PCV(c)*.5+2)+PCV(c)*.35-(h.filter(d=>d[0]===c[0]).length>1?4:0);if(v>top){top=v;best=c}});return Patta.play(g,i,best)}};
/* ---- Sona Chandi Heera Moti: sixteen folded slips, four of each kind; the players pick one in turn until everyone has four ---- */
const GEM={H:['Heera',100],S:['Sona',75],M:['Moti',50],C:['Chandi',25]},gemSum=L=>L.reduce((a,c)=>a+GEM[c][1],0);
const Heera={side:i=>i,ROUNDS:5,full:()=>false,
 deal(p,rnd=Math.random){const s=start(p,4,rnd),on=p.more;return{...s,score:scored(s,4),phase:'play',hands:[[],[],[],[]],slips:mix([...'HSMCHSMCHSMCHSMC'],rnd),gone:[],total:on?p.total:[0,0,0,0],plus:null,hand:on?p.hand+1:1,more:false,last:null,turn:(s.dealer+1)%4,won:-1}},
 legal:()=>[],
 pick(g,i,k){if(g.phase!=='play'||g.turn!==i||!(k>=0&&k<16)||k%1||g.gone.includes(k))return null;const c=g.slips[k],x={...g,v:g.v+1,gone:[...g.gone,k],hands:g.hands.map((h,j)=>j===i?[...h,c]:h),last:{s:i,c,k},turn:(i+1)%4};if(x.gone.length<16)return x;
  x.phase='over';x.next=(g.dealer+1)%4;x.plus=x.hands.map(gemSum);x.total=g.total.map((t,j)=>t+x.plus[j]);const m=Math.max(...x.total),L=[0,1,2,3].filter(j=>x.total[j]===m);x.more=g.hand<Heera.ROUNDS||L.length>1;if(!x.more){x.won=L[0];x.score=[...g.score];x.score[x.won]++}return x},
 bot(g){const L=g.slips.map((_,k)=>k).filter(k=>!g.gone.includes(k));return Heera.pick(g,g.turn,L[Math.floor(dice(g,1)*L.length)])}};
const CARD_E={j:Heera,p:Patta,a:CallBreak,m:Mendikot,q:Satta,e:Seep,u:Rummy,w:Wazeer};
