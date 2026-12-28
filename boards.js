/* Board games: Ludo, Tic Tac Toe and Chess. Same shape as the card games: pure rules first, then how each one looks. */
const fresh2=(p,n,rnd)=>{const s=start(p,n,rnd);return{...s,score:s.score.length===n?[...s.score]:Array(n).fill(0),phase:'play',won:-1,why:''}};
const finish=(x,w,why)=>{x.phase='over';x.won=w;x.why=why;x.next=(x.dealer+1)%x.n;if(w>=0){x.score=[...x.score];x.score[w]++}return x};

/* ---- Tic Tac Toe ---- */
const LINES3=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
const Tic={side:i=>i,full:()=>false,
 deal(p,rnd=Math.random){const s=fresh2(p,2,rnd);return{...s,board:Array(9).fill(-1),turn:(s.dealer+1)%2,cross:(s.dealer+1)%2,line:null,last:-1}},
 put(g,i,c){if(g.phase!=='play'||g.turn!==i||!(c>=0&&c<9)||g.board[c]!==-1)return null;const x={...g,v:g.v+1,board:g.board.map((b,k)=>k===c?i:b),turn:1-i,last:c};
  x.line=LINES3.find(l=>l.every(k=>x.board[k]===i))||null;return x.line?finish(x,i,''):x.board.includes(-1)?x:finish(x,-1,'draw')},
 bot(g){const i=g.turn,free=g.board.map((b,k)=>b===-1?k:-1).filter(k=>k>=0),win=s=>free.find(c=>LINES3.some(l=>l.includes(c)&&l.every(k=>k===c||g.board[k]===s)));
  const any=free[Math.floor(dice(g,2)*free.length)],w=win(i),b=win(1-i);if(w!=null)return Tic.put(g,i,w);if(dice(g,1)<.22)return Tic.put(g,i,any); /* now and then it slips, so it can be beaten */
  if(b!=null)return Tic.put(g,i,b);const corners=[0,2,6,8].filter(k=>free.includes(k));return Tic.put(g,i,free.includes(4)?4:corners.length?corners[Math.floor(dice(g,3)*corners.length)]:any)}};

/* ---- Ludo ---- */
const QUAD={2:[0,2],3:[0,1,2],4:[0,1,2,3]},HOME=56,SAFE=new Set([0,8,13,21,26,34,39,47]);
const Ludo={side:i=>i,full:()=>false,
 ring:(g,i,p)=>(p+13*QUAD[g.n][i])%52, /* squares 0 to 50 are shared, 51 to 55 are the player's own lane, 56 is home */
 deal(p,rnd=Math.random,n){const s=fresh2(p,n,rnd);return{...s,pos:Array.from({length:n},()=>[-1,-1,-1,-1]),turn:(s.dealer+1)%n,die:0,sixes:0,shown:null,moved:null,hit:null}},
 can(g,i,t,d=g.die){const p=g.pos[i][t];return d>0&&(p<0?d===6:p<HOME&&p+d<=HOME)},
 options:(g,i)=>[0,1,2,3].filter(t=>Ludo.can(g,i,t)),
 roll(g,i,d){if(g.phase!=='play'||g.turn!==i||g.die||!(d>=1&&d<=6))return null;const x={...g,v:g.v+1,die:d,sixes:d===6?g.sixes+1:0,shown:{s:i,d,out:''},moved:null,hit:null};
  if(x.sixes===3||!Ludo.options(x,i).length){x.shown.out=x.sixes===3?'three':'none';x.die=0;x.sixes=0;x.turn=(i+1)%g.n}return x},
 move(g,i,t){if(g.phase!=='play'||g.turn!==i||!Ludo.can(g,i,t))return null;const from=g.pos[i][t],to=from<0?0:from+g.die,x={...g,v:g.v+1,pos:g.pos.map(r=>[...r]),moved:{s:i,t,from,to},hit:null};x.pos[i][t]=to;let again=g.die===6||to===HOME;
  if(to<51&&!SAFE.has(Ludo.ring(g,i,to))){const r=Ludo.ring(g,i,to);for(let j=0;j<g.n;j++)if(j!==i){const there=[0,1,2,3].filter(k=>x.pos[j][k]>=0&&x.pos[j][k]<51&&Ludo.ring(g,j,x.pos[j][k])===r);if(there.length===1){x.pos[j][there[0]]=-1;x.hit={s:j,t:there[0]};again=true}}}
  x.die=0;if(x.pos[i].every(p=>p===HOME))return finish(x,i,'');if(!again){x.turn=(i+1)%g.n;x.sixes=0}return x},
 bot(g){const i=g.turn;if(!g.die)return Ludo.roll(g,i,1+Math.floor(dice(g,5)*6));
  const risk=(p)=>{if(p<0||p>50||SAFE.has(Ludo.ring(g,i,p)))return 0;const r=Ludo.ring(g,i,p);let n=0;for(let j=0;j<g.n;j++)if(j!==i)for(const q of g.pos[j])if(q>=0&&q<51){const d=(r-Ludo.ring(g,j,q)+52)%52;if(d>0&&d<=6)n++}return n};
  const worth=t=>{const x=Ludo.move(g,i,t),a=g.pos[i][t],b=x.pos[i][t];return(x.hit?60+g.pos[x.hit.s][x.hit.t]:0)+(b===HOME?55:0)+(a<0?45:0)+(b>50&&a<=50?25:0)+(risk(a)-risk(b))*(12+a/3)+(b<51&&SAFE.has(Ludo.ring(g,i,b))?10:0)+b/6};
  return Ludo.move(g,i,Ludo.options(g,i).reduce((a,t)=>worth(t)>worth(a)?t:a))}};

/* ---- Chess (the moves themselves come from chess.js) ---- */
const PV={p:100,n:320,b:330,r:500,q:900,k:0},middle=s=>{const c=s.charCodeAt(0)-97,r=+s[1]-1;return 3.5-Math.max(Math.abs(c-3.5),Math.abs(r-3.5))};
const Knight={side:i=>i,full:()=>false,colour:(g,i)=>i===g.white?'w':'b',
 deal(p,rnd=Math.random){const s=fresh2(p,2,rnd),white=(s.dealer+1)%2;return{...s,fen:'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',white,turn:white,last:null,seen:{},offer:-1,check:false,took:['','']}},
 moves:g=>g.phase==='play'?new Chess(g.fen).moves({verbose:true}):[],
 move(g,i,from,to,promotion){if(g.phase!=='play'||g.turn!==i)return null;const c=new Chess(g.fen),m=c.move({from,to,promotion});if(!m)return null;const x={...g,v:g.v+1,fen:c.fen(),turn:1-i,last:{from,to},offer:-1,check:c.in_check(),took:[...g.took],seen:{...g.seen}};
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
const lcell=(q,p,t)=>p<0?spin([[1.6,10.6],[3.4,10.6],[1.6,12.4],[3.4,12.4]][t],q):p<=50?spin(Q13[p%13],q+Math.floor(p/13)):p<56?spin([7,13-(p-51)],q):spin([[6.65,8.05],[7.35,8.05],[6.65,8.5],[7.35,8.5]][t],q);
const PIPS=[,[[1,1]],[[0,0],[2,2]],[[0,0],[1,1],[2,2]],[[0,0],[2,0],[0,2],[2,2]],[[0,0],[2,0],[1,1],[0,2],[2,2]],[[0,0],[2,0],[0,1],[2,1],[0,2],[2,2]]];
const dieSvg=(d,col,cl='')=>`<svg class="die ${cl}" viewBox="0 0 60 60" role="img" aria-label="${d?`Dice shows ${d}`:'Dice'}"><rect x="3" y="3" width="54" height="54" rx="12" fill="#fffdf7" stroke="${col}" stroke-width="5"/>${d?PIPS[d].map(([x,y])=>`<circle cx="${16+x*14}" cy="${16+y*14}" r="5.300" fill="#2b2118"/>`).join(''):'<path d="M30 17a9 9 0 0 1 4 17c-3 1-4 3-4 6" fill="none" stroke="#2b2118" stroke-width="5" stroke-linecap="round"/><circle cx="30" cy="47" r="3.200" fill="#2b2118"/>'}</svg>`;
const LudoView={
 hue:(i,n)=>LCOL[QUAD[n][i]],
 view(g,c){const vq=c.base>=0?QUAD[g.n][c.base]:0,at=(q,p,t)=>lcell(((q-vq)%4+4)%4,p,t),R=(x,y,f,o='')=>`<rect x="${x}" y="${y}" width="1" height="1" fill="${f}" stroke="#8f7a55" stroke-width=".04" ${o}/>`;let s='<rect width="15" height="15" fill="#fffaf0"/>';
  for(let q=0;q<4;q++){const col=LCOL[q],used=QUAD[g.n].includes(q),[a,b]=spin([2.5,11.5],((q-vq)%4+4)%4);s+=`<rect x="${a-2.5}" y="${b-2.5}" width="6" height="6" fill="${col}" opacity="${used?1:.35}"/><rect x="${a-1.6}" y="${b-1.6}" width="4.200" height="4.200" rx=".7" fill="#fffaf0"/>`;
   for(let t=0;t<4;t++){const[x,y]=at(q,-1,t);s+=`<circle cx="${x+.5}" cy="${y+.5}" r=".62" fill="${col}" opacity="${used?.3:.14}"/>`}
   for(let p=0;p<13;p++){const[x,y]=at(q,p,0);s+=R(x,y,p===0?col:'#fffdf7');if(p===8)s+=`<path transform="translate(${x+.5} ${y+.5}) scale(.42)" d="M0-1l.3.7.75.06-.57.5.18.74L0 .6l-.66.4.18-.74-.57-.5.75-.06z" fill="#b99f74"/>`;if(p===0)s+=`<circle cx="${x+.5}" cy="${y+.5}" r=".22" fill="#fffdf7"/>`}
   for(let p=51;p<56;p++){const[x,y]=at(q,p,0);s+=R(x,y,col)}
   const k=((q-vq)%4+4)%4,tri=[[6,9],[9,9]].map(([x,y])=>{for(let j=0;j<k;j++)[x,y]=[15-y,x];return x+' '+y});s+=`<path d="M${tri[0]}L${tri[1]}L7.5 7.5z" fill="${col}" stroke="#fffaf0" stroke-width=".06"/>`}
  const here={},all=[];for(let i=0;i<g.n;i++)for(let t=0;t<4;t++){const p=g.pos[i][t],q=QUAD[g.n][i],[x,y]=at(q,p,t),key=p<0||p===HOME?'x'+i+t:x+','+y;(here[key]=here[key]||[]).push(all.length);all.push({i,t,p,q,x:x+.5,y:y+.5})}
  for(const l of Object.values(here))if(l.length>1)l.forEach((k,j)=>{const a=j*2*Math.PI/l.length+.8,r=l.length>4?.3:.24;all[k].x+=Math.cos(a)*r;all[k].y+=Math.sin(a)*r;all[k].small=true});
  const free=c.my&&g.die?Ludo.options(g,c.m):[];all.sort((a,b)=>(a.i===c.m)-(b.i===c.m)||a.y-b.y);
  for(const o of all){const ok=o.i===c.m&&free.includes(o.t),mv=c.fresh&&g.moved&&g.moved.s===o.i&&g.moved.t===o.t,back=c.fresh&&g.hit&&g.hit.s===o.i&&g.hit.t===o.t,r=o.p===HOME?.27:o.p<0?.66:o.small?.34:.46;let st='';
   if(mv){const[x,y]=at(o.q,g.moved.from,o.t);st=`style="--dx:${x+.5-o.x}px;--dy:${y+.5-o.y}px"`}else if(back){const[x,y]=at(QUAD[g.n][g.moved.s],g.moved.to,0);st=`style="--dx:${x+.5-o.x}px;--dy:${y+.5-o.y}px"`}
   s+=`<g transform="translate(${o.x} ${o.y})" ${ok?`data-cell="${o.t}" role="button" tabindex="0" aria-label="Move piece ${o.t+1}" class="can"`:''}><g class="${mv?'glide':back?'glide late':''}" ${st}>${ok?`<circle r="1" fill="transparent"/><circle class="ringed" r="${r+.17}" fill="none" stroke="#2b2118" stroke-width=".1"/>`:''}<ellipse cy="${r*.35}" rx="${r}" ry="${r*.95}" fill="#0004"/><circle r="${r}" fill="${LCOL[o.q]}" stroke="#2b2118" stroke-width=".07"/><circle r="${r*.55}" fill="#fff" opacity=".85"/><circle r="${r*.3}" fill="${LCOL[o.q]}"/></g></g>`}
  return`<svg class="ludo" viewBox="0 0 15 15" role="group" aria-label="Ludo board">${s}</svg>`},
 sub:(g,i)=>`${g.pos[i].filter(p=>p===HOME).length}/4 home`,
 hud(g,c){const col=LCOL[QUAD[g.n][g.turn]],h=g.shown,new_=c.fresh&&h&&!g.moved?'rollin':'',say=h?.out&&!g.moved?h.out==='three'?`Three sixes! ${c.are(h.s,'lose','loses')} the turn. `:`${c.are(h.s,'rolled','rolled')} ${h.d}, no move. `:'';
  if(c.my&&!g.die)return{st:say+(g.moved&&g.moved.s===c.m?g.hit?'You sent one home! Roll again.':'Roll again!':'Your turn. Roll the dice.'),act:`<button class="rollbtn" data-go="roll">${dieSvg(0,col)}Roll</button>`};
  if(c.my)return{st:`You rolled ${g.die}. Tap a piece to move.`,act:dieSvg(g.die,col,new_)};
  return{st:g.die?`${c.nm(g.turn)} rolled ${g.die}`:say+`Waiting for ${c.nm(g.turn)}`,act:g.die?dieSvg(g.die,col,new_):h&&!g.moved?dieSvg(h.d,LCOL[QUAD[g.n][h.s]],new_):''}},
 end:(g,c)=>`${c.are(g.won,'have','has')} all four pieces home!`,
 tap(k,g,m,go){if(k==='roll')go(x=>x.turn===m&&!x.die&&x.v===g.v,x=>Ludo.roll(x,m,1+crypto.getRandomValues(new Uint32Array(1))[0]%6));else go(x=>x.turn===m&&x.v===g.v,x=>Ludo.move(x,m,+k))},
 talk(g,p){return g.hit&&g.moved?[g.moved.s,'hitone']:g.moved&&g.moved.to===HOME?[g.moved.s,'homeone']:g.shown&&g.shown.d===6&&!g.moved&&g.v!==p.moved?[g.shown.s,'six']:null}};

const PIECE={p:'<path d="M22.5 9a5.500 5.500 0 0 0-3.700 9.600c-3 1.700-4.300 4.700-3.500 8h3.200c-.5 4-3 6.600-6.500 8.900V39h21v-3.500c-3.500-2.300-6-4.900-6.500-8.900h3.200c.8-3.300-.5-6.300-3.500-8A5.500 5.500 0 0 0 22.500 9z"/>',
 r:'<path d="M10 8v8l4 3.500-1.500 13L9 36v3.500h27V36l-3.500-3.500-1.500-13L35 16V8h-5.500v4h-4V8h-6v4h-4V8z"/><path d="M14 19.500h17M12.500 32.500h20" class="ln"/>',
 b:'<circle cx="22.500" cy="7.500" r="3"/><path d="M22.500 10.500c-6 4-9 8.500-9 13 0 3 1.500 5 3.500 6.500l-1.500 4-6 2v3.500h26V36l-6-2-1.500-4c2-1.500 3.500-3.500 3.500-6.500 0-4.500-3-9-9-13z"/><path d="M22.500 15.500v8M18.500 19.500h8M16.500 30h12" class="ln"/>',
 q:'<circle cx="7" cy="13" r="2.700"/><circle cx="14.700" cy="9.500" r="2.700"/><circle cx="22.500" cy="8" r="2.700"/><circle cx="30.300" cy="9.500" r="2.700"/><circle cx="38" cy="13" r="2.700"/><path d="M7.500 15.500L11 30l-1.500 6v3.500h26V36L34 30l3.500-14.500-6 8.500-1.800-12-5 11.500L22.500 11l-2.200 12.500-5-11.500-1.800 12z"/><path d="M11 30c7-2 16-2 23 0M10 35.500c8-2 17-2 25 0" class="ln"/>',
 k:'<path d="M21 3.500h3v3h3v3h-3v3.500h-3V9.500h-3v-3h3z"/><path d="M22.500 13c-2.500 0-4 1.800-4 4-5-3.500-12.500-1-12.500 5.500 0 4.500 3.500 6.500 5 9.500l-1.500 4v3.500h26V36L34 32c1.500-3 5-5 5-9.500 0-6.500-7.500-9-12.500-5.500 0-2.200-1.500-4-4-4z"/><path d="M11 32c7-2.500 16-2.500 23 0M22.500 17v12" class="ln"/>',
 n:'<path d="M12 39.500h24.500c1-13-2-25.500-14-29.500L20.500 5.500 17 10c-4.500 2-7.500 8.500-10 14.500-1 2.500.5 5 3 5.500 1.500 0 2.500-1 3.500-2.500 2.500-.5 5-1.200 7-3-1 5.500-8.500 8-8.500 15z"/><circle cx="17.500" cy="16" r="1.600" class="dot"/><path d="M29 14c4 5 5 13 4.500 22" class="ln"/>'};
const man=(p,w)=>`<svg viewBox="0 0 45 45" class="man ${w?'wh':'bl'}" aria-hidden="true">${PIECE[p]}</svg>`,MAN={p:'pawn',n:'knight',b:'bishop',r:'rook',q:'queen',k:'king'};
const ChessView={pick:null,promo:null,sure:0,cache:{v:-1,m:[]},
 moves(g){const k=g.round+':'+g.v;if(this.cache.v!==k)this.cache={v:k,m:Knight.moves(g)};return this.cache.m},
 view(g,c){const flip=c.base>=0&&g.white!==c.base,rows=g.fen.split(' ')[0].split('/').map(r=>[...r].flatMap(x=>+x?Array(+x).fill(''):[x])),turnW=g.fen.split(' ')[1]==='w';if(!c.my)this.pick=this.promo=null;const to=this.pick?this.moves(g).filter(m=>m.from===this.pick).map(m=>m.to):[];let h='';
  for(let a=0;a<8;a++)for(let b=0;b<8;b++){const r=flip?7-a:a,f=flip?7-b:b,sq='abcdefgh'[f]+(8-r),p=rows[r][f],w=p&&p===p.toUpperCase(),t=p.toLowerCase(),mv=c.fresh&&g.last?.to===sq;let st='';if(mv){const fx=g.last.from.charCodeAt(0)-97,fy=8-g.last.from[1];st=`style="--dx:${((flip?7-fx:fx)-b)*100}%;--dy:${((flip?7-fy:fy)-a)*100}%"`}
   h+=`<button data-cell="${sq}" class="${(r+f)%2?'dk':'lt'} ${g.last&&(g.last.from===sq||g.last.to===sq)?'last':''} ${this.pick===sq?'pick':''} ${to.includes(sq)?p?'hitable':'go':''} ${g.check&&t==='k'&&w===turnW?'chk':''}" aria-label="${sq}${p?`, ${w?'white':'black'} ${MAN[t]}`:''}">${p?`<i class="${mv?'slide':''}" ${st}>${man(t,w)}</i>`:''}${a===7?`<u class="f">${sq[0]}</u>`:''}${b===0?`<u class="r">${sq[1]}</u>`:''}</button>`}
  return`<div class="chess">${h}</div>`},
 sub:(g,i)=>i===g.white?'White':'Black',extra:(g,i)=>g.took[i]?`<span class="took">${[...g.took[i]].sort((a,b)=>PV[b]-PV[a]).map(p=>man(p,i!==g.white)).join('')}</span>`:'',
 hud(g,c){const other=1-c.m;let act='';if(this.promo&&c.my)return{st:'Choose what the pawn becomes',act:['q','r','b','n'].map(p=>`<button class="up" data-go="up-${p}" aria-label="${MAN[p]}">${man(p,c.m===g.white)}</button>`).join('')};
  if(c.m>=0&&g.offer===other)return{st:`${c.nm(other)} offers a draw`,act:act2('yes','Accept draw','main')+act2('no','Play on')};
  if(c.m>=0)act=(g.offer<0&&g.v-g.round>3?act2('draw','Offer draw'):g.offer===c.m?'<span>Draw offered</span>':'')+(g.v-g.round>1?act2('resign',this.sure===g.round?'Tap again to resign':'Resign'):'');
  return{st:g.check?c.my?'Check! Save your king.':`Check! Waiting for ${c.nm(g.turn)}`:c.my?this.pick?'Tap where it goes':'Your turn':`Waiting for ${c.nm(g.turn)}`,act}},
 end:(g,c)=>({mate:`Checkmate! ${c.are(g.won,'win','wins')}.`,resign:`${c.nm(1-g.won)} resigned. ${c.are(g.won,'win','wins')}.`,stalemate:'Stalemate. A draw.',few:'Not enough pieces left. A draw.',repeat:'Same position three times. A draw.',fifty:'Fifty moves without progress. A draw.',agreed:'A draw, by agreement.'})[g.why]||'',
 tap(k,g,m,go,draw){const V=this;if(k==='resign'){if(V.sure===g.round){V.sure=0;go(x=>x.phase==='play',x=>Knight.resign(x,m))}else{V.sure=g.round;draw();setTimeout(()=>{V.sure=0;draw()},4000)}return}
  if(k==='draw')return go(x=>x.offer<0,x=>Knight.offerDraw(x,m));if(k==='yes'||k==='no')return go(x=>x.offer===1-m,x=>Knight.answer(x,m,k==='yes'));if(g.turn!==m)return;
  const play=(a,b,p)=>{V.pick=V.promo=null;go(x=>x.turn===m&&x.v===g.v,x=>Knight.move(x,m,a,b,p))};if(k.startsWith('up-'))return V.promo&&play(V.promo[0],V.promo[1],k[3]);
  const mv=V.pick&&V.moves(g).find(x=>x.from===V.pick&&x.to===k);if(mv){if(mv.promotion){V.promo=[V.pick,k];return draw()}return play(V.pick,k)}V.promo=null;V.pick=V.pick!==k&&V.moves(g).some(x=>x.from===k)?k:null;draw()},
 talk:g=>g.check?[1-g.turn,'chk']:null};
