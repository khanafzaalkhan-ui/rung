/* Voice chat: phones talk directly to each other (WebRTC); the encrypted table
   channel only introduces them. Smaller id calls, the other answers. */
function openVoice(table,pid,myName,changed){
 const id=Math.random().toString(36).slice(2,12),peers={};let mic=null,muted=false,beat=0,meter=0;
 const ice={iceServers:[{urls:['stun:stun.l.google.com:19302','stun:stun.cloudflare.com:3478']},...(window.TURN||[])],...(window.ICE_ONLY?{iceTransportPolicy:window.ICE_ONLY}:{})};
 const say=o=>table.say({...o,from:id}).catch(()=>{}),here=()=>say({t:'here',pid,muted,name:myName(),can:Object.keys(peers).filter(k=>peers[k].ok),hear:Object.keys(peers).filter(k=>(peers[k].ok||peers[k].via)&&!peers[k].blocked)});
 /* When two phones cannot reach each other, a friend's phone that reaches both passes the voice along.
    helping: voices this phone forwards, keyed "to|src". p.rpc: a forwarded voice arriving here. */
 const helping={};
 const unhelp=t=>{for(const x of Object.keys(helping))if(t(...x.split('|'))){const o=helping[x];clearTimeout(o.wait);o.pc.onconnectionstatechange=null;o.pc.close();delete helping[x]}};
 const unvia=p=>{clearTimeout(p.rwait);if(p.rpc){p.rpc.onconnectionstatechange=p.rpc.ontrack=null;p.rpc.close();p.rpc=null}p.raudio?.remove();p.raudio=null;p.via='';};
 const speaker=(s,t)=>{const a=document.body.appendChild(document.createElement('audio'));a.autoplay=true;a.setAttribute('playsinline','');a.srcObject=s||new MediaStream([t]);return a};
 function seekHelp(){const now=Date.now();for(const[k,p]of Object.entries(peers)){
   if(p.ok||p.rpc||!p.pid||now-(p.lost||(p.lost=now))<8000)continue;
   const can=Object.keys(peers).filter(h=>h!==k&&peers[h].ok&&peers[h].can?.includes(k)).sort();if(!can.length)continue;
   p.turn=(p.turn??-1)+1;say({t:'help',to:can[p.turn%can.length],src:k})}}
 async function help(to,src){const key=to+'|'+src,s=peers[src];if(helping[key]||!s?.ok||!s.track||!peers[to]?.ok||Object.keys(helping).length>=8)return;
  const pc=new RTCPeerConnection(ice),o=helping[key]={pc,sid:Math.random().toString(36).slice(2)},end=()=>{if(helping[key]===o)unhelp((a,b)=>a===to&&b===src)};
  pc.addTrack(s.track,new MediaStream([s.track]));o.wait=setTimeout(end,20000);
  pc.onconnectionstatechange=()=>{const c=pc.connectionState;if(c==='connected')clearTimeout(o.wait);else if(c==='failed'||c==='disconnected')end()};
  try{await pc.setLocalDescription(await pc.createOffer());await gathered(pc);if(helping[key]===o)say({t:'roffer',to,src,sid:o.sid,sdp:pc.localDescription.sdp})}catch{end()}}
 async function viaFriend(m){const p=peers[m.src];if(!p||p.ok||p.rpc)return;const pc=p.rpc=new RTCPeerConnection(ice),end=()=>{if(p.rpc===pc){unvia(p);changed()}};
  p.rwait=setTimeout(end,20000);pc.ontrack=e=>{p.raudio?.remove();p.raudio=speaker(e.streams[0],e.track);play(p)};
  pc.onconnectionstatechange=()=>{const c=pc.connectionState;if(c==='connected'){clearTimeout(p.rwait);p.via=m.from;here();changed()}else if(c==='failed'||c==='disconnected')end()};
  try{await pc.setRemoteDescription({type:'offer',sdp:m.sdp});await pc.setLocalDescription(await pc.createAnswer());await gathered(pc);if(p.rpc===pc)say({t:'ranswer',to:m.from,src:m.src,sid:m.sid,sdp:pc.localDescription.sdp})}catch{end()}}
 const play=p=>{for(const a of[p.audio,p.raudio])if(a)a.play().then(()=>{if(p.blocked){p.blocked=false;changed()}},()=>{if((p.audio||p.raudio)&&!p.blocked){p.blocked=true;changed()}})};
 const nudge=()=>{for(const p of Object.values(peers))if(p.blocked||p.audio?.paused||p.raudio?.paused)play(p)};
 for(const e of['pointerup','keydown'])addEventListener(e,nudge,true);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)nudge()});
 const hang=p=>{clearTimeout(p.wait);if(p.pc){p.pc.onconnectionstatechange=p.pc.ontrack=null;p.pc.close();p.pc=null}p.audio?.remove();p.audio=null;if(p.ok){p.lost=Date.now();const k=Object.keys(peers).find(k=>peers[k]===p);unhelp((a,b)=>a===k||b===k)}p.track=null;p.ok=p.loud=p.blocked=false};
 const drop=k=>{if(peers[k]){hang(peers[k]);unvia(peers[k]);unhelp((a,b)=>a===k||b===k);delete peers[k];changed()}};
 function wire(k){const p=peers[k];hang(p);const pc=p.pc=new RTCPeerConnection(ice);
  for(const t of mic.getTracks())pc.addTrack(t,mic);
  pc.ontrack=e=>{p.track=e.track;p.audio?.remove();p.audio=speaker(e.streams[0],e.track);play(p)};
  const failed=()=>{if(p.pc!==pc)return;hang(p);p.fails=(p.fails||0)+1;changed()};
  pc.onconnectionstatechange=()=>{const s=pc.connectionState;clearTimeout(p.wait);
   if(s==='connected'){p.ok=true;p.fails=0;p.lost=0;if(p.rpc){say({t:'unhelp',to:p.via,src:k});unvia(p)}here();changed()}else if(s==='failed')failed();else p.wait=setTimeout(failed,s==='disconnected'?7000:30000)};
  /* addresses found after the introduction was sent follow on their own */
  pc.onicecandidate=e=>{if(e.candidate&&pc.sent)say({t:'ice',to:k,sid:p.sid,c:e.candidate.toJSON()})};p.late=[];
  p.wait=setTimeout(failed,30000);return pc}
 const flush=p=>{for(const c of p.late||[])p.pc?.addIceCandidate(c).catch(()=>{});p.late=[]};
 const gathered=pc=>new Promise(r=>{if(pc.iceGatheringState==='complete')return r();let t=setTimeout(()=>/typ (srflx|relay)/.test(pc.localDescription?.sdp||'')?r():t=setTimeout(r,3500),2000);pc.addEventListener('icegatheringstatechange',()=>{if(pc.iceGatheringState==='complete'){clearTimeout(t);r()}})});
 async function call(k){const p=peers[k],pc=wire(k),sid=p.sid=Math.random().toString(36).slice(2);
  try{await pc.setLocalDescription(await pc.createOffer());await gathered(pc);if(p.pc===pc){pc.sent=true;say({t:'offer',to:k,sid,sdp:pc.localDescription.sdp})}}catch{hang(p)}}
 table.onSay(async m=>{
  if(!mic||typeof m.from!=='string'||m.from===id||(m.to&&m.to!==id))return;const k=m.from;
  if(m.t==='bye')return drop(k);
  if(m.t==='help'){help(k,String(m.src));help(String(m.src),k);return}
  if(m.t==='unhelp')return unhelp((a,b)=>a===k&&b===m.src);
  if(m.t==='roffer')return viaFriend(m);
  if(m.t==='ranswer'){const o=helping[k+'|'+m.src];if(o&&o.sid===m.sid&&o.pc.signalingState==='have-local-offer')o.pc.setRemoteDescription({type:'answer',sdp:m.sdp}).catch(()=>{});return}
  if(m.t==='here'){const fresh=!peers[k],p=peers[k]||(peers[k]={});p.seen=Date.now();p.pid=String(m.pid);p.name=String(m.name||'').slice(0,14);p.can=Array.isArray(m.can)?m.can:null;p.hear=Array.isArray(m.hear)?m.hear:null;const mu=!!m.muted;if(fresh||p.muted!==mu){p.muted=mu;changed()}
   if(fresh)here();if(id<k&&!p.pc)call(k);return}
  const p=peers[k]||(peers[k]={seen:Date.now(),pid:''});
  if(m.t==='offer'){const pc=wire(k);p.sid=m.sid;try{await pc.setRemoteDescription({type:'offer',sdp:m.sdp});flush(p);await pc.setLocalDescription(await pc.createAnswer());await gathered(pc);if(p.pc===pc){pc.sent=true;say({t:'answer',to:k,sid:m.sid,sdp:pc.localDescription.sdp})}}catch{hang(p)}}
  else if(m.t==='answer'&&p.pc&&p.sid===m.sid&&p.pc.signalingState==='have-local-offer')try{await p.pc.setRemoteDescription({type:'answer',sdp:m.sdp});flush(p)}catch{hang(p)}
  else if(m.t==='ice'&&p.pc&&p.sid===m.sid&&m.c){if(p.pc.remoteDescription)p.pc.addIceCandidate(m.c).catch(()=>{});else p.late.push(m.c)}
 });
 const v={peers,get on(){return!!mic},get muted(){return muted},
  async join(){
   if(!navigator.mediaDevices?.getUserMedia||!window.RTCPeerConnection)throw{name:'NoSupport'};
   mic=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});
   muted=false;mic.getAudioTracks()[0].onended=()=>v.leave();
   here();beat=setInterval(()=>{here();for(const k in peers)if(Date.now()-peers[k].seen>17000)drop(k);seekHelp()},5000);
   meter=setInterval(()=>{let c=false;for(const p of Object.values(peers)){let l=0;try{l=(p.via?p.rpc:p.pc)?.getReceivers()[0]?.getSynchronizationSources?.()[0]?.audioLevel||0}catch{}const b=(p.ok||p.via)&&!p.muted&&l>.02;if(b!==!!p.loud){p.loud=b;c=true}}if(c)changed(true)},250);
   changed()},
  /* for the Voice check in the menu */
  async report(){let level=null;const rows=[];
   for(const p of Object.values(peers)){let bytes=0,energy=0;try{const pc=p.via?p.rpc:p.pc;if(pc)for(const s of(await pc.getStats()).values()){if(s.type==='inbound-rtp'&&s.kind==='audio'){bytes=s.bytesReceived||0;energy=s.totalAudioEnergy||0}if(s.type==='media-source'&&s.audioLevel!=null)level=Math.max(level||0,s.audioLevel)}}catch{}
    const o=p.stat||{bytes,energy};p.stat={bytes,energy};rows.push({old:!!p.pid&&!p.hear,hears:!!p.hear?.includes(id),via:peers[p.via]?.pid,pid:p.pid,name:p.name,ok:p.ok||!!p.via,muted:p.muted,blocked:p.blocked,fails:p.fails||0,flowing:bytes>o.bytes,sound:energy-o.energy>1e-5})}
   return{level,rows}},
  mute(){muted=!muted;for(const t of mic.getAudioTracks())t.enabled=!muted;here();changed()},
  leave(){if(!mic)return;say({t:'bye'});clearInterval(beat);clearInterval(meter);unhelp(()=>true);for(const k in peers){hang(peers[k]);unvia(peers[k]);delete peers[k]}for(const t of mic.getTracks())t.stop();mic=null;changed()}};
 addEventListener('pagehide',()=>v.leave());
 return v}
