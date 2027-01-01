/* Board games: Ludo, Tic Tac Toe and Chess. Same shape as the card games: pure rules first, then how each one looks. */
const fresh2=(p,n,rnd)=>{const s=start(p,n,rnd);return{...s,score:s.score.length===n?[...s.score]:Array(n).fill(0),phase:'play',won:-1,why:''}};
const finish=(x,w,why)=>{x.phase='over';x.won=w;x.why=why;x.next=(x.dealer+1)%x.n;if(w>=0){x.score=[...x.score];x.score[w]++}return x};

/* ---- Tic Tac Toe ---- */
const LINES3=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
const Tic={side:i=>i,full:()=>false,
 deal(p,rnd=Math.random){const s=fresh2(p,2,rnd);return{...s,board:Array(9).fill(-1),turn:s.dealer,cross:s.dealer,line:null,last:-1}},
 put(g,i,c){if(g.phase!=='play'||g.turn!==i||!(c>=0&&c<9)||g.board[c]!==-1)return null;const x={...g,v:g.v+1,board:g.board.map((b,k)=>k===c?i:b),turn:1-i,last:c};
  x.line=LINES3.find(l=>l.every(k=>x.board[k]===i))||null;return x.line?finish(x,i,''):x.board.includes(-1)?x:finish(x,-1,'draw')},
 bot(g){const i=g.turn,free=g.board.map((b,k)=>b===-1?k:-1).filter(k=>k>=0),win=s=>free.find(c=>LINES3.some(l=>l.includes(c)&&l.every(k=>k===c||g.board[k]===s)));
  const any=free[Math.floor(dice(g,2)*free.length)],w=win(i),b=win(1-i);if(w!=null)return Tic.put(g,i,w);if(dice(g,1)<.22)return Tic.put(g,i,any); /* now and then it slips, so it can be beaten */
  if(b!=null)return Tic.put(g,i,b);const corners=[0,2,6,8].filter(k=>free.includes(k));return Tic.put(g,i,free.includes(4)?4:corners.length?corners[Math.floor(dice(g,3)*corners.length)]:any)}};

/* ---- Ludo ---- */
const QUAD={2:[0,2],3:[0,1,2],4:[0,1,2,3]},HOME=56,SAFE=new Set([0,8,13,21,26,34,39,47]);
/* two: two dice at once. team: four players in pairs, corner to corner (seats 0+2 against 1+3). dice: numbers still to be used. bank: sixes already rolled that wait: two sixes are rolled on before anything moves, then all the numbers are used.
   kin: pieces killed together share a number and come out together on one six. open: a player who is finished has rolled his six and may move his partner's pieces */
const Ludo={side:(i,g)=>g?.team?i%2:i,full:()=>false,
 ring:(g,i,p)=>(p+13*QUAD[g.n][i])%52, /* squares 0 to 50 are shared, 51 to 55 are the player's own lane, 56 is home */
 out:p=>p>=0&&p<=50, /* on the shared path */
 /* nobody enters his lane before he has killed: until then his pieces wait at the end of the circle (square 50) */
 killer:(g,o)=>!g.killer||g.killer[o],
 step:(g,o,p,d)=>p<0?0:p+d,
 goes:(g,o,p,d)=>p<0?d===6:p+d<=(p>50||Ludo.killer(g,o)?HOME:50)&&p<HOME,
 /* nobody at the table can ever move again: nobody has killed and every piece waits at its end */
 dead:g=>g.pos.every((r,i)=>r.every(p=>p===HOME||![1,2,3,4,5,6].some(d=>Ludo.goes(g,i,p,d)))),
 deal(p,rnd=Math.random,n){const s=fresh2(p,n,rnd),o=p.opts||{};return{...s,opts:{two:!!o.two,team:!!o.team},two:!!o.two,team:n===4&&!!o.team,pos:Array.from({length:n},()=>[-1,-1,-1,-1]),kin:Array.from({length:n},()=>[0,0,0,0]),killer:Array(n).fill(false),kills:Array(n).fill(0),big:[],open:Array(n).fill(false),turn:s.dealer,dice:[],bank:[],again:false,sixes:0,shown:null,moved:null,hit:null,missed:null,chances:[],killed:[]}},
 done:(g,i)=>g.pos[i].every(p=>p===HOME),
 /* whose pieces this player moves now: his own, his partner's, or nobody's (-1) while he waits for his six */
 whose:(g,i)=>!Ludo.done(g,i)?i:g.team&&g.open[i]&&!Ludo.done(g,(i+2)%4)?(i+2)%4:-1,
 can(g,i,t,d){const o=Ludo.whose(g,i);if(o<0||!(d>0))return false;return Ludo.goes(g,o,g.pos[o][t],d)},
 options:(g,i,d)=>[0,1,2,3].filter(t=>d?Ludo.can(g,i,t,d):g.dice.some(e=>Ludo.can(g,i,t,e))),
 /* opponents' pieces that would be killed if a piece of o landed there */
 prey(g,o,to){if(!Ludo.out(to)||SAFE.has(Ludo.ring(g,o,to)))return[];const r=Ludo.ring(g,o,to),L=[];for(let j=0;j<g.n;j++)if(Ludo.side(j,g)!==Ludo.side(o,g))for(let q=0;q<4;q++)if(Ludo.out(g.pos[j][q])&&Ludo.ring(g,j,g.pos[j][q])===r)L.push({s:j,t:q,from:g.pos[j][q]});return L},
 /* a chance to kill must be taken: chances of this roll are written down, and when that number is gone without a kill, the piece that could have killed goes back */
 spot(x,i){const o=Ludo.whose(x,i);if(o<0)return;const add=(t,ds,to)=>{if(Ludo.prey(x,o,to).length&&!x.chances.some(c=>c.t===t&&c.to===to&&String(Ludo.need(c))===String(ds)))x.chances.push({t,ds,to})};
  for(const d of new Set(x.dice))for(const t of Ludo.options(x,i,d))add(t,[d],Ludo.step(x,o,x.pos[o][t],d));
  /* one piece that kills with two or more of the numbers together */
  for(const ds of Ludo.sums(x.dice))for(let t=0;t<4;t++){const p=x.pos[o][t],to=p+ds.reduce((a,d)=>a+d,0);if(p>=0&&to<=50)add(t,ds,to)}},
 need:c=>c.ds||[c.d],
 /* every choice of two or more of the numbers, each once */
 sums(D){const S=[...D].sort(),M=new Map();for(let b=1;b<1<<Math.min(S.length,10);b++){const L=S.filter((_,k)=>b>>k&1);if(L.length>1)M.set(String(L),L)}return[...M.values()]},
 /* are these numbers all still to be used? */
 fits(ds,D){const r=[...D];return ds.every(d=>{const k=r.indexOf(d);if(k<0)return false;r.splice(k,1);return true})},
 forfeit(x,o,way){const gone=x.chances.filter(c=>!Ludo.fits(Ludo.need(c),x.dice));x.chances=x.chances.filter(c=>!gone.includes(c));
  /* the piece is on its way to a kill with the next number: judge when that number is used */if(way){x.held=[...(x.held||[]),...gone];return}
  const L=[...(x.held||[]),...gone].filter(c=>!x.killed.includes(c.t)&&x.pos[o][c.t]>=0&&Ludo.prey(x,o,c.to).length);x.held=[];if(!L.length)return;
  const t=L.reduce((a,c)=>x.pos[o][c.t]>x.pos[o][a.t]?c:a).t;x.missed={s:o,t,from:x.pos[o][t]};x.pos[o][t]=-1;x.kin[o][t]=0;x.chances=x.chances.filter(c=>c.t!==t)},
 /* the turn stays, or moves on when no number can be used any more */
 settle(x,i){if(x.dice.some(d=>Ludo.options(x,i,d).length))return x;x.dice=[];if(!x.again){x.turn=(i+1)%x.n;x.sixes=0}x.again=false;return x},
 /* how many dice this player rolls now: only one when every piece he still has to bring home is already in its lane */
 count(g,i){if(!g.two)return 1;const o=Ludo.whose(g,i);if(o<0)return 2;const L=g.pos[o].filter(p=>p!==HOME);return L.length&&L.every(p=>p>50)?1:2},
 /* two dice and only one piece that can move, with its lane open: all the numbers together must fit in the steps left to home, or it stays where it is. Gives the steps left when they do not fit, otherwise 0 */
 tooMany(x,i){const o=Ludo.whose(x,i);if(o<0||x.dice.length<2||!Ludo.killer(x,o))return 0;const L=x.pos[o].filter(p=>p>=0&&p<HOME),left=HOME-L[0];return L.length===1&&!(x.dice.includes(6)&&x.pos[o].some(p=>p<0))&&x.dice.reduce((a,d)=>a+d,0)>left?left:0},
 roll(g,i,ds){if(g.phase!=='play'||g.turn!==i||g.dice.length||!Array.isArray(ds)||ds.length!==Ludo.count(g,i)||ds.some(d=>!(d>=1&&d<=6)))return null;
  /* another roll: a six with one dice, both sixes with two */
  const six=ds.includes(6),old=g.bank||[],x={...g,v:g.v+1,dice:[...old,...ds],bank:[],again:ds.every(d=>d===6),sixes:six&&ds.length===1?g.sixes+1:0,shown:{s:i,d:[...old,...ds],n:ds.length,out:''},moved:null,hit:null,missed:null,chances:[],held:[],killed:[],pos:g.pos.map(r=>[...r]),kin:g.kin.map(r=>[...r])};
  if(x.sixes===3){x.shown.out='three';x.dice=[];x.again=false;x.sixes=0;x.turn=(i+1)%g.n;return x}
  if(six&&g.team&&Ludo.done(g,i)&&!g.open[i]){x.open=g.open.map((o,j)=>o||j===i);x.shown.out='open';/* this roll only makes him the helping hand; his numbers count from the next one */x.dice=[];return Ludo.settle(x,i)}
  if(ds.length===2&&x.again){x.bank=x.dice;x.dice=[];x.again=false;x.shown.out='more';return x}
  const left=Ludo.tooMany(x,i);if(left)x.dice=[];
  Ludo.settle(x,i);if(left){x.shown.out='over';x.shown.left=left}else if(!x.dice.length)x.shown.out='none';else Ludo.spot(x,i);return x},
 move(g,i,t,d){if(g.phase!=='play'||g.turn!==i||!g.dice.includes(d)||!Ludo.can(g,i,t,d))return null;
  const o=Ludo.whose(g,i),from=g.pos[o][t],to=Ludo.step(g,o,from,d),x={...g,v:g.v+1,pos:g.pos.map(r=>[...r]),kin:g.kin.map(r=>[...r]),dice:[...g.dice],hit:null,missed:null,chances:[...(g.chances||[])],held:[...(g.held||[])],killed:[...(g.killed||[])]},k=x.kin[o][t],all=from<0&&k?[0,1,2,3].filter(j=>x.pos[o][j]<0&&x.kin[o][j]===k):[t];
  x.moved={s:o,by:i,t,from,to,all};for(const j of all){x.pos[o][j]=to;x.kin[o][j]=0}x.dice.splice(x.dice.indexOf(d),1);
  if(Ludo.out(to)&&!SAFE.has(Ludo.ring(g,o,to))){const r=Ludo.ring(g,o,to),hit=[];for(let j=0;j<g.n;j++)if(Ludo.side(j,g)!==Ludo.side(o,g)){const there=[0,1,2,3].filter(q=>Ludo.out(x.pos[j][q])&&Ludo.ring(g,j,x.pos[j][q])===r);for(const q of there){x.pos[j][q]=-1;x.kin[j][q]=there.length>1?x.v:0;hit.push({s:j,t:q,from:g.pos[j][q]})}}
   if(hit.length){x.hit=hit;x.again=true;x.killed.push(t);if(g.killer){x.killer=[...g.killer];x.killer[o]=true;x.kills=[...(g.kills||g.killer.map(k=>+k))];x.kills[o]+=hit.length;/* all four back in the yard: the tag is lost */for(const v of new Set(hit.map(k=>k.s)))if(x.pos[v].every(p=>p<0))x.killer[v]=false}/* these numbers were used for a kill: nothing else is asked of them */x.held=[];x.chances=x.chances.filter(c=>Ludo.fits(Ludo.need(c),x.dice))}}
  const way=!x.hit&&from>=0&&x.chances.some(c=>{const r=[...Ludo.need(c)],k=r.indexOf(d);if(c.t!==t||r.length<2||k<0)return false;r.splice(k,1);return to+r.reduce((a,e)=>a+e,0)===c.to&&Ludo.fits(r,x.dice)});
  /* killing comes before finishing: whoever brings his last piece home and leaves a kill behind has that piece sent back, and has not finished */
  if(Ludo.done(x,o)&&(x.chances.length||x.held.length)){const rest=x.dice;x.dice=[];Ludo.forfeit(x,o);x.dice=rest;x.chances=[]}
  if(Ludo.done(x,o)&&(!g.team||Ludo.done(x,(o+2)%4))){finish(x,o,'');/* a big loss: the winners are home and this side never killed anyone */
   if(x.kills)x.big=[...Array(g.n).keys()].filter(j=>Ludo.side(j,g)!==Ludo.side(o,g)&&!x.kills.some((k,s)=>k&&Ludo.side(s,g)===Ludo.side(j,g)));if(g.team){x.score[(o+2)%4]++;x.won=o%2}x.dice=[];return x}
  if(!x.missed)Ludo.forfeit(x,o,way);Ludo.settle(x,i);if(x.dice.length)Ludo.spot(x,i);else if(!x.missed)Ludo.forfeit(x,o);if(Ludo.dead(x)){x.dice=[];return finish(x,-1,'stuck')}return x},
 bot(g){const i=g.turn;if(!g.dice.length)return Ludo.roll(g,i,(Ludo.count(g,i)===2?[5,6]:[5]).map(k=>1+Math.floor(dice(g,k)*6)));
  const o=Ludo.whose(g,i),risk=p=>{if(!Ludo.out(p)||SAFE.has(Ludo.ring(g,o,p)))return 0;const r=Ludo.ring(g,o,p);let n=0;for(let j=0;j<g.n;j++)if(Ludo.side(j,g)!==Ludo.side(o,g))for(const q of g.pos[j])if(Ludo.out(q)){const d=(r-Ludo.ring(g,j,q)+52)%52;if(d>0&&d<=6)n++}return n};
  const worth=([t,d])=>{const x=Ludo.move(g,i,t,d),a=g.pos[o][t],b=x.pos[o][t];const lap=!Ludo.killer(g,o);return(x.missed?-60-x.missed.from:0)+(x.hit&&lap?80:0)+(x.hit?x.hit.reduce((s,h)=>s+60+h.from,0):0)+(b===HOME?55:0)+(a<0?45*x.moved.all.length:0)+(b>50&&a<=50?25:0)+(risk(a)-risk(b))*(12+a/3)+(Ludo.out(b)&&SAFE.has(Ludo.ring(g,o,b))?10:0)+(lap?-b/8:b/6)};
  const L=g.dice.flatMap(d=>Ludo.options(g,i,d).map(t=>[t,d])),best=L.reduce((a,c)=>worth(c)>worth(a)?c:a);return Ludo.move(g,i,...best)}};

/* ---- Chess (the moves themselves come from chess.js) ---- */
const PV={p:100,n:320,b:330,r:500,q:900,k:0},middle=s=>{const c=s.charCodeAt(0)-97,r=+s[1]-1;return 3.5-Math.max(Math.abs(c-3.5),Math.abs(r-3.5))};
const Knight={side:i=>i,full:()=>false,colour:(g,i)=>i===g.white?'w':'b',
 deal(p,rnd=Math.random){const s=fresh2(p,2,rnd),white=s.dealer;return{...s,fen:'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',white,turn:white,last:null,seen:{},offer:-1,check:false,took:['',''],opts:{timer:!!p.opts?.timer},left:p.opts?.timer?[Knight.HALF,Knight.HALF]:null,since:Date.now()}},
 /* a ten minute game: five minutes for each player. used() is how long the player to move has been thinking; the table page measures it */
 HALF:300000,used:g=>Math.max(0,Date.now()-(g.since||Date.now())),
 /* time is up: the other player wins, or it is a draw if a bare king is all that is left on that side */
 timeout(g){if(g.phase!=='play'||!g.left)return null;const l=g.turn,x={...g,v:g.v+1,left:[...g.left],offer:-1},w=1-l,men=g.fen.split(' ')[0].replace(/[^a-zA-Z]/g,'').replace(w===g.white?/[a-z]/g:/[A-Z]/g,'');x.left[l]=0;return men.length>1?finish(x,w,'time'):finish(x,-1,'timedraw')},
 moves:g=>g.phase==='play'?new Chess(g.fen).moves({verbose:true}):[],
 move(g,i,from,to,promotion){if(g.phase!=='play'||g.turn!==i)return null;const spent=g.left?g.left[i]-Knight.used(g):0;if(g.left&&spent<=0)return Knight.timeout(g);const c=new Chess(g.fen),m=c.move({from,to,promotion});if(!m)return null;const x={...g,left:g.left?g.left.map((t,j)=>j===i?Math.round(spent):t):null,since:Date.now(),v:g.v+1,fen:c.fen(),turn:1-i,last:{from,to},offer:-1,check:c.in_check(),took:[...g.took],seen:{...g.seen}};
  if(m.captured)x.took[i]+=m.captured;if(m.captured||m.piece==='p')x.seen={};const k=x.fen.split(' ').slice(0,4).join(' ');x.seen[k]=(x.seen[k]||0)+1;
  return c.in_checkmate()?finish(x,i,'mate'):c.in_stalemate()?finish(x,-1,'stalemate'):c.insufficient_material()?finish(x,-1,'few'):x.seen[k]>=3?finish(x,-1,'repeat'):+x.fen.split(' ')[4]>=100?finish(x,-1,'fifty'):x},
 resign:(g,i)=>g.phase==='play'&&(i===0||i===1)?finish({...g,v:g.v+1},1-i,'resign'):null,
 offerDraw:(g,i)=>g.phase==='play'&&g.offer<0&&i>=0?{...g,v:g.v+1,offer:i}:null,
 answer:(g,i,yes)=>g.phase==='play'&&g.offer===1-i?yes?finish({...g,v:g.v+1,offer:-1},-1,'agreed'):{...g,v:g.v+1,offer:-1}:null,
 bot(g){const i=g.turn,c=new Chess(g.fen),gain=m=>(m.captured?PV[m.captured]:0)+(m.promotion?PV[m.promotion]-100:0)+(m.piece==='k'?-4:m.piece==='q'?2:m.piece==='p'?7:12)*(middle(m.to)-middle(m.from))+(m.piece==='p'?3*Math.abs(m.to[1]-m.from[1]):0)+(/[kq]/.test(m.flags)?45:0);
  let best=null,top=-1e9;const list=c.moves({verbose:true});
  list.forEach((m,k)=>{c.move(m);let v=gain(m)+dice(g,k+20)*14;if(c.in_checkmate())v+=1e6;else{const R=c.moves({verbose:true});if(!R.length)v-=400;let bad=-1e9;for(const r of R){let w=gain(r);if(r.captured||r.promotion||w>40){c.move(r);const back=c.moves({verbose:true}).filter(q=>q.to===r.to&&q.captured);if(back.length)w-=PV[r.promotion||r.piece]||0;c.undo()}if(w>bad)bad=w}if(R.length)v-=bad;const key=c.fen().split(' ').slice(0,4).join(' ');if(g.seen[key])v-=60*g.seen[key]}c.undo();if(v>top){top=v;best=m}});
  return best&&Knight.move(g,i,best.from,best.to,best.promotion)}};

/* ---------------- how the boards look ---------------- */
const act2=(d,t,c='')=>`<button ${c?`class="${c}"`:''} data-go="${d}">${t}</button>`;
const TicView={
 view(g,c){const mark=(s,i,k)=>`<svg viewBox="0 0 60 60" class="${k===g.last&&c.fresh?'pop':''}">${s===g.cross?'<path d="M15 15l30 30M45 15L15 45"/>':'<circle cx="30" cy="30" r="17"/>'}</svg>`;
  return`<div class="tic">${g.board.map((b,k)=>`<button data-cell="${k}" class="m${b} ${g.line?.includes(k)?'line':''}" ${c.my&&b<0?'':'aria-disabled="true"'} aria-label="Square ${k+1}, ${b<0?'empty':b===g.cross?'cross':'circle'}">${b<0?'':mark(b,b,k)}</button>`).join('')}</div>`},
 sub:(g,i)=>i===g.cross?'Cross':'Circle',hud:(g,c)=>({st:c.my?'Your turn. Tap an empty square.':`Waiting for ${c.nm(g.turn)}`,act:''}),
 end:(g,c)=>g.won<0?'A draw!':`${c.are(g.won,'win','wins')}!`,tap(k,g,m,go){go(x=>x.turn===m&&x.board[+k]<0,x=>Tic.put(x,m,+k))}};

/* Ludo: squares are worked out once for the first corner and turned for the others */
const LCOL=['#f5b921','#2fa866','#e0573f','#3480d6'],LNAME=['Yellow','Green','Red','Blue'],Q13=[[6,13],[6,12],[6,11],[6,10],[6,9],[5,8],[4,8],[3,8],[2,8],[1,8],[0,8],[0,7],[0,6]];
const spin=([c,r],q)=>{for(q=((q%4)+4)%4;q>0;q--)[c,r]=[14-r,c];return[c,r]};
const lcell=(q,p,t)=>p<0?spin([[1.6,10.6],[3.4,10.6],[1.6,12.4],[3.4,12.4]][t],q):p<=50?spin(Q13[p%13],q+Math.floor(p/13)):p<56?spin([7,13-(p-51)],q):spin([[6.3,8.31],[6.77,8.31],[7.23,8.31],[7.7,8.31]][t],q);
const PIPS=[,[[1,1]],[[0,0],[2,2]],[[0,0],[1,1],[2,2]],[[0,0],[2,0],[0,2],[2,2]],[[0,0],[2,0],[1,1],[0,2],[2,2]],[[0,0],[2,0],[0,1],[2,1],[0,2],[2,2]]];
const dieSvg=(d,col,cl='')=>`<svg class="die ${cl}" viewBox="0 0 60 60" role="img" aria-label="${d?`Dice shows ${d}`:'Dice'}"><rect x="3" y="3" width="54" height="54" rx="12" fill="#fffdf7" stroke="${col}" stroke-width="5"/>${d?PIPS[d].map(([x,y])=>`<circle cx="${16+x*14}" cy="${16+y*14}" r="5.300" fill="#2b2118"/>`).join(''):'<path d="M30 17a9 9 0 0 1 4 17c-3 1-4 3-4 6" fill="none" stroke="#2b2118" stroke-width="5" stroke-linecap="round"/><circle cx="30" cy="47" r="3.200" fill="#2b2118"/>'}</svg>`;
const LudoView={die:0,
 pick(g,m){const L=g.dice.filter(d=>Ludo.options(g,m,d).length);return L.includes(this.die)?this.die:L[0]||0},
 hue:(i,n)=>LCOL[QUAD[n][i]],
 view(g,c){const vq=c.base>=0?QUAD[g.n][c.base]:0,at=(q,p,t)=>lcell(((q-vq)%4+4)%4,p,t),R=(x,y,f,o='')=>`<rect x="${x}" y="${y}" width="1" height="1" fill="${f}" stroke="#8f7a55" stroke-width=".04" ${o}/>`;let s='<rect width="15" height="15" fill="#fffaf0"/>';
  for(let q=0;q<4;q++){const col=LCOL[q],used=QUAD[g.n].includes(q),[a,b]=spin([2.5,11.5],((q-vq)%4+4)%4);s+=`<rect x="${a-2.5}" y="${b-2.5}" width="6" height="6" fill="${col}" opacity="${used?1:.35}"/><rect x="${a-1.6}" y="${b-1.6}" width="4.200" height="4.200" rx=".7" fill="#fffaf0"/>`;
   for(let t=0;t<4;t++){const[x,y]=at(q,-1,t);s+=`<circle cx="${x+.5}" cy="${y+.5}" r=".62" fill="${col}" opacity="${used?.3:.14}"/>`}
   for(let p=0;p<13;p++){const[x,y]=at(q,p,0);s+=R(x,y,p===0||p===8?col:'#fffdf7');if(p===8)s+=`<path transform="translate(${x+.5} ${y+.5}) scale(.42)" d="M0-1l.3.7.75.06-.57.5.18.74L0 .6l-.66.4.18-.74-.57-.5.75-.06z" fill="#fffdf7"/>`;if(p===0)s+=`<circle cx="${x+.5}" cy="${y+.5}" r=".22" fill="#fffdf7"/>`}
   for(let p=51;p<56;p++){const[x,y]=at(q,p,0);s+=R(x,y,col)}
   const k=((q-vq)%4+4)%4,tri=[[6,9],[9,9]].map(([x,y])=>{for(let j=0;j<k;j++)[x,y]=[15-y,x];return x+' '+y});s+=`<path d="M${tri[0]}L${tri[1]}L7.5 7.5z" fill="${col}" stroke="#fffaf0" stroke-width=".06"/>`}
  /* a killer's home carries his tag; the lane of a player who has not killed yet is locked */
  if(g.team)for(let i=0;i<g.n;i++)if(g.open[i]&&!Ludo.done(g,(i+2)%4)){const[a,b]=spin([2.5,11.5],((QUAD[g.n][i]-vq)%4+4)%4);s+=`<g transform="translate(${a+.5} ${b+.5})"><rect x="-2" y="-1.200" width="4" height="2.400" rx=".5" fill="#17696a" stroke="#fffaf0" stroke-width=".08"/><text text-anchor="middle" font-size=".78" font-weight="700" fill="#fffaf0" font-family="Hind,system-ui,sans-serif"><tspan x="0" y="-.12">HELPING</tspan><tspan x="0" y=".82">HAND</tspan></text></g>`}
  if(g.killer)for(let i=0;i<g.n;i++){const q=QUAD[g.n][i],[a,b]=spin([2.5,11.5],((q-vq)%4+4)%4);if(g.killer[i])s+=`<g transform="translate(${a+.5} ${b>7?b+2.98:b-1.98})"><rect x="-2.300" y="-.440" width="4.600" height=".880" rx=".44" fill="#2b2118" stroke="#fffaf0" stroke-width=".07"/><path d="M-1.950-.23l.46.46m0-.46l-.46.46M1.490-.23l.46.46m0-.46l-.46.46" stroke="#ffc94d" stroke-width=".12" stroke-linecap="round"/><text y=".235" text-anchor="middle" font-size=".7" font-weight="700" fill="#fffaf0" font-family="Hind,system-ui,sans-serif">KILLER</text></g>`;
   else{const[x,y]=at(q,51,0);s+=`<g transform="translate(${x+.5} ${y+.5})"><path d="M-.17-.02v-.13a.17.17 0 0 1 .34 0v.13" fill="none" stroke="#fffaf0" stroke-width=".1"/><rect x="-.27" y="-.04" width=".54" height=".4" rx=".08" fill="#fffaf0"/></g>`}}
  const cut=(x,y,w,H,v)=>`<svg x="${x}" y="${y}" width="${w}" height="${H}" viewBox="${v}"><image href="carved.webp" width="880" height="352"/></svg>`;s+='<rect x="6.38" y="6.38" width="2.240" height="2.240" rx=".2" fill="#f3dfb8" stroke="#6b3d20" stroke-width=".08"/>'+(adNow.small?`<image href="${adNow.small}" x="6.46" y="6.46" width="2.080" height="2.080"/>`:cut(7.1,6.44,.8,.9,'10 40 272 306')+cut(6.42,7.34,2.16,1.24,'300 40 545 312'));
  const here={},all=[];for(let i=0;i<g.n;i++)for(let t=0;t<4;t++){const p=g.pos[i][t],q=QUAD[g.n][i],[x,y]=at(q,p,t),key=p<0||p===HOME?'x'+i+t:x+','+y;(here[key]=here[key]||[]).push(all.length);all.push({i,t,p,q,x:x+.5,y:y+.5})}
  for(const l of Object.values(here))if(l.length>1)l.forEach((k,j)=>{const a=j*2*Math.PI/l.length+.8,r=l.length>4?.3:.24;all[k].x+=Math.cos(a)*r;all[k].y+=Math.sin(a)*r;all[k].small=true});const ms=c.fresh&&g.missed;
  const free=c.my&&g.dice.length?Ludo.options(g,c.m,this.pick(g,c.m)):[],mover=c.my?Ludo.whose(g,c.m):-1;all.sort((a,b)=>(a.i===mover)-(b.i===mover)||a.y-b.y);
  /* pieces killed together are tied together until they come out */
  for(let i=0;i<g.n;i++)for(let t=0;t<4;t++)for(let u=t+1;u<4;u++)if(g.kin[i][t]&&g.kin[i][t]===g.kin[i][u]){const q=QUAD[g.n][i],[a,b]=at(q,-1,t),[e,f]=at(q,-1,u);s+=`<path d="M${a+.5} ${b+.5}L${e+.5} ${f+.5}" stroke="#2b2118" stroke-width=".34" stroke-linecap="round"/>`}
  for(const o of all){const ok=o.i===mover&&free.includes(o.t),mv=c.fresh&&g.moved&&g.moved.s===o.i&&g.moved.all.includes(o.t),lost=!mv&&ms&&ms.s===o.i&&ms.t===o.t,back=lost||c.fresh&&g.hit?.some(k=>k.s===o.i&&k.t===o.t),r=o.p===HOME?.18:o.p<0?.66:o.small?.34:.46;let st='';
   if(mv){const[x,y]=at(o.q,g.moved.from,o.t);st=`style="--dx:${x+.5-o.x}px;--dy:${y+.5-o.y}px"`}else if(lost){const[x,y]=at(o.q,ms.from,o.t);st=`style="--dx:${x+.5-o.x}px;--dy:${y+.5-o.y}px"`}else if(back){const[x,y]=at(QUAD[g.n][g.moved.s],g.moved.to,0);st=`style="--dx:${x+.5-o.x}px;--dy:${y+.5-o.y}px"`}
   s+=`<g transform="translate(${o.x} ${o.y})" ${ok?`data-cell="${o.t}" role="button" tabindex="0" aria-label="Move piece ${o.t+1}" class="can"`:''}><g class="${mv?'glide':back?'glide late':''}" ${st}>${ok?`<circle r="1" fill="transparent"/><circle class="ringed" r="${r+.17}" fill="none" stroke="#2b2118" stroke-width=".1"/>`:''}<ellipse cy="${r*.35}" rx="${r}" ry="${r*.95}" fill="#0004"/><circle r="${r}" fill="${LCOL[o.q]}" stroke="#2b2118" stroke-width=".07"/><circle r="${r*.55}" fill="#fff" opacity=".85"/><circle r="${r*.3}" fill="${LCOL[o.q]}"/></g></g>`}
  return`<svg class="ludo" viewBox="0 0 15 15" role="group" aria-label="Ludo board">${s}</svg>`},
 sub:(g,i)=>`${g.pos[i].filter(p=>p===HOME).length}/4 home`,
 hud(g,c){const m=c.m,h=g.shown,and=L=>L.length>2?L.slice(0,-1).join(', ')+' and '+L.at(-1):L.join(' and '),bank=(g.bank||[]).length,roll=!g.moved&&c.fresh,new_=roll&&h?'rollin':'',lcol=i=>LCOL[QUAD[g.n][i]],col=lcol(g.turn),them=i=>i===m?'your':c.nm(i)+"'s",
   miss=g.missed&&g.moved?`${c.are(g.moved.by,'missed','missed')} a kill, so ${g.moved.by===m?'your':'that'} piece goes back. `:'',say=miss?miss:!h||g.moved||!h.out?'':h.out==='three'?`Three sixes! ${c.are(h.s,'lose','loses')} the turn. `:h.out==='more'?h.s===m?'':`${c.nm(h.s)} rolled ${and(h.d)}. `:h.out==='over'?`${c.are(h.s,'rolled','rolled')} ${and(h.d)}, but only ${h.left} step${h.left===1?' is':'s are'} left. No move. `:h.out==='open'?`A six! ${h.s===m?'You are':c.nm(h.s)+' is'} now the helping hand for ${c.nm((h.s+2)%4).replace('You','you')}. `:`${c.are(h.s,'rolled','rolled')} ${and(h.d)}, no move. ${h.s===m&&!Ludo.killer(g,m)&&g.pos[m].some(p=>p>44)?'Kill a piece to open your lane. ':''}`;
  const left=[...g.dice],faces=(sel,tap)=>(h?.d||[]).map((d,j)=>{const k=left.indexOf(d),on=k>=0;if(on)left.splice(k,1);const pic=dieSvg(d,lcol(h.s),(j>=h.d.length-(h.n||9)?new_:'')+(h.d.length>2?' many':''));return on&&tap&&Ludo.options(g,m,d).length?`<button class="dbtn ${d===sel?'on':''}" data-go="die-${d}" aria-pressed="${d===sel}" aria-label="Use ${d}">${pic}</button>`:`<span class="${g.dice.length&&!on?'used':''}">${pic}</span>`}).join('');
  if(c.my&&!g.dice.length)return{st:say+(g.moved&&g.moved.by===m?g.hit?`You sent ${g.hit.length>1?g.hit.length:'one'} back! Roll again.`:'Roll again!':bank?`${['Two','Four','Six','Eight'][bank/2-1]||bank} sixes! Roll again, then use all the numbers.`:h?.s===m&&!g.moved?'Roll again!':Ludo.done(g,m)&&Ludo.whose(g,m)<0?`Roll a six to help ${c.nm((m+2)%4)}.`:g.two&&Ludo.count(g,m)===1?'All in your home line: roll one dice.':'Your turn. Roll the dice.'),act:`${bank?faces(0,false):''}<button class="rollbtn" data-go="roll">${dieSvg(0,col)}${Ludo.count(g,m)===2?dieSvg(0,col):''}Roll</button>`};
  if(c.my){const d=this.pick(g,m),o=Ludo.whose(g,m),both=new Set(g.dice.filter(e=>Ludo.options(g,m,e).length)).size>1;return{st:miss+`Tap ${o===m?'a piece':`one of ${c.nm(o)}'s pieces`} to move ${d}.${both?' Tap '+(h.d.length>2?'another':'the other')+' dice to use it first.':''}`,act:faces(d,both)}}
  return{st:g.dice.length?miss+`${c.nm(g.turn)} rolled ${and(h.d)}`:say+`Waiting for ${c.nm(g.turn)}`,act:g.dice.length||h&&!g.moved?faces(0,false):''}},
 end:(g,c)=>{if(g.won<0)return'Nobody killed and nobody can move. A draw!';const L=(g.big||[]).map(i=>c.nm(i)),big=L.length?` Big loss for ${(L.length>1?L.slice(0,-1).join(', ')+' and '+L.at(-1):L[0]).replace('You','you')}: not one kill!`:'';return(g.team?`${c.nm(g.won)} and ${c.nm(g.won+2).replace('You','you')} win!`:`${c.are(g.won,'have','has')} all four pieces home!`)+big},
 opts(o,n){const b=(k,v,t)=>`<button data-opt="${k}-${v}" class="${+!!o[k]===v?'on':''}" aria-pressed="${+!!o[k]===v}">${t}</button>`;return`<div class="opts" role="group" aria-label="Dice">${b('two',0,'One dice')}${b('two',1,'Two dice')}</div>`+(n===4?`<div class="opts" role="group" aria-label="Teams">${b('team',0,'Everyone alone')}${b('team',1,'In pairs, across')}</div>`:'')},
 tap(k,g,m,go,draw){if(k==='roll')go(x=>x.turn===m&&!x.dice.length&&x.v===g.v,x=>Ludo.roll(x,m,[...crypto.getRandomValues(new Uint32Array(Ludo.count(x,m)))].map(v=>1+v%6)));else if(k.startsWith('die-')){this.die=+k.slice(4);draw()}else{const d=this.pick(g,m);go(x=>x.turn===m&&x.v===g.v,x=>Ludo.move(x,m,+k,d))}},
 talk(g,p){return g.moved&&g.hit?[g.moved.by,'hitone']:g.moved&&g.moved.to===HOME&&!g.missed?[g.moved.by,'homeone']:g.shown&&g.shown.d.every(d=>d===6)&&!g.moved?[g.shown.s,'six']:null}};

const PIECE={p:'<path d="M22.5 9a5.500 5.500 0 0 0-3.700 9.600c-3 1.700-4.300 4.700-3.500 8h3.200c-.5 4-3 6.600-6.500 8.900V39h21v-3.500c-3.500-2.300-6-4.900-6.500-8.900h3.200c.8-3.300-.5-6.300-3.500-8A5.500 5.500 0 0 0 22.500 9z"/>',
 r:'<path d="M10 8v8l4 3.500-1.500 13L9 36v3.500h27V36l-3.500-3.500-1.500-13L35 16V8h-5.500v4h-4V8h-6v4h-4V8z"/><path d="M14 19.500h17M12.500 32.500h20" class="ln"/>',
 b:'<circle cx="22.500" cy="7.500" r="3"/><path d="M22.500 10.500c-6 4-9 8.500-9 13 0 3 1.500 5 3.500 6.500l-1.500 4-6 2v3.500h26V36l-6-2-1.500-4c2-1.500 3.500-3.500 3.500-6.500 0-4.500-3-9-9-13z"/><path d="M22.500 15.500v8M18.500 19.500h8M16.500 30h12" class="ln"/>',
 q:'<circle cx="7" cy="13" r="2.700"/><circle cx="14.700" cy="9.500" r="2.700"/><circle cx="22.500" cy="8" r="2.700"/><circle cx="30.300" cy="9.500" r="2.700"/><circle cx="38" cy="13" r="2.700"/><path d="M7.500 15.500L11 30l-1.500 6v3.500h26V36L34 30l3.500-14.500-6 8.500-1.800-12-5 11.500L22.500 11l-2.200 12.500-5-11.500-1.800 12z"/><path d="M11 30c7-2 16-2 23 0M10 35.500c8-2 17-2 25 0" class="ln"/>',
 k:'<path d="M21 3.500h3v3h3v3h-3v3.500h-3V9.500h-3v-3h3z"/><path d="M22.500 13c-2.500 0-4 1.800-4 4-5-3.500-12.500-1-12.500 5.500 0 4.500 3.500 6.500 5 9.500l-1.500 4v3.500h26V36L34 32c1.500-3 5-5 5-9.500 0-6.500-7.500-9-12.500-5.500 0-2.200-1.500-4-4-4z"/><path d="M11 32c7-2.500 16-2.500 23 0M22.500 17v12" class="ln"/>',
 n:'<path d="M12 39.500h24.500c1-13-2-25.500-14-29.500L20.500 5.500 17 10c-4.500 2-7.500 8.500-10 14.500-1 2.500.5 5 3 5.500 1.500 0 2.500-1 3.500-2.500 2.500-.5 5-1.200 7-3-1 5.500-8.500 8-8.500 15z"/><circle cx="17.500" cy="16" r="1.600" class="dot"/><path d="M29 14c4 5 5 13 4.500 22" class="ln"/>'};
const man=(p,w)=>`<svg viewBox="0 0 45 45" class="man ${w?'wh':'bl'}" aria-hidden="true">${PIECE[p]}</svg>`,MAN={p:'pawn',n:'knight',b:'bishop',r:'rook',q:'queen',k:'king'};
const ChessView={pick:null,promo:null,sure:0,cache:{v:-1,m:[]},
 moves(g){const k=g.round+':'+g.v;if(this.cache.v!==k)this.cache={v:k,m:Knight.moves(g)};return this.cache.m},
 view(g,c){const flip=c.base>=0&&g.white!==c.base,rows=g.fen.split(' ')[0].split('/').map(r=>[...r].flatMap(x=>+x?Array(+x).fill(''):[x])),turnW=g.fen.split(' ')[1]==='w';if(!c.my)this.pick=this.promo=null;const save=g.check&&c.my&&!this.pick?new Set(this.moves(g).map(m=>m.from)):null;/* in check: the pieces that can save the king */const to=this.pick?this.moves(g).filter(m=>m.from===this.pick).map(m=>m.to):[];let h='';
  for(let a=0;a<8;a++)for(let b=0;b<8;b++){const r=flip?7-a:a,f=flip?7-b:b,sq='abcdefgh'[f]+(8-r),p=rows[r][f],w=p&&p===p.toUpperCase(),t=p.toLowerCase(),mv=c.fresh&&g.last?.to===sq;let st='';if(mv){const fx=g.last.from.charCodeAt(0)-97,fy=8-g.last.from[1];st=`style="--dx:${((flip?7-fx:fx)-b)*100}%;--dy:${((flip?7-fy:fy)-a)*100}%"`}
   h+=`<button data-cell="${sq}" class="${(r+f)%2?'dk':'lt'} ${g.last&&(g.last.from===sq||g.last.to===sq)?'last':''} ${this.pick===sq?'pick':''} ${to.includes(sq)?p?'hitable':'go':''} ${g.check&&t==='k'&&w===turnW?'chk':''} ${save?.has(sq)?'save':''}" aria-label="${sq}${p?`, ${w?'white':'black'} ${MAN[t]}`:''}">${p?`<i class="${mv?'slide':''}" ${st}>${man(t,w)}</i>`:''}${a===7?`<u class="f">${sq[0]}</u>`:''}${b===0?`<u class="r">${sq[1]}</u>`:''}</button>`}
  return`<div class="chess">${h}</div>`},
 sub:(g,i)=>i===g.white?'White':'Black',
 opts(o){const b=(v,t)=>`<button data-opt="timer-${v}" class="${+!!o.timer===v?'on':''}" aria-pressed="${+!!o.timer===v}">${t}</button>`;return`<div class="opts" role="group" aria-label="Timer">${b(0,'No timer')}${b(1,'10 minute game')}</div>`},
 time:ms=>{const s=Math.max(0,Math.ceil(ms/1000));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')},
 extra:(g,i)=>(g.left?`<span class="ctime" data-t="${i}">${ChessView.time(g.left[i])}</span>`:'')+(g.took[i]?`<span class="took">${[...g.took[i]].sort((a,b)=>PV[b]-PV[a]).map(p=>man(p,i!==g.white)).join('')}</span>`:''),
 hud(g,c){const other=1-c.m;let act='';if(this.promo&&c.my)return{st:'Choose what the pawn becomes',act:['q','r','b','n'].map(p=>`<button class="up" data-go="up-${p}" aria-label="${MAN[p]}">${man(p,c.m===g.white)}</button>`).join('')};
  if(c.m>=0&&g.offer===other)return{st:`${c.nm(other)} offers a draw`,act:act2('yes','Accept draw','main')+act2('no','Play on')};
  if(c.m>=0)act=(g.offer<0&&g.v-g.round>3?act2('draw','Offer draw'):g.offer===c.m?'<span>Draw offered</span>':'')+(g.v-g.round>1?act2('resign',this.sure===g.round?'Tap again to resign':'Resign'):'');
  return{st:g.check?c.my?this.pick?'Tap where it goes':'Check! Use a marked piece.':`Check! Waiting for ${c.nm(g.turn)}`:c.my?this.pick?'Tap where it goes':'Your turn':`Waiting for ${c.nm(g.turn)}`,act}},
 end:(g,c)=>g.why==='mate'?`Checkmate! ${c.are(g.won,'win','wins')}.`:g.why==='time'?`${c.are(1-g.won,'ran','ran')} out of time. ${c.are(g.won,'win','wins')}.`:g.why==='resign'?`${c.nm(1-g.won)} resigned. ${c.are(g.won,'win','wins')}.`:({stalemate:'Stalemate. A draw.',few:'Not enough pieces left. A draw.',timedraw:'Time is up, but only a king is left on the other side. A draw.',repeat:'Same position three times. A draw.',fifty:'Fifty moves without progress. A draw.',agreed:'A draw, by agreement.'})[g.why]||'',
 tap(k,g,m,go,draw){const V=this;if(k==='resign'){if(V.sure===g.round){V.sure=0;go(x=>x.phase==='play',x=>Knight.resign(x,m))}else{V.sure=g.round;draw();setTimeout(()=>{V.sure=0;draw()},4000)}return}
  if(k==='draw')return go(x=>x.offer<0,x=>Knight.offerDraw(x,m));if(k==='yes'||k==='no')return go(x=>x.offer===1-m,x=>Knight.answer(x,m,k==='yes'));if(g.turn!==m)return;
  const play=(a,b,p)=>{V.pick=V.promo=null;go(x=>x.turn===m&&x.v===g.v,x=>Knight.move(x,m,a,b,p))};if(k.startsWith('up-'))return V.promo&&play(V.promo[0],V.promo[1],k[3]);
  const mv=V.pick&&V.moves(g).find(x=>x.from===V.pick&&x.to===k);if(mv){if(mv.promotion){V.promo=[V.pick,k];return draw()}return play(V.pick,k)}V.promo=null;V.pick=V.pick!==k&&V.moves(g).some(x=>x.from===k)?k:null;draw()},
 talk:g=>g.check?[1-g.turn,'chk']:null};
