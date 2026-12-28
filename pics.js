/* A player's picture: kept on their phone, and shown to the people at the table they sit at. */
const PIC=/^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+\/=]{80,12000}$/,myPic=()=>{const p=keep.get('baaz-pic');return typeof p==='string'&&PIC.test(p)?p:''};
function pictures(db,me,seated,changed){const all={};let sent=null;
 db.collection('pics').onSnapshot(q=>{for(const d of q.docs){const p=d.data().pic;all[d.id]=typeof p==='string'&&PIC.test(p)?p:''}changed()});
 return{of:id=>id===me?myPic():all[id]||'',share(){const p=myPic();if(!seated()||p===sent||(sent===null&&!p&&!all[me]))return;sent=p;db.doc('pics/'+me).set({pic:p}).catch(()=>{sent=null})}}}
const portrait=(pic,name,where)=>`<span class="pic ${where}">${pic?`<img src="${pic}" alt="">`:String(name||'?').trim().charAt(0).toUpperCase().replace(/[&<>"']/g,'')||'?'}</span>`;
/* any photo becomes a small square, so it travels quickly */
async function shrink(file){const b=await createImageBitmap(file),s=Math.min(b.width,b.height),c=document.createElement('canvas');c.width=c.height=112;c.getContext('2d').drawImage(b,(b.width-s)/2,(b.height-s)/2.6,s,s,0,0,112,112);for(const q of[.8,.65,.5,.35]){const u=c.toDataURL('image/jpeg',q);if(u.length<9000&&PIC.test(u))return u}throw new Error('too large')}
