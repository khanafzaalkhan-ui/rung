/* A player's picture: kept on their phone, and shown to the people at the table they sit at. */
const PIC=/^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+\/=]{80,12000}$/,myPic=()=>{const p=keep.get('baaz-pic');return typeof p==='string'&&PIC.test(p)?p:''};
/* who sits on the royal chair: m man, f woman, n rather not say; '' was never asked */
const SEX=['m','f','n'],mySex=()=>{const s=keep.get('baaz-sex');return SEX.includes(s)?s:''};
/* a royal chair seen from above. kind: none (empty), bot, m, f or n; x, y: the seat's place in percent; board: beside a board */
function sofa(kind,x,y,board,pic,badge){const end=board||y>85||y<15,at=end?'atend':(y<40?'atunder':'atover')+(x<50?' atl':' atr'),turn=y>85?0:y<15?180:x<50?90:270;return`<span class="sofa ${at}" aria-hidden="true"><i class="fig k-${kind}"${turn?` style="transform:rotate(${turn}deg)"`:''}></i>${pic?`<img src="${pic}" alt="">`:''}${badgeMark(badge??-1)}</span>`}
/* Badges for games won at online tables: wins needed, picture, name */
const BADGES=[[1,'🌱','Beginner'],[10,'🎯','Skilled'],[25,'⭐','Expert'],[50,'💎','Master'],[100,'🏆','Champion'],[250,'🦁','Legend']],badgeOf=w=>BADGES.reduce((a,b,i)=>w>=b[0]?i:a,-1),winsOf=s=>Object.values(s?.w||{}).reduce((a,v)=>a+(+v>0?Math.floor(+v):0),0),myWins=()=>winsOf(keep.get('baaz-stats'));
const badgeMark=i=>BADGES[i]?`<i class="bdg" role="img" aria-label="${BADGES[i][2]}">${BADGES[i][1]}</i>`:'';
function pictures(db,me,seated,changed){const all={},lv={},sx={};let sent=null;const mark=()=>badgeOf(myWins());
 db.collection('pics').onSnapshot(q=>{for(const d of q.docs){const{pic:p,b,s}=d.data();sx[d.id]=SEX.includes(s)?s:'n';all[d.id]=typeof p==='string'&&PIC.test(p)?p:'';lv[d.id]=Number.isInteger(b)&&BADGES[b]?b:-1}changed()});
 return{of:id=>id===me?myPic():all[id]||'',sex:id=>id===me?mySex()||'n':sx[id]||'n',badge:id=>id===me?mark():lv[id]??-1,share(){const p=myPic(),b=mark(),s=mySex(),k=p+'|'+b+s;if(!seated()||k===sent||(sent===null&&!p&&!s&&b<0&&!all[me]))return;sent=k;db.doc('pics/'+me).set({pic:p,b,s}).catch(()=>{sent=null})}}}
const portrait=(pic,name,where,badge)=>`<span class="pic ${where}">${pic?`<img src="${pic}" alt="">`:String(name||'?').trim().charAt(0).toUpperCase().replace(/[&<>"']/g,'')||'?'}${badgeMark(badge??-1)}</span>`;
/* a new badge is celebrated once the result of the game has been shown */
document.addEventListener('newbadge',e=>{const b=BADGES[e.detail];setTimeout(()=>{const d=document.createElement('div'),f=document.createElement('span'),t=document.createElement('b');d.className='newbdg';d.setAttribute('role','status');f.textContent=b[1];t.textContent=`New badge: ${b[2]}!`;d.append(f,t);document.body.append(d);d.onclick=()=>d.remove();setTimeout(()=>d.remove(),5000)},6500)});
/* any photo becomes a small square, so it travels quickly */
async function shrink(file){const b=await createImageBitmap(file),s=Math.min(b.width,b.height),c=document.createElement('canvas');c.width=c.height=112;c.getContext('2d').drawImage(b,(b.width-s)/2,(b.height-s)/2.6,s,s,0,0,112,112);for(const q of[.8,.65,.5,.35]){const u=c.toDataURL('image/jpeg',q);if(u.length<9000&&PIC.test(u))return u}throw new Error('too large')}
