/* The rules of every game besides 6 Baaz. Each engine is pure: it takes a state and returns the next one, or null if the move is not allowed. */
const R13='23456789TJQKA',SUITS='SHCD',V=c=>R13.indexOf(c[0]);
const dice=(g,k)=>{let x=Math.imul(g.round*7919+g.v*104729+k*1299709+1,2654435761)>>>0;x^=x>>>15;x=Math.imul(x,2246822519)>>>0;x^=x>>>13;return(x>>>0)/4294967296}; /* same on every phone */
const pack=()=>[...SUITS].flatMap(s=>[...R13].map(r=>r+s));
const mix=(d,rnd)=>{for(let i=d.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[d[i],d[j]]=[d[j],d[i]]}return d};
const without=(h,cs)=>h.filter(c=>!cs.includes(c));
/* low: an Ace that counts as a two */
const worthOf=x=>x.low?.5:V(x.c),high=(t,rung)=>{let b=t[0];for(const x of t.slice(1))if(x.c[1]===b.c[1]?worthOf(x)>worthOf(b):rung&&x.c[1]===rung)b=x;return b};
const start=(p,n,rnd)=>({v:p.v+1,round:p.v+1,n,score:p.score?.length?p.score:[],dealer:p.dealer==null?Math.floor(rnd()*n):p.next??(p.dealer+1)%n,trick:[],over:false});

/* ---- Rung for 4 (two teams) and Rung for 3 (everyone alone) ---- */
const rungGame=(n,first,target)=>{const sides=n===4?2:n,due=(g,i)=>g.k+1>=(n===4?13:17)||g.k+1>=first&&g.run===i,G={due,all:n===4?13:17,
 side:i=>i%sides,sides,first,target,
 /* the very first game: cards are turned up one by one, and whoever gets the first Jack is the dealer */
 toss(rnd){const d=mix(pack(),rnd),from=Math.floor(rnd()*n),k=d.findIndex(c=>c[0]==='J');return{from,cards:d.slice(0,k+1),dealer:(from+k)%n}},
 deal(p,rnd=Math.random){const toss=p.dealer==null?G.toss(rnd):null;let d=pack(),gone='';if(n===3){gone='2'+SUITS[Math.floor(rnd()*4)];d=without(d,[gone])}mix(d,rnd);
  const s=start(toss?{...p,dealer:0,next:toss.dealer}:p,n,rnd),each=d.length/n,caller=(s.dealer+1)%n;
  return{...s,toss,score:s.score.length===sides?s.score:Array(sides).fill(0),phase:'rung',caller,turn:caller,rung:'',gone,hands:Array.from({length:n},(_,i)=>d.slice(i*each,i*each+each)),got:Array(sides).fill(0),pile:0,k:0,run:-1,ace:-1,winner:-1,took:-1,won:-1}},
 choose(g,s){return g.phase==='rung'&&SUITS.includes(s)&&s?{...g,v:g.v+1,phase:'play',rung:s,turn:g.caller}:null},
 full:g=>g.trick.length===n,
 /* Ace over Ace: whoever is senior with an Ace and could pick up the sars now plays a second Ace as a two. Before sars can be picked, an Ace is just an Ace */
 laid:(g,i,c)=>c[0]==='A'&&g.ace===i&&g.k+1>=first?{s:i,c,low:true}:{s:i,c},
 legal(g,i){const h=g.hands[i],t=g.trick;if(!t.length||t.length===n)return h;const f=h.filter(c=>c[1]===t[0].c[1]);return f.length?f:h},
 play(g,i,c){if(g.phase!=='play'||g.turn!==i||!G.legal(g,i).includes(c))return null;
  const x={...g,v:g.v+1,hands:g.hands.map((h,j)=>j===i?without(h,[c]):h),trick:[...(g.trick.length===n?[]:g.trick),G.laid(g,i,c)],got:[...g.got],score:[...g.score],winner:-1,took:-1,turn:(i+1)%n};
  if(x.trick.length<n)return x;
  const w=high(x.trick,g.rung).s,last=!x.hands[w].length,ace=x.trick.find(t=>t.s===w).c[0]==='A',/* sars are never picked up with an Ace; only the last sar has no such rule */take=due(g,w)&&(last||!ace);x.ace=ace?w:-1;x.winner=x.turn=w;x.k++;x.pile++;x.run=w;
  /* the pile goes to a player who wins two sars in a row, from the 5th sar on (7th for three players); then a new pair is needed. The last sar takes what is left */
  if(take){x.run=-1;x.took=w%sides;x.got[w%sides]+=x.pile;x.taken=x.pile;x.pile=0}
  const best=Math.max(...x.got);
  /* every sar is played */
  if(last){const top=x.got.map((v,j)=>v===best?j:-1).filter(j=>j>=0);x.phase='over';x.won=top.length===1?top[0]:-1;if(x.won>=0)x.score[x.won]++;x.next=(g.dealer+1)%n;
   /* the losers deal next. Teams: the dealer again, or the one who chose the rung if his side lost; with no sar at all, that player's partner. GC: the side that did not choose the rung takes every sar */
   if(n===4){const c=g.caller%2,l=1-x.won,one=l===c?g.caller:g.dealer;x.gc=l===c&&!x.got[l]?c:-1;x.next=x.got[l]?one:(one+2)%4}
   else{const least=Math.min(...x.got);x.next=[1,2,3].map(k=>(g.dealer+k)%n).find(j=>x.got[j]===least)}}
  return x},
 bot(g){const i=g.turn;
  if(g.phase==='rung'){const h=g.hands[i].slice(0,5);let b='S',m=-1;for(const s of SUITS){const v=h.filter(c=>c[1]===s).reduce((a,c)=>a+8+V(c),0);if(v>m){m=v;b=s}}return G.choose(g,b)}
  const r=g.rung,last13=g.k+1===G.all,pick=due(g,i)&&!last13,cost=c=>worthOf(G.laid(g,i,c))+(c[1]===r?20:0),risk=g.run>=0&&g.run%sides!==i%sides&&due(g,g.run),L=[...G.legal(g,i)].sort((a,b)=>cost(a)-cost(b)||(a<b?-1:1)),t=g.trick,low=L[0];
  if(!t.length||t.length===n){const again=due(g,i),ace=(g.ace!==i||g.k+1<first)&&!pick&&L.find(c=>c[0]==='A'&&c[1]!==r),strong=L.filter(c=>c[0]!=='A');return G.play(g,i,ace||(again&&strong.length?strong.at(-1):L.filter(c=>c[1]===r).length>=6?L.at(-1):low))}
  const b=high(t,r),mate=b.s%sides===i%sides,last=t.length===n-1;
  if(mate&&!(due(g,i)&&!due(g,b.s)&&g.pile>3)&&(last||worthOf(b)>=10||b.c[1]===r))return G.play(g,i,low);
  const all=L.filter(c=>high([...t,G.laid(g,i,c)],r).s===i),plain=all.filter(c=>c[0]!=='A'),w=pick&&plain.length?plain:all;
  return G.play(g,i,!w.length?low:last||w[0][1]===r?w[0]:risk||V(w.at(-1))>=9?w.at(-1):low)}};
 return G};

/* ---- Thulla: get rid of your cards, the last one holding any loses ---- */
const Thulla={side:i=>i,
 deal(p,rnd=Math.random,n){const d=mix(pack(),rnd),s=start(p,n,rnd),hands=Array.from({length:n},()=>[]);d.forEach((c,k)=>hands[(s.dealer+1+k)%n].push(c));
  const t=hands.findIndex(h=>h.includes('AS'));return{...s,score:s.score.length===n?s.score:Array(n).fill(0),phase:'play',hands,turn:t,mask:p.loser??-1,first:true,done:false,need:n,waste:0,out:[],pickup:-1,winner:-1,k:0,loser:-1}},
 full:g=>g.done,
 legal(g,i){const h=g.hands[i],t=g.done?[]:g.trick;if(!t.length)return g.first?['AS']:h;const f=h.filter(c=>c[1]===t[0].c[1]);return f.length?f:h},
 play(g,i,c){if(g.phase!=='play'||g.turn!==i||!Thulla.legal(g,i).includes(c))return null;const n=g.n,fresh=g.done||!g.trick.length;
  const x={...g,v:g.v+1,done:false,need:fresh?g.hands.filter(h=>h.length).length:g.need,hands:g.hands.map((h,j)=>j===i?without(h,[c]):h),trick:[...(fresh?[]:g.trick),{s:i,c}],out:[...g.out],score:[...g.score],pickup:-1,winner:-1};
  const off=c[1]!==x.trick[0].c[1],hit=off&&!g.first,end=hit||x.trick.length===x.need;
  if(!end){let j=(i+1)%n;while(!x.hands[j].length||x.trick.some(t=>t.s===j))j=(j+1)%n;x.turn=j;return x}
  const w=high(x.trick).s,cards=x.trick.map(t=>t.c);x.done=true;x.winner=w;x.k++;x.first=false;
  if(hit){x.pickup=w;x.by=i;x.hands=x.hands.map((h,j)=>j===w?[...h,...cards]:h)}else x.waste+=cards.length;
  x.hands.forEach((h,j)=>{if(!h.length&&!x.out.includes(j))x.out.push(j)});
  const left=x.hands.map((h,j)=>h.length?j:-1).filter(j=>j>=0);x.turn=w;while(left.length&&!x.hands[x.turn].length)x.turn=(x.turn+1)%n;
  if(left.length<=1||x.k>=250){x.phase='over';x.loser=left.length?left.reduce((a,j)=>x.hands[j].length>x.hands[a].length?j:a):-1;if(x.loser>=0)x.score[x.loser]++;x.next=x.loser>=0?x.loser:(g.dealer+1)%n}
  return x},
 bot(g){const i=g.turn,L=[...Thulla.legal(g,i)].sort((a,b)=>V(a)-V(b)||(a<b?-1:1)),t=g.done?[]:g.trick;
  if(!t.length){const len=s=>g.hands[i].filter(c=>c[1]===s).length;return Thulla.play(g,i,L.reduce((a,c)=>V(c)*2+len(c[1])<V(a)*2+len(a[1])?c:a))}
  if(L[0][1]!==t[0].c[1])return Thulla.play(g,i,L.at(-1));
  const top=V(high(t).c),under=L.filter(c=>V(c)<top),last=t.length===g.need-1;
  return Thulla.play(g,i,g.first||last?L.at(-1):under.length?under.at(-1):L[0])}};

/* ---- Bluff ---- */
const Bluff={side:i=>i,
 deal(p,rnd=Math.random,n){const d=mix(pack(),rnd),s=start(p,n,rnd),hands=Array.from({length:n},()=>[]);d.forEach((c,k)=>hands[(s.dealer+1+k)%n].push(c));
  return{...s,score:s.score.length===n?s.score:Array(n).fill(0),phase:'play',hands,turn:(s.dealer+1)%n,rank:'',pile:[],last:null,reveal:null,waste:0,k:0,won:-1}},
 full:()=>false,
 least:(g,i)=>g.hands[i].length===1?1:2, /* two cards or more each time; only a last single card may go alone */
 /* a player with no cards left wins as soon as the next player moves on without calling */
 win(g,w){const x={...g,phase:'over',won:w,score:[...g.score],next:(g.dealer+1)%g.n};x.score[w]++;return x},
 settle(g){return g.last&&!g.hands[g.last.s].length?Bluff.win({...g,v:g.v+1,reveal:null},g.last.s):null},
 play(g,i,cards,rank){if(g.phase!=='play'||g.turn!==i||!Array.isArray(cards)||cards.length<Bluff.least(g,i)||cards.length>4||new Set(cards).size!==cards.length||!cards.every(c=>g.hands[i].includes(c)))return null;
  const r=g.rank||rank;if(!r||r.length!==1||!R13.includes(r))return null;const done=Bluff.settle(g);if(done)return done;
  return Bluff.cap({...g,v:g.v+1,k:g.k+1,rank:r,hands:g.hands.map((h,j)=>j===i?without(h,cards):h),pile:[...g.pile,...cards],last:{s:i,cards,id:g.v+1},reveal:null,turn:(i+1)%g.n})},
 pass(g,i){if(g.phase!=='play'||g.turn!==i||!g.rank||!g.last)return null;const done=Bluff.settle(g);if(done)return done;
  const x={...g,v:g.v+1,k:g.k+1,reveal:null,turn:(i+1)%g.n};if(x.turn===g.last.s){x.waste+=g.pile.length;x.pile=[];x.rank='';x.last=null}return Bluff.cap(x)},
 call(g,i){if(g.phase!=='play'||!g.last||g.last.s===i||!(i>=0))return null;const{s,cards}=g.last,truth=cards.every(c=>c[0]===g.rank),pays=truth?i:s;
  const x={...g,v:g.v+1,k:g.k+1,hands:g.hands.map((h,j)=>j===pays?[...h,...g.pile]:h),reveal:{by:i,s,cards,rank:g.rank,truth,n:g.pile.length},pile:[],last:null,rank:'',turn:truth?s:i};
  return truth&&!x.hands[s].length?Bluff.win(x,s):x},
 cap(x){return x.k<900?x:Bluff.win(x,x.hands.reduce((a,h,j)=>h.length<x.hands[a].length?j:a,0))},
 bot(g){const i=g.turn,h=g.hands[i],l=g.last,by=r=>h.filter(c=>c[0]===r);
  if(l){const mine=by(g.rank).length,left=g.hands[l.s].length,p=mine+l.cards.length>4?1:left===0?.8:l.cards.length===4?.4:l.cards.length===3?.24:.13;if(dice(g,1)<p)return Bluff.call(g,i)}
  if(!g.rank){const best=[...R13].map(r=>by(r)).filter(c=>c.length).sort((a,b)=>b.length-a.length||V(a[0])-V(b[0]))[0];
   const extra=best.length<2||dice(g,2)<.25&&h.length>best.length+2?h.filter(c=>!best.includes(c)).slice(0,Math.min(1,4-best.length)):[];return Bluff.play(g,i,[...best,...extra],best[0][0])}
  const mine=by(g.rank);if(mine.length>=Bluff.least(g,i))return Bluff.play(g,i,mine);
  if(mine.length&&dice(g,3)<.6)return Bluff.play(g,i,[mine[0],[...h].filter(c=>c!==mine[0]).sort((a,b)=>by(a[0]).length-by(b[0]).length||(a<b?-1:1))[0]]);
  return dice(g,3)<.38?Bluff.play(g,i,[...h].sort((a,b)=>by(a[0]).length-by(b[0]).length||(a<b?-1:1)).slice(0,dice(g,4)<.2?3:2)):Bluff.pass(g,i)}};

const next=g=>g.next??(g.dealer+1)%g.n;
const GAMES={
 r:{name:'Rung',size:[4],what:'Two teams of two, 13 cards each',E:rungGame(4,5,7),rules:['Four players in two teams, sitting opposite. Everyone gets 13 cards.','The player on the dealer\'s right chooses the rung from their first five cards, then leads.','Follow suit if you can. The highest rung wins the sar; with no rung, the highest card of the suit led.','Sars pile up in the middle. To collect them, the same player must win two sars in a row; otherwise they stay on the table.','Sars cannot be picked up with an Ace. If your second win in a row is with an Ace, the sars stay, and you can pick them up by winning the next one with another card.','Ace over Ace: if you are senior with an Ace and play an Ace again to pick up the sars, that Ace counts as a two. Before sars can be picked up, an Ace keeps its full value.','Collecting starts from the 5th sar. After someone collects, a new pair of wins is needed. The last sar takes whatever is left, even with an Ace.','All 13 sars are played. The team with more sars wins the round.','GC: if the team that did not choose the rung takes all 13 sars, it is GC to the other team.','First game: cards are turned up one by one, and whoever gets the first Jack deals.','After that the losing team deals: the same dealer again, or the player who chose the rung if his team lost. If the losing team has no sar at all, that player\'s partner deals.']},
 t:{name:'Rung for 3',size:[3],what:'Everyone for themselves, 17 cards each',E:rungGame(3,7,9),rules:['Three players, everyone alone. One of the twos is taken out, so everyone gets 17 cards.','The player on the dealer\'s right chooses the rung from their first five cards, then leads.','Follow suit if you can. The highest rung wins the sar; with no rung, the highest card of the suit led.','Sars pile up in the middle. To collect them, the same player must win two sars in a row; otherwise they stay on the table.','Sars cannot be picked up with an Ace. If your second win in a row is with an Ace, the sars stay, and you can pick them up by winning the next one with another card.','Ace over Ace: if you are senior with an Ace and play an Ace again to pick up the sars, that Ace counts as a two. Before sars can be picked up, an Ace keeps its full value.','Collecting starts from the 7th sar. After someone collects, a new pair of wins is needed. The last sar takes whatever is left, even with an Ace.','All 17 sars are played. The player with the most sars wins the round.','In the first game, whoever gets the first Jack deals. After that, the player with the fewest sars deals.']},
 h:{name:'Thulla',size:[3,4,5,6],what:'Get rid of your cards, the last one loses',E:Thulla,rules:['All 52 cards are dealt. The Ace of spades starts.','Follow suit if you can. If everyone follows, the cards are thrown away and the highest card leads next.','If you have none of that suit, throw any card: that is a thulla. The turn stops, and whoever played the highest card of the suit led picks up all the cards and leads.','Nobody picks up in the very first turn.','Run out of cards and you are safe. The last player still holding cards loses and wears the mask.']},
 b:{name:'Bluff',size:[3,4,5,6],what:'Lie about your cards, or catch a liar',E:Bluff,rules:['All 52 cards are dealt. The first player puts down two to four cards, face down, and says what they are. A single card is allowed only when it is your last one.','In turn, others add two to four cards and claim the same rank, or pass. The claim can be a lie.','Anyone can call bluff on the last cards until the next player moves.','If it was a lie, the liar picks up the pile and the caller starts. If it was true, the caller picks it up and that player starts.','If everyone passes, the pile is thrown away and the last player to put cards down starts again.','The first to finish their cards wins, unless their last claim is caught as a bluff.']}};
/* ---- The Last Card: match the suit or the number; first to finish wins ---- */
const LastCard={side:i=>i,HAND:7,full:()=>false,
 deal(p,rnd=Math.random,n){const s=start(p,n,rnd),d=mix(pack(),rnd),hands=Array.from({length:n},()=>[]);for(let k=0;k<n*LastCard.HAND;k++)hands[(s.dealer+1+k)%n].push(d.pop());
  /* the card turned up is never a special one */
  let j=d.length-1;while('A28'.includes(d[j][0]))j--;const top=d.splice(j,1)[0];return{...s,score:s.score.length===n?s.score:Array(n).fill(0),phase:'play',hands,stock:d,heap:[top],suit:top[1],need:0,drew:false,one:-1,last:{s:-1,k:'start'},turn:(s.dealer+1)%n,won:-1}},
 fits:(g,c)=>g.need?c[0]==='2':c[0]==='A'||c[1]===g.suit||c[0]===g.heap.at(-1)[0],
 legal:(g,i)=>g.hands[i].filter(c=>LastCard.fits(g,c)),
 copy:g=>({...g,v:g.v+1,hands:g.hands.map(h=>[...h]),stock:[...g.stock],heap:[...g.heap],score:[...g.score]}),
 /* take k cards; when the deck is finished, the played cards are mixed and used again */
 take(x,i,k){let t=0;for(;t<k;t++){if(!x.stock.length){if(x.heap.length<2)break;const top=x.heap.pop();x.stock=mix(x.heap,Math.random);x.heap=[top]}x.hands[i].push(x.stock.pop())}return t},
 /* somebody went down to one card, did not say so, and the other player has moved on: two cards more */
 slip(x,by){if(x.one<0||x.one===by)return 0;const w=x.one;x.one=-1;return{s:w,n:LastCard.take(x,w,2)}},
 play(g,i,c,suit){if(g.phase!=='play'||g.turn!==i||!g.hands[i].includes(c)||!LastCard.fits(g,c)||c[0]==='A'&&g.hands[i].length>1&&!SUITS.includes(suit||'-'))return null;
  const x=LastCard.copy(g),caught=LastCard.slip(x,i),quiet=x.one===i;x.hands[i]=without(x.hands[i],[c]);x.heap.push(c);x.suit=c[0]==='A'?suit||c[1]:c[1];x.need=c[0]==='2'?g.need+2:0;x.drew=false;x.last={s:i,k:'play',c,caught};x.turn=c[0]==='8'?i:(i+1)%g.n;
  if(!x.hands[i].length){if(quiet){x.one=-1;x.last.caught={s:i,n:LastCard.take(x,i,2)};return x}x.phase='over';x.won=i;x.need=0;x.score[i]++;x.next=i;return x}
  x.one=x.hands[i].length===1?i:-1;return x},
 draw(g,i){if(g.phase!=='play'||g.turn!==i||g.drew)return null;const x=LastCard.copy(g),caught=LastCard.slip(x,i);if(x.one===i)x.one=-1;
  if(g.need){const n=LastCard.take(x,i,g.need);x.need=0;x.last={s:i,k:'pick',n,caught};x.turn=(i+1)%g.n;return x}
  const n=LastCard.take(x,i,1);x.last={s:i,k:'draw',n,caught};x.drew=LastCard.legal(x,i).length>0;if(!x.drew)x.turn=(i+1)%g.n;return x},
 pass(g,i){return g.phase==='play'&&g.turn===i&&g.drew?{...g,v:g.v+1,drew:false,turn:(i+1)%g.n,last:{s:i,k:'pass'}}:null},
 say(g,i){return g.phase==='play'&&g.one===i?{...g,v:g.v+1,one:-1,last:{s:i,k:'say'}}:null},
 bot(g){const i=g.turn,h=g.hands[i],L=LastCard.legal(g,i);if(g.one===i)return LastCard.say(g,i);if(!L.length)return g.drew?LastCard.pass(g,i):LastCard.draw(g,i);
  const many=s=>h.filter(c=>c[1]===s&&c[0]!=='A').length,best=[...SUITS].reduce((a,s)=>many(s)>many(a)?s:a),foe=g.hands[(i+1)%g.n].length,worth=c=>c[0]==='A'?-6+(foe<3?4:0):(c[0]==='2'?foe<4?12:1:c[0]==='8'?5:3)+many(c[1])+V(c)/20;
  const x=LastCard.play(g,i,L.reduce((a,c)=>worth(c)>worth(a)?c:a),best);/* bots call it at once, and now and then forget */if(x&&x.one===i&&dice(g,6)<.92){x.one=-1;x.last.said=true}return x}};
GAMES.k={name:'The Last Card',size:[2],what:'Match suit or number, finish your cards first',E:LastCard,rules:['Two players get seven cards each. One card is turned up in the middle.','On your turn, play one card of the same suit or the same number as the card in the middle.','If you have nothing to play, take one card from the deck. If a card now fits you may play it; otherwise the turn passes.','Two: the other player picks up two cards and misses the turn, unless they also play a two. Then it comes back as four, then six, and so on.','Eight: the other player misses a turn, so you play again.','Ace: play it on anything except a two that must be answered, and choose the suit.','When you have one card left, tap "Last card!" before the other player moves. If you forget, you pick up two cards.','The first to finish all their cards wins. The loser starts the next game.']};
/* Board games: their engines are in boards.js, loaded only on the table page */
Object.assign(GAMES,{
 l:{name:'Ludo',size:[2,3,4],what:'One dice or two, alone or in pairs',board:true,rules:['Two to four players, four pieces each. Before starting, choose one dice or two, and with four players, everyone alone or in pairs. Partners sit in opposite corners.','Roll a six to bring a piece out. Pieces go round the board clockwise, then up their own coloured lane. You need the exact number to get home, and also to reach the end of the circle while your lane is locked.','Land on another player\'s piece to send it back. Two pieces together are not safe: both go back, but they come out together with one six.','You must kill at least once before your pieces can enter your coloured lane. Until then the lane is locked, and your pieces wait at the end of the circle. After your first kill, your home gets the Killer tag. If opponents kill you and all four of your pieces are back at the start, you lose the tag and must kill again.','If you can kill and you move something else, the piece that could have killed goes back. With two dice, this counts for each number. Killing comes before finishing: if a piece could have killed and you bring it home instead, it goes back to the start.','Nobody can be sent back from the coloured starting squares and the coloured stars.','You roll again after a six with one dice, and after sending a piece back. Bringing a piece home does not give another roll. With one dice, three sixes in a row lose the turn.','With two dice, use each number on any piece, in any order. If both dice are six, you roll again before moving, and then use all four numbers. Two more sixes, and you roll once more and use all six numbers, and so on. If your last piece goes home, the numbers left over are not used. If you have only one piece that can move, whether it is your last piece or the others are still waiting to come out, both numbers together must fit in the steps left to home. If they are more, it stays where it is. When all the pieces you still have to bring home are in your coloured lane, you roll only one dice.','In pairs, partners never send each other back. When all your pieces are home, a six on any dice makes you the helping hand, and your home gets the Helping Hand tag. From your next roll, your numbers move your partner\'s pieces. The pair wins when all eight are home.','Alone, the first to bring all four pieces home wins.','If the winners are home and another side has not killed even once, that is a big loss, and those players wear the mask. If nobody has killed and nobody can move, the game is a draw.']},
 x:{name:'Tic Tac Toe',size:[2],what:'Three in a row wins',board:true,rules:['Two players take turns to mark a square: one plays crosses, the other circles.','Three in a row, across, down or corner to corner, wins. If the board fills up, it is a draw.','Crosses start, and the players swap every game.']},
 c:{name:'Chess',size:[2],what:'The full game, with all the usual rules',board:true,idle:60000,rules:['The full rules: castling, en passant and promotion all work, and only legal moves are allowed.','Tap a piece to see where it can go, then tap the square.','Checkmate wins. It is a draw by stalemate, by the same position three times, by fifty moves without a capture or pawn move, or if both agree.','Before starting, choose no timer or a 10 minute game. In a 10 minute game each player has 5 minutes for all their moves. The clock runs on your turn, and whoever runs out of time loses. It is a draw if the other player has only a king left.','White moves first, and the players swap colours every game.']}});
/* A table's code says which game it is and how many chairs it has, so a link is enough to open the right table. */
const GAME6={name:'6 Baaz',size:[6],what:'Two teams of three, with challenges and bital',rules:["Two teams of three, sitting alternately. The four twos are out, and all eight cards are dealt to everyone at the start.", "In the first round, whoever holds the Jack of diamonds is the sixth player, the dealer. The player on their right is asked first.", "Starting on the dealer's right, each player looks at all eight of their cards and either chooses the rung or passes.", "If a player chooses, their team needs six sars and the other team needs three. The round is worth 6 points.", "Players still to be asked can challenge that choice by naming their own rung for seven sars. The other team then needs only two, and the round is worth 7 points.", "If the first five players pass, the sixth, the dealer, must choose. Then their team needs five sars, the other team four, and the round is worth 10 points.", "Points count against you. A win first takes its points off your own team's score, and whatever is left is added to the losing team.", "The player who chose the rung leads. The first sar can't be led with a rung card, unless rung is all they have. Play goes to the right.", "Follow suit if you can. If you can't, play a rung or any other card. The highest rung wins the sar; with no rung, the highest card of the suit led. The winner leads next.", "At any time during a round, anyone on the team against the player who chose the rung can challenge once for double points. That player accepts or rejects. If accepted, the round is worth double. If rejected, the challenging team wins the round straight away. This can't be done when the sixth player had to choose.", "The same player keeps dealing until the losing points shift to the other team. Then the deal moves one seat to the right.", "Only the next dealer gets the button to deal the next round. A bot deals by itself.", "If a player does nothing for 30 seconds on their turn, or when it is their deal, a bot plays for them until they come back and tap the screen. New players can take any bot's seat during a game, and everyone else can watch.", "When a team's losing points reach 42, that team gets a bital. The dealer wears the ugly mask until the next bital. Their next teammate deals, and the score starts again from zero."]};
function tableOf(code){const m=/^z([rthbklxc])([2-6])[a-z0-9]{13}$/.exec(code);if(m&&GAMES[m[1]].size.includes(+m[2]))return{key:m[1],n:+m[2],...GAMES[m[1]]};return/^[a-z0-9]{10,40}$/.test(code)&&!/^z[rthbklxc]\d.{13}$/.test(code)?{key:'6',n:6,...GAME6}:null}
function newCode(key,n){const r=k=>[...crypto.getRandomValues(new Uint8Array(k))].map(x=>'abcdefghjkmnpqrstuvwxyz23456789'[x%31]).join('');return key==='6'?r(14):'z'+key+n+r(13)}
