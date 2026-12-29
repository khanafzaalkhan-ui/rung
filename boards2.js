/* More board games: Snakes and Ladders, Four in a Row, Draughts and Barah Goti. Same shape as in boards.js. */

/* ---- Snakes and Ladders ---- */
const LADDERS={3:22,8:30,20:41,28:55,36:57,50:72,63:84,71:91},SNAKES={17:5,34:12,47:26,62:38,78:54,88:65,95:73,98:60},SCOL=['#f5b921','#2fa866','#e0573f','#3480d6','#8b4fc0','#e36fa6'];
const Snakes={side:i=>i,full:()=>false,
 deal(p,rnd=Math.random,n){const s=fresh2(p,n,rnd);return{...s,turn:s.dealer,pos:Array(n).fill(1),sixes:0,shown:null}},
 roll(g,i,d){if(g.phase!=='play'||g.turn!==i||!(d>=1&&d<=6)||d%1)return null;const from=g.pos[i],six=d===6?g.sixes+1:0,x={...g,v:g.v+1,pos:[...g.pos],sixes:six};
  /* three sixes in a row: the third one does not count and the turn is lost */
  if(six===3){x.sixes=0;x.turn=(i+1)%g.n;x.shown={s:i,d,from,land:from,to:from,out:'three'};return x}
  const land=from+d>100?from:from+d,to=LADDERS[land]||SNAKES[land]||land;x.pos[i]=to;x.shown={s:i,d,from,land,to,out:from+d>100?'over':to>land?'up':to<land?'down':''};
  if(to===100)return finish(x,i,'');if(d!==6){x.sixes=0;x.turn=(i+1)%g.n}return x},
 bot:g=>Snakes.roll(g,g.turn,1+Math.floor(dice(g,5)*6))};
const SnakesView={hue:i=>SCOL[i],
 at(k){const r=Math.floor((k-1)/10),c=(k-1)%10;return[(r%2?9-c:c)+.5,9-r+.5]},
 snake(a,b,k){const[x,y]=this.at(a),[u,v]=this.at(b),dx=u-x,dy=v-y,L=Math.hypot(dx,dy),nx=-dy/L,ny=dx/L,n=Math.max(2,Math.round(L/1.3)),c=['#2f9e5f','#d9572f','#7a4fc0','#1f86a8'][k%4];let d=`M${x} ${y}`;for(let j=1;j<=n;j++){const s=j%2?.42:-.42,q=(j-.5)/n,e=j/n;d+=`Q${(x+dx*q+nx*s).toFixed(2)} ${(y+dy*q+ny*s).toFixed(2)} ${(x+dx*e).toFixed(2)} ${(y+dy*e).toFixed(2)}`}
  return`<g fill="none" stroke-linecap="round" opacity=".93"><path d="${d}" stroke="#2b2118" stroke-width=".36"/><path d="${d}" stroke="${c}" stroke-width=".26"/><path d="${d}" stroke="#fff6" stroke-width=".07" stroke-dasharray=".02 .22"/></g><circle cx="${x}" cy="${y}" r=".25" fill="${c}" stroke="#2b2118" stroke-width=".05"/><circle cx="${x-.09}" cy="${y-.06}" r=".06" fill="#fff"/><circle cx="${x+.09}" cy="${y-.06}" r=".06" fill="#fff"/><circle cx="${x-.09}" cy="${y-.06}" r=".03"/><circle cx="${x+.09}" cy="${y-.06}" r=".03"/>`},
 ladder(a,b){const[x,y]=this.at(a),[u,v]=this.at(b),dx=u-x,dy=v-y,L=Math.hypot(dx,dy),nx=-dy/L*.19,ny=dx/L*.19,n=Math.round(L/.45);let r='';for(let j=1;j<n;j++){const e=j/n;r+=`M${(x+dx*e+nx).toFixed(2)} ${(y+dy*e+ny).toFixed(2)}L${(x+dx*e-nx).toFixed(2)} ${(y+dy*e-ny).toFixed(2)}`}return`<g fill="none" stroke-linecap="round" opacity=".95"><path d="${r}" stroke="#8a4b1c" stroke-width=".1"/><path d="M${x+nx} ${y+ny}L${u+nx} ${v+ny}M${x-nx} ${y-ny}L${u-nx} ${v-ny}" stroke="#b86a2a" stroke-width=".13"/></g>`},
 back:'',
 view(g,c){if(!this.back){const T=['#fff3d6','#ffe0a3','#cfeee6','#ffd3c4'];let s='';for(let k=1;k<=100;k++){const[x,y]=this.at(k);s+=`<rect x="${x-.5}" y="${y-.5}" width="1" height="1" fill="${k===100?'#ffc94d':T[(k*7+Math.floor((k-1)/10)*3)%4]}" stroke="#b99b63" stroke-width=".025"/><text x="${x-.44}" y="${y-.2}" font-size=".25" fill="#6b5236" font-weight="600">${k}</text>`}
   for(const a in LADDERS)s+=this.ladder(+a,LADDERS[a]);let k=0;for(const a in SNAKES)s+=this.snake(+a,SNAKES[a],k++);const[x,y]=this.at(100);this.back=s+`<path transform="translate(${x+.08} ${y+.08}) scale(.3)" d="M0-1l.3.7.75.06-.57.5.18.74L0 .6l-.66.4.18-.74-.57-.5.75-.06z" fill="#c8202f"/>`}
  let s=this.back;const h=g.shown,here={};g.pos.forEach((p,i)=>(here[p]=here[p]||[]).push(i));
  for(let i=0;i<g.n;i++){let[x,y]=this.at(g.pos[i]);const L=here[g.pos[i]];if(L.length>1){const a=L.indexOf(i)*2*Math.PI/L.length+.5;x+=Math.cos(a)*.22;y+=Math.sin(a)*.22}const mv=c.fresh&&h&&h.s===i&&h.from!==h.to;let st='';if(mv){const[a,b]=this.at(h.from),[e,f]=this.at(h.land);st=`style="--ax:${(a-x).toFixed(2)}px;--ay:${(b-y).toFixed(2)}px;--bx:${(e-x).toFixed(2)}px;--by:${(f-y).toFixed(2)}px"`}
   const r=L.length>1?.23:.31;s+=`<g transform="translate(${x.toFixed(2)} ${y.toFixed(2)})"><g class="${mv?h.land===h.to?'hop1':'hop2':''}" ${st}><ellipse cy="${r*.4}" rx="${r}" ry="${r*.9}" fill="#0004"/><circle r="${r}" fill="${SCOL[i]}" stroke="#2b2118" stroke-width=".06"/><circle cx="${-r*.3}" cy="${-r*.35}" r="${r*.28}" fill="#fff" opacity=".8"/></g></g>`}
  return`<svg class="ludo" viewBox="0 0 10 10" role="img" aria-label="Snakes and ladders board">${s}</svg>`},
 sub:(g,i)=>'On '+g.pos[i],
 hud(g,c){const h=g.shown,mine=h&&h.s===c.m,who=h?c.nm(h.s):'',col=SCOL[g.turn],say=!h?'':h.out==='three'?`Three sixes! ${c.are(h.s,'lose','loses')} the turn. `:h.out==='up'?`${c.are(h.s,'climb','climbs')} a ladder to ${h.to}! `:h.out==='down'?`A snake! ${c.are(h.s,'slide','slides')} down to ${h.to}. `:h.out==='over'?`${who} rolled ${h.d}, but only ${100-h.from} step${100-h.from===1?' is':'s are'} left. `:mine?'':`${who} rolled ${h.d}. `;
  const die=h?`<span>${dieSvg(h.d,SCOL[h.s],c.fresh?'rollin':'')}</span>`:'';
  return c.my?{st:say+(g.sixes?'A six! Roll again.':'Your turn. Roll the dice.'),act:die+`<button class="rollbtn" data-go="roll">${dieSvg(0,col)}Roll</button>`}:{st:say+`Waiting for ${c.nm(g.turn)}`,act:die}},
 end:(g,c)=>`${c.are(g.won,'reach','reaches')} 100 and ${g.won===c.m?'win':'wins'}!`,
 tap(k,g,m,go){if(k==='roll')go(x=>x.turn===m&&x.v===g.v,x=>Snakes.roll(x,m,1+crypto.getRandomValues(new Uint32Array(1))[0]%6))},
 talk:g=>!g.shown?null:g.shown.out==='up'?[g.shown.s,'ladder']:g.shown.out==='down'?[g.shown.s,'snake']:null};

/* ---- Four in a Row ---- */
const FOURS=(()=>{const L=[];for(let r=0;r<6;r++)for(let c=0;c<7;c++)for(const[a,b]of[[0,1],[1,0],[1,1],[1,-1]]){const l=[0,1,2,3].map(k=>[r+a*k,c+b*k]);if(l.every(([y,x])=>y>=0&&y<6&&x>=0&&x<7))L.push(l.map(([y,x])=>y*7+x))}return L})();
const Four={side:i=>i,full:()=>false,
 deal(p,rnd=Math.random){const s=fresh2(p,2,rnd);return{...s,board:Array(42).fill(-1),turn:s.dealer,line:null,last:-1}},
 spot:(b,c)=>{for(let r=5;r>=0;r--)if(b[r*7+c]<0)return r*7+c;return-1},
 won:(b,k)=>FOURS.find(l=>l.includes(k)&&l.every(j=>b[j]===b[k])),
 put(g,i,c){if(g.phase!=='play'||g.turn!==i||!(c>=0&&c<7)||c%1)return null;const k=Four.spot(g.board,c);if(k<0)return null;const x={...g,v:g.v+1,board:g.board.map((b,j)=>j===k?i:b),turn:1-i,last:k};x.line=Four.won(x.board,k)||null;return x.line?finish(x,i,''):x.board.includes(-1)?x:finish(x,-1,'draw')},
 worth(b,i){let v=0;for(const l of FOURS){let a=0,e=0;for(const k of l)b[k]===i?a++:b[k]>=0&&e++;if(!e)v+=[0,1,5,22][a]||0;if(!a)v-=[0,1,5,26][e]||0}return v},
 look(b,me,turn,d,al,be){if(!d||!b.includes(-1))return Four.worth(b,me);let best=turn===me?-1e9:1e9;for(const c of[3,2,4,1,5,0,6]){const k=Four.spot(b,c);if(k<0)continue;b[k]=turn;const v=Four.won(b,k)?(turn===me?1e6+d:-1e6-d):Four.look(b,me,1-turn,d-1,al,be);b[k]=-1;if(turn===me){if(v>best)best=v;if(v>al)al=v}else{if(v<best)best=v;if(v<be)be=v}if(al>=be)break}return best},
 /* now and then it thinks less far, so it can be beaten */
 bot(g){const i=g.turn,b=[...g.board],d=dice(g,1)<.3?1:3;let best=-1,top=-1e12;for(const c of[3,2,4,1,5,0,6]){const k=Four.spot(b,c);if(k<0)continue;b[k]=i;const v=(Four.won(b,k)?1e7:Four.look(b,i,1-i,d,-1e12,1e12))+dice(g,c+3)*4;b[k]=-1;if(v>top){top=v;best=c}}return Four.put(g,i,best)}};
const FCOL=['#ffc94d','#e0573f'];
const FourView={hue:i=>FCOL[i],
 view(g,c){let s='<rect x=".05" y=".55" width="6.900" height="5.950" rx=".35" fill="#17696a" stroke="#0f4a4b" stroke-width=".08"/>';
  for(let k=0;k<42;k++){const x=k%7+.5,y=Math.floor(k/7)*.96+1.12,b=g.board[k],nw=c.fresh&&k===g.last;s+=`<circle cx="${x}" cy="${y}" r=".4" fill="#0d3c3d"/>`;if(b>=0)s+=`<g class="${nw?'fall':''}" ${nw?`style="--dy:${-(y-.2)}px"`:''}><circle cx="${x}" cy="${y}" r=".39" fill="${FCOL[b]}" stroke="#2b2118" stroke-width=".04"/><circle cx="${x}" cy="${y}" r=".26" fill="none" stroke="#0003" stroke-width=".05"/></g>`;if(g.line?.includes(k))s+=`<circle class="ringed4" cx="${x}" cy="${y}" r=".39" fill="none" stroke="#fff" stroke-width=".1"/>`}
  for(let q=0;q<7;q++){const free=c.my&&g.board[q]<0;s+=`<g ${free?`data-cell="${q}" role="button" tabindex="0" class="can" aria-label="Column ${q+1}"`:''}><rect x="${q}" y="0" width="1" height="7" fill="transparent"/>${free?`<path d="M${q+.3} .16h.4l-.2.25z" fill="${FCOL[c.m]}" stroke="#2b2118" stroke-width=".04"/>`:''}</g>`}
  return`<svg class="ludo" viewBox="0 0 7 7" role="group" aria-label="Four in a Row board">${s}</svg>`},
 sub:(g,i)=>i?'Red':'Yellow',hud:(g,c)=>({st:c.my?'Your turn. Tap a column.':`Waiting for ${c.nm(g.turn)}`,act:''}),
 end:(g,c)=>g.won<0?'A draw!':`Four in a row! ${c.are(g.won,'win','wins')}!`,tap(k,g,m,go){go(x=>x.turn===m&&x.v===g.v,x=>Four.put(x,m,+k))}};

/* ---- Draughts and Barah Goti: b is a string of squares; a, b are the two sides' pieces, A, B their kings, . is empty. A move is {f,t,x}: from, to, and the square of the piece taken (-1: none) ---- */
const sideOf=c=>c==='.'?-1:c==='a'||c==='A'?0:1,setAt=(b,L)=>{const a=[...b];for(const[k,c]of L)a[k]=c;return a.join('')};
const jumper=E0=>{const E={side:i=>i,full:()=>false,
 deal(p,rnd=Math.random){const s=fresh2(p,2,rnd);return{...s,b:E0.start,turn:s.dealer,chain:-1,still:0,last:null}},
 /* what the player to move may do. chain: this piece has just taken one and may (Draughts: must) go on */
 moves(b,i,chain){const J=[],S=[];for(let k=0;k<b.length;k++)if(sideOf(b[k])===i&&(chain<0||chain===k))for(const[n,o]of E0.near(b,k)){if(b[n]==='.')S.push({f:k,t:n,x:-1});else if(sideOf(b[n])===1-i&&o>=0&&b[o]==='.')J.push({f:k,t:o,x:n})}return chain>=0?J:E0.must?J.length?J:S:[...J,...S]},
 after(b,i,m,chain){let nb=setAt(b,[[m.f,'.'],[m.t,b[m.f]],...(m.x>=0?[[m.x,'.']]:[])]),crowned=false;if(E0.king&&nb[m.t]===nb[m.t].toLowerCase()&&E0.king(m.t,i)){nb=setAt(nb,[[m.t,nb[m.t].toUpperCase()]]);crowned=true}const more=m.x>=0&&!crowned&&E.moves(nb,i,m.t).length>0;return{b:nb,turn:more?i:1-i,chain:more?m.t:-1,crowned}},
 count:(b,i)=>[...b].filter(c=>sideOf(c)===i).length,
 over(x){if(!E.moves(x.b,x.turn,x.chain).length)return finish(x,1-x.turn,E.count(x.b,x.turn)?'stuck':'taken');
  if(x.still>=E0.quiet){const a=E.count(x.b,0),b=E.count(x.b,1);return finish(x,E0.must||a===b?-1:a>b?0:1,'quiet')}return x},
 move(g,i,f,t){if(g.phase!=='play'||g.turn!==i)return null;const m=E.moves(g.b,i,g.chain).find(m=>m.f===f&&m.t===t);if(!m)return null;const r=E.after(g.b,i,m);
  return E.over({...g,v:g.v+1,past:m.x>=0?[]:[...(g.past||[]).slice(-13),g.b],b:r.b,turn:r.turn,chain:r.chain,still:m.x>=0||E0.king&&g.b[f]===g.b[f].toLowerCase()?0:g.still+1,last:{s:i,...m,c:g.b[m.x]||'',crowned:r.crowned}})},
 stop(g,i){return!E0.must&&g.phase==='play'&&g.turn===i&&g.chain>=0?E.over({...g,v:g.v+1,turn:1-i,chain:-1,last:{...g.last,x:-1,f:g.last.t}}):null},
 worth(b,i){let v=0;for(let k=0;k<b.length;k++){const s=sideOf(b[k]);if(s>=0)v+=(s===i?1:-1)*E0.value(b[k],k,s)}return v},
 /* with more pieces than the other side: go and find them */
 chase(b,i){const a=E.count(b,i),o=E.count(b,1-i);if(a===o||a+o>14)return 0;const s=a>o?i:1-i,A=[],O=[];for(let k=0;k<b.length;k++){const q=sideOf(b[k]);if(q>=0)(q===s?A:O).push([Math.floor(k/E0.wide),k%E0.wide])}let v=0;for(const[y,x]of O){const D=A.map(([r,c])=>Math.max(Math.abs(r-y),Math.abs(c-x))).sort((p,q)=>p-q);v+=(D[0]||0)*2+(D[1]??D[0]??0)*2+(D[2]??0)}return(s===i?-1:1)*v},
 look(b,turn,chain,me,d,al,be){const L=E.moves(b,turn,chain);if(!L.length)return turn===me?-1e5-d:1e5+d;if(d<=0&&chain<0)return E.worth(b,me)+E.chase(b,me);let best=turn===me?-1e9:1e9;for(const m of L){const r=E.after(b,turn,m),v=E.look(r.b,r.turn,r.chain,me,d-1,al,be);if(turn===me){if(v>best)best=v;if(v>al)al=v}else{if(v<best)best=v;if(v<be)be=v}if(al>=be)break}return best},
 bot(g){const i=g.turn,L=E.moves(g.b,i,g.chain);let best=L[0],top=-1e12;L.forEach((m,k)=>{const r=E.after(g.b,i,m),few=E.count(g.b,0)+E.count(g.b,1)<=8,v=E.look(r.b,r.turn,r.chain,i,few?E0.deep+1:dice(g,1)<.12?1:E0.deep,-1e12,1e12)+dice(g,k+3)*(few?2:8)-(g.past||[]).filter(q=>q===r.b).length*45;/* not back and forth */if(v>top){top=v;best=m}});return E.move(g,i,best.f,best.t)}};return E};
const Draughts=jumper({wide:8,deep:3,must:true,quiet:80,start:Array.from({length:64},(_,k)=>{const r=k>>3,c=k&7;return(r+c)%2?r<3?'b':r>4?'a':'.':'.'}).join(''),king:(k,i)=>(k>>3)===(i?7:0),
 near(b,k){const r=k>>3,c=k&7,p=b[k],L=[];for(const y of p==='a'?[-1]:p==='b'?[1]:[-1,1])for(const x of[-1,1]){const R=r+y,C=c+x;if(R<0||R>7||C<0||C>7)continue;const R2=R+y,C2=C+x;L.push([R*8+C,R2<0||R2>7||C2<0||C2>7?-1:R2*8+C2])}return L},
 value:(p,k,s)=>p===p.toUpperCase()?175:100+(s?k>>3:7-(k>>3))*3+((k&7)===0||(k&7)===7?2:0)});
const Goti=jumper({wide:5,deep:3,must:false,quiet:60,start:'bbbbb'+'bbbbb'+'bb.aa'+'aaaaa'+'aaaaa',king:null,
 near(b,k){const r=Math.floor(k/5),c=k%5,L=[];for(let y=-1;y<2;y++)for(let x=-1;x<2;x++){if(!y&&!x||y&&x&&(r+c)%2)continue;const R=r+y,C=c+x;if(R<0||R>4||C<0||C>4)continue;const R2=R+y,C2=C+x;L.push([R*5+C,R2<0||R2>4||C2<0||C2>4?-1:R2*5+C2])}return L},
 value:(p,k)=>100+(k%5===2&&k>4&&k<20?2:0)});
const DCOL=['#fff3da','#b3261e'];
const jumpView=(E,N8)=>({from:null,hue:i=>DCOL[i],
 ready(g,c){if(!c.my){this.from=null;return[]}const L=E.moves(g.b,c.m,g.chain);if(g.chain>=0)this.from=g.chain;else if(this.from!=null&&!L.some(m=>m.f===this.from))this.from=null;return L},
 view(g,c){const L=this.ready(g,c),flip=c.base===1,n=N8?8:5,W=N8?8:5,at=k=>{const q=flip?n*n-1-k:k;return[q%n+.5,Math.floor(q/n)+.5]},to=L.filter(m=>m.f===this.from).map(m=>m.t),l=g.last;let s='';
  if(N8)for(let k=0;k<64;k++){const[x,y]=at(k),dk=((k>>3)+(k&7))%2;s+=`<rect x="${x-.5}" y="${y-.5}" width="1" height="1" fill="${dk?l&&(l.f===k||l.t===k)?'#8a6a2c':'#7a4a28':'#f3dfb8'}"/>`}
  else{s='<rect width="5" height="5" fill="#e9cd95"/>';let d='';for(let r=0;r<5;r++)d+=`M.5 ${r+.5}h4M${r+.5} .5v4`;d+='M.5.5l4 4M4.500.5l-4 4M2.500.5l-2 2 2 2 2-2z';s+=`<path d="${d}" fill="none" stroke="#6b3d20" stroke-width=".07" stroke-linecap="round" stroke-linejoin="round"/>`;for(let k=0;k<25;k++){const[x,y]=at(k);s+=`<circle cx="${x}" cy="${y}" r=".09" fill="#6b3d20"/>`}}
  const r=N8?.39:.34;
  for(let k=0;k<n*n;k++){const p=g.b[k],[x,y]=at(k),i=sideOf(p),can=i>=0&&L.some(m=>m.f===k),go=to.includes(k);if(p==='.'){if(go)s+=`<g data-cell="${k}" role="button" tabindex="0" class="can" aria-label="Move here"><rect x="${x-.5}" y="${y-.5}" width="1" height="1" fill="transparent"/><circle class="ringed4" cx="${x}" cy="${y}" r=".19" fill="#ffc94d" stroke="#2b2118" stroke-width=".04"/></g>`;continue}
   const mv=c.fresh&&l&&l.t===k&&l.f!==k,[a,b]=mv?at(l.f):[0,0];s+=`<g ${can?`data-cell="${k}" role="button" tabindex="0" class="can" aria-label="Move piece ${k+1}"`:''} transform="translate(${x} ${y})"><g class="${mv?'glide':''}" ${mv?`style="--dx:${a-x}px;--dy:${b-y}px"`:''}><circle cy=".05" r="${r}" fill="#0005"/><circle r="${r}" fill="${DCOL[i]}" stroke="#2b2118" stroke-width=".05"/><circle r="${r*.68}" fill="none" stroke="${i?'#ffffff55':'#a9814a88'}" stroke-width=".05"/>${p!==p.toLowerCase()?'<path d="M-.2.13l-.04-.27.13.1L0-.2l.11.16.13-.1-.04.27z" fill="#ffc52e" stroke="#2b2118" stroke-width=".03" stroke-linejoin="round"/>':''}${this.from===k?`<circle r="${r+.05}" fill="none" stroke="#ffc94d" stroke-width=".09"/>`:can&&(N8&&L[0].x>=0||g.chain>=0)?`<circle r="${r+.04}" fill="none" stroke="#2fc765" stroke-width=".06"/>`:''}</g></g>`}
  if(c.fresh&&l&&l.x>=0){const[x,y]=at(l.x);s+=`<circle class="gone" cx="${x}" cy="${y}" r="${r}" fill="${DCOL[1-l.s]}"/>`}
  return`<svg class="ludo" viewBox="0 0 ${W} ${W}" role="group" aria-label="${N8?'Draughts board':'Barah Goti board'}">${s}</svg>`},
 sub:(g,i)=>E.count(g.b,i)+' left',
 hud(g,c){const L=c.my?E.moves(g.b,c.m,g.chain):[],l=g.last,did=!l||l.s===c.m?'':l.crowned?`${c.nm(l.s)} made a Badshah! `:l.x>=0?`${c.nm(l.s)} took a piece. `:'';return c.my?{st:did+(g.chain>=0?N8?'Take one more!':'You can take one more.':N8&&L[0]?.x>=0?'You must take a piece.':this.from!=null?'Tap where it goes':'Your turn. Tap a piece.'),act:!N8&&g.chain>=0?act2('stop','Stop here'):''}:{st:did+`Waiting for ${c.nm(g.turn)}`,act:''}},
 end:(g,c)=>g.won<0?'Nobody could take more pieces. A draw!':(g.why==='taken'?'All pieces taken! ':g.why==='stuck'?`${c.are(1-g.won,'have','has')} no move left. `:'No piece taken for a long time. ')+`${c.are(g.won,'win','wins')}!`,
 tap(k,g,m,go,draw){if(k==='stop')return go(x=>x.turn===m&&x.v===g.v,x=>E.stop(x,m));if(g.turn!==m)return;const L=E.moves(g.b,m,g.chain),f=this.from;k=+k;if(f!=null&&L.some(q=>q.f===f&&q.t===k)){this.from=null;return go(x=>x.turn===m&&x.v===g.v,x=>E.move(x,m,f,k))}if(L.some(q=>q.f===k)){this.from=this.from===k&&g.chain<0?null:k;draw()}},
 talk:g=>g.last?.crowned?[g.last.s,'crown']:g.last?.x>=0?[g.last.s,'took']:null});
const DraughtsView=jumpView(Draughts,true),GotiView=jumpView(Goti,false);
const BOARD_E={l:Ludo,x:Tic,c:Knight,s:Snakes,f:Four,d:Draughts,g:Goti},BOARD_V={l:LudoView,x:TicView,c:ChessView,s:SnakesView,f:FourView,d:DraughtsView,g:GotiView};
