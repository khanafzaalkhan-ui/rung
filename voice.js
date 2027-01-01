/* Sound through the table's own connection, for phones that cannot reach each other directly.
   Only spoken parts are sent, in packets of about 160 ms: Opus where the browser can, otherwise a simple 4 bit code that every browser can do. */
const ADP=(()=>{const S=[7];while(S.length<89)S.push(Math.min(32767,Math.max(S.at(-1)+1,Math.round(S.at(-1)*1.1))));const T=[-1,-1,-1,-1,2,4,6,8],lim=(x,a,b)=>x<a?a:x>b?b:x;
 const step=(s,c)=>{const q=S[s.i];let d=q>>3;if(c&4)d+=q;if(c&2)d+=q>>1;if(c&1)d+=q>>2;s.p=lim(s.p+(c&8?-d:d),-32768,32767);s.i=lim(s.i+T[c&7],0,88);return s.p};
 return{pack(f,s){const u=new Uint8Array(3+(f.length>>1));u[0]=s.p&255;u[1]=s.p>>8&255;u[2]=s.i;for(let k=0;k<f.length;k++){let d=Math.round(lim(f[k],-1,1)*32767)-s.p,c=0,q=S[s.i];if(d<0){c=8;d=-d}if(d>=q){c|=4;d-=q}if(d>=q>>1){c|=2;d-=q>>1}if(d>=q>>2)c|=1;step(s,c);u[3+(k>>1)]|=k&1?c<<4:c}return u},
  open(u){const s={p:(u[0]|u[1]<<8)<<16>>16,i:Math.min(88,u[2])},f=new Float32Array((u.length-3)*2);for(let k=0;k<f.length;k++)f[k]=step(s,u[3+(k>>1)]>>(k&1?4:0)&15)/32768;return f}}})();
/* Own voice coming back: a friend's loud speaker is picked up by the friend's microphone. Most browsers take that out, but not on every phone, and not for the sound that comes through the table.
   Every phone therefore compares what its speaker plays with what its microphone hears. When the microphone follows the speaker, it is an echo: its strength and delay are learned, and nothing is sent unless somebody here speaks clearly louder than that echo.
   Where the browser already removes the echo, nothing follows, and nothing is held back. */
function echoGuard(){const H=[],M=[],N=80;let g=0,lag=3,n=0,open=0,floor=0,sure=0,was=0;
 return{get floor(){return floor},get strength(){return g},
  /* heard: what the speaker plays, mic: what the microphone hears, both as loudness, every 60 ms. Gives true when the microphone may be sent */
  step(heard,mic,now){H.push(heard);M.push(mic);if(H.length>N){H.shift();M.shift()}
   if(++n%5===0&&H.length>=30){const loud=H.reduce((a,x)=>a+(x>.015),0);if(loud>=10){let best=0,at=0,slope=0;
     for(let l=1;l<=10;l++){let sh=0,sm=0,hh=0,mm=0,hm=0,c=0;for(let k=l;k<H.length;k++){const x=H[k-l],y=M[k];sh+=x;sm+=y;hh+=x*x;mm+=y*y;hm+=x*y;c++}const vh=hh-sh*sh/c,vm=mm-sm*sm/c,cv=hm-sh*sm/c;if(vh<=1e-5||vm<=1e-6)continue;const q=cv/Math.sqrt(vh*vm);if(q>best){best=q;at=l;slope=cv/vh}}
     /* an echo never leaves a loud moment out. Two people talking at the same time do: then it is no echo, however alike it looks */
     const misses=(l,z)=>{let a=0,b=0;for(let k=l+1;k<H.length-1;k++){const x=Math.min(H[k-l-1],H[k-l],H[k-l+1]);if(x>.03){a++;if(M[k]<x*z*.45)b++}}return a<6?-1:b/a};
     const no=misses(at,slope);if(best>.8&&no>=0&&no<.05){sure=Math.abs(at-was)<=1?sure+1:1;was=at;if(sure>=4){g=g?g*.6+slope*.4:slope;g=Math.min(g,2);lag=at}}else{sure=0;if(g&&misses(lag,g)>.2)g=g<.08?0:g*.6}}}
   let ref=0;for(let k=Math.max(0,H.length-1-lag-4);k<=H.length-Math.max(1,lag-2);k++)ref=Math.max(ref,H[k]||0);
   floor=g>.06&&ref>.01?Math.max(.012,ref*g*1.8):0;if(!floor||mic>floor)open=now+(floor?180:0);return !floor||now<open}}}
function openFar(table,id,heard,floor){
 let ctx=null,src=null,node=null,stream=null,enc=null,opus=null,mode='',seq=0,box=[],loudTill=0,before=null,rest=new Float32Array(0),st={p:0,i:0},asked=0,echo=0;const ears={},plays=[],te=new TextEncoder(),td=new TextDecoder();
 const can=(async()=>{try{const c={codec:'opus',sampleRate:16000,numberOfChannels:1};return!!(window.AudioDecoder&&window.AudioEncoder&&!window.NO_OPUS&&(await AudioEncoder.isConfigSupported({...c,bitrate:16000})).supported&&(await AudioDecoder.isConfigSupported(c)).supported)}catch{return false}})();can.then(x=>opus=x);
 const wakeUp=()=>{if(!ctx)ctx=new(window.AudioContext||window.webkitAudioContext)();if(ctx.state!=='running')ctx.resume().catch(()=>{});return ctx};
 const post=parts=>{const n=te.encode(id),u=new Uint8Array(5+n.length+parts.reduce((a,p)=>a+2+p.length,0));u[0]=mode==='o'?1:2;seq=(seq+1)&65535;u[1]=seq>>8;u[2]=seq&255;u[3]=n.length;u.set(n,4);let k=4+n.length;for(const p of parts){u[k]=p.length>>8;u[k+1]=p.length&255;u.set(p,k+2);k+=2+p.length}table.beam(u.slice(0,k)).catch(()=>{})};
 /* one packet is full: send it if somebody is speaking; the packet just before the first word goes too */
 const full=p=>{if(performance.now()<loudTill){if(before){post(before);before=null}post(p)}else before=p};
 const sound=(f,rate)=>{const R=mode==='o'?16000:8000,k=rate/R,all=new Float32Array(rest.length+f.length);all.set(rest);all.set(f,rest.length);const n=Math.floor(all.length/k),o=new Float32Array(n);let e=0;
  for(let i=0;i<n;i++){const a=Math.floor(i*k),b=Math.max(a+1,Math.floor((i+1)*k));let s=0;for(let j=a;j<b;j++)s+=all[j];o[i]=s/(b-a);e+=o[i]*o[i]}rest=all.slice(Math.floor(n*k));if(!n)return;/* while a friend is heard here, only clear speech is sent, not the friend's own voice from this speaker */const now=performance.now();if(Math.sqrt(e/n)>Math.max(now<echo?.03:.006,floor()))loudTill=now+(floor()?250:700);
  if(mode==='o'){if(enc?.state!=='configured')return;const d=new AudioData({format:'f32',sampleRate:16000,numberOfFrames:n,numberOfChannels:1,timestamp:asked+=n*1e6/16000,data:o});enc.encode(d);d.close()}
  else{box.push(...o);while(box.length>=1280)full([ADP.pack(box.splice(0,1280),st)])}};
 function stop(){if(node){node.port.onmessage=null;node.disconnect()}src?.disconnect();try{enc?.close()}catch{}node=src=enc=stream=before=null;box=[];rest=new Float32Array(0);mode=''}
 async function start(mic,m){stream=mic;mode=m;const c=wakeUp();try{if(!c.farReady)c.farReady=c.audioWorklet.addModule(URL.createObjectURL(new Blob(["registerProcessor('far',class extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(2048);this.n=0}process(i){const x=i[0][0];if(x){this.b.set(x,this.n);this.n+=x.length;if(this.n>=2048){this.port.postMessage(this.b.slice());this.n=0}}return true}})"],{type:'text/javascript'})));await c.farReady}catch{c.farReady=null;if(stream===mic)stop();return}
  if(stream!==mic||mode!==m)return;if(m==='o'){let pack=[];enc=new AudioEncoder({output:k=>{const u=new Uint8Array(k.byteLength);k.copyTo(u);pack.push(u);if(pack.length>=8){full(pack);pack=[]}},error:()=>{opus=false;stop()}});enc.configure({codec:'opus',sampleRate:16000,numberOfChannels:1,bitrate:16000})}
  src=c.createMediaStreamSource(mic);node=new AudioWorkletNode(c,'far',{numberOfOutputs:0});node.port.onmessage=e=>sound(e.data,c.sampleRate);src.connect(node)}
 const put=(e,f,rate)=>{if(!ctx||!f.length)return;const b=ctx.createBuffer(1,f.length,rate),s=ctx.createBufferSource(),now=ctx.currentTime;b.getChannelData(0).set(f);s.buffer=b;s.connect(ctx.destination);/* the wait before playing grows when this phone or the line is slow (a gap was heard), and shrinks again after a while without gaps */
  e.lead=e.lead||.25;if(e.next<now){if(e.next&&now-e.next<1.5){e.lead=Math.min(.7,e.lead*1.4);e.calm=now}e.next=now+e.lead}else if(now-(e.calm||(e.calm=now))>20&&e.lead>.25){e.lead=Math.max(.25,e.lead*.8);e.calm=now}/* running late: leave out the quiet bits first, then anything, so that the talk stays close to live */const late=e.next-now;if(late>e.lead+.9||late>e.lead+.2&&f.every(x=>Math.abs(x)<.02))return;s.start(e.next);{/* what is played when, for the echo guard */const q=Math.floor(rate*.04);for(let a=0;a<f.length;a+=q){let z=0;const m=Math.min(q,f.length-a);for(let k=a;k<a+m;k++)z+=f[k]*f[k];plays.push([e.next+a/rate,Math.sqrt(z/m)])}while(plays.length&&plays[0][0]<now-.2)plays.shift()}e.next+=b.duration;if(f.some(x=>Math.abs(x)>.03))echo=performance.now()+(e.next-now)*1000+350};
 table.onBeam?.(u=>{const n=u[3],k=td.decode(u.subarray(4,4+n)),no=u[1]<<8|u[2];if(k===id||!heard(k,u.length))return;const e=ears[k]||(ears[k]={last:-1,next:0,dec:null,t:0});/* every packet comes once over each of the two services: play it once */const step=(no-e.last)&65535;if(e.last>=0&&(!step||step>32767))return;e.last=no;wakeUp();
  for(let i=4+n;i+2<=u.length;){const L=u[i]<<8|u[i+1],p=u.slice(i+2,i+2+L);i+=2+L;if(u[0]===2)put(e,ADP.open(p),8000);else try{if(e.dec?.state!=='configured'){e.bits=[];e.dec=new AudioDecoder({output:d=>{const f=new Float32Array(d.numberOfFrames);d.copyTo(f,{planeIndex:0,format:'f32-planar'});const r=d.sampleRate;d.close();/* the eight bits of one packet are played as one piece: much less work for a slow phone */e.bits.push(f);if(e.bits.length>=8){const a=new Float32Array(e.bits.reduce((n,x)=>n+x.length,0));let k=0;for(const x of e.bits){a.set(x,k);k+=x.length}e.bits=[];put(e,a,r)}},error:()=>{e.dec=null}});e.dec.configure({codec:'opus',sampleRate:16000,numberOfChannels:1})}e.dec.decode(new EncodedAudioChunk({type:'key',timestamp:e.t+=20000,data:p}))}catch{e.dec=null}}});
 return{can,context:wakeUp,/* loudness of what is playing right now */now(){if(!ctx)return 0;const t=ctx.currentTime;let m=0;for(const[a,l]of plays)if(a>t-.06&&a<=t)m=Math.max(m,l);return m},get kind(){return opus?'o':'a'},get asleep(){return!!ctx&&ctx.state!=='running'},wake:()=>ctx&&wakeUp(),forget:k=>{try{ears[k]?.dec?.close()}catch{}delete ears[k]},
  /* m: '' nobody needs it, 'o' or 'a' */
  feed(mic,m){if(m===mode&&(mic===stream||!m))return;stop();if(mic&&m)start(mic,m)},close(){stop();for(const k in ears)this.forget(k);ctx?.close().catch(()=>{});ctx=null}}}

/* Voice chat: phones talk directly to each other (WebRTC); the encrypted table
   channel only introduces them. Smaller id calls, the other answers. */
function openVoice(table,pid,myName,changed){
 const id=Math.random().toString(36).slice(2,12),peers={};let mic=null,muted=false,beat=0,meter=0,lostMic=false,getting=false,lock=null,since=0,out=null,ear=null,watch=0;const guard=echoGuard();
 /* out: the microphone as the others get it. It is a copy, so that the echo guard can hold it back while it goes on listening */
 const giveOut=()=>{out?.stop();out=mic.getAudioTracks()[0].clone();out.enabled=!muted;try{ear?.src.disconnect();const c=far.context(),src=c.createMediaStreamSource(mic),an=c.createAnalyser();an.fftSize=2048;src.connect(an);ear={src,an,c,f:new Float32Array(2048)}}catch{ear=null}};
 const listen=()=>{if(!mic||!out)return;let ok=true;if(ear&&ear.c.state==='running'&&!muted){let h=far.now();for(const p of Object.values(peers))if(p.ok||p.via)try{h=Math.max(h,(p.via?p.rpc:p.pc)?.getReceivers()[0]?.getSynchronizationSources?.()[0]?.audioLevel||0)}catch{}
   ear.an.getFloatTimeDomainData(ear.f);let e=0;for(const x of ear.f)e+=x*x;ok=guard.step(h,Math.sqrt(e/2048),performance.now())}const on=!muted&&ok;if(out.enabled!==on)out.enabled=on};
 const ice={iceServers:[{urls:['stun:stun.l.google.com:19302','stun:stun.cloudflare.com:3478']},...(window.TURN||[])],...(window.ICE_ONLY?{iceTransportPolicy:window.ICE_ONLY}:{})};
 const say=o=>table.say({...o,from:id}).catch(()=>{}),far=openFar(table,id,(k,n)=>{const p=peers[k];if(!mic||!p?.tab)return false;p.tabAt=Date.now();p.tabBytes=(p.tabBytes||0)+n;return true},()=>guard.floor),here=()=>say({t:'here',pid,muted,name:myName(),at:since,dec:far.kind,far:Object.keys(peers).filter(k=>peers[k].tab),can:Object.keys(peers).filter(k=>peers[k].ok),hear:Object.keys(peers).filter(k=>(peers[k].ok||peers[k].via||peers[k].tab)&&!peers[k].blocked)});
 /* who needs my voice through the table */
 const feed=()=>{const L=Object.values(peers).filter(p=>p.far?.includes(id));far.feed(mic,L.length&&mic?L.every(p=>p.dec==='o')&&far.kind==='o'?'o':'a':'')};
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
 const play=p=>{for(const a of[p.audio,p.raudio])if(a)a.play().then(()=>{if(p.blocked){p.blocked=false;changed()}},e=>{if(e?.name==='NotAllowedError'&&(a===p.audio||a===p.raudio)&&!p.blocked){p.blocked=true;changed()}})};
 const nudge=()=>{far.wake();if(lostMic)regain();awake();for(const p of Object.values(peers))if(p.blocked||p.audio?.paused||p.raudio?.paused)play(p)};
 for(const e of['pointerup','keydown'])addEventListener(e,nudge,true);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)nudge()});
 const hang=p=>{clearTimeout(p.wait);if(p.pc){p.pc.onconnectionstatechange=p.pc.ontrack=null;p.pc.close();p.pc=null}p.audio?.remove();p.audio=null;if(p.ok){p.lost=Date.now();const k=Object.keys(peers).find(k=>peers[k]===p);unhelp((a,b)=>a===k||b===k)}p.track=null;p.ok=p.loud=p.blocked=false};
 const drop=k=>{if(peers[k]){hang(peers[k]);unvia(peers[k]);unhelp((a,b)=>a===k||b===k);far.forget(k);delete peers[k];feed();changed()}};
 /* the screen stays on while talking: many phones cut the sound when it goes dark */
 const awake=async()=>{if(!mic||lock||document.hidden||!navigator.wakeLock)return;try{lock=await navigator.wakeLock.request('screen');lock.onrelease=()=>lock=null;if(!mic){lock.release();lock=null}}catch{lock=null}};
 const ask=()=>navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});
 /* a phone call or another app can take the microphone away: stay in voice, keep listening, and take it back when it is free */
 const hold=s=>{const t=s.getAudioTracks()[0];t.enabled=!muted;t.onended=()=>{if(mic===s&&!lostMic){lostMic=true;here();changed();setTimeout(regain,1200)}}};
 async function regain(){if(!mic||getting)return;getting=true;try{const s=await ask();if(!mic){s.getTracks().forEach(t=>t.stop());return}mic.getTracks().forEach(t=>{t.onended=null;t.stop()});mic=s;lostMic=false;hold(s);giveOut();const t=out;for(const p of Object.values(peers))for(const x of p.pc?.getSenders()||[])x.replaceTrack(t).catch(()=>{});feed();here();changed()}catch{}finally{getting=false}}
 function wire(k){const p=peers[k];hang(p);const pc=p.pc=new RTCPeerConnection(ice);
  pc.addTrack(out,new MediaStream([out]));
  pc.ontrack=e=>{p.track=e.track;p.audio?.remove();p.audio=speaker(e.streams[0],e.track);play(p)};
  const failed=()=>{if(p.pc!==pc)return;hang(p);p.fails=(p.fails||0)+1;changed()};
  pc.onconnectionstatechange=()=>{const s=pc.connectionState;clearTimeout(p.wait);
   if(s==='connected'){p.ok=p.had=true;p.fails=0;p.lost=0;if(p.rpc){say({t:'unhelp',to:p.via,src:k});unvia(p)}here();changed()}else if(s==='failed')failed();else p.wait=setTimeout(failed,s==='disconnected'?7000:30000)};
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
  /* the same person on a second screen: the newer one keeps the voice */
  if(m.t==='here'&&m.at&&String(m.pid)===pid&&(m.at>since||m.at===since&&k>id)){v.leave();v.moved=true;return changed()}
  if(m.t==='help'){help(k,String(m.src));help(String(m.src),k);return}
  if(m.t==='unhelp')return unhelp((a,b)=>a===k&&b===m.src);
  if(m.t==='roffer')return viaFriend(m);
  if(m.t==='ranswer'){const o=helping[k+'|'+m.src];if(o&&o.sid===m.sid&&o.pc.signalingState==='have-local-offer')o.pc.setRemoteDescription({type:'answer',sdp:m.sdp}).catch(()=>{});return}
  if(m.t==='here'){const fresh=!peers[k],p=peers[k]||(peers[k]={});p.seen=Date.now();p.pid=String(m.pid);p.name=String(m.name||'').slice(0,14);p.can=Array.isArray(m.can)?m.can:null;p.hear=Array.isArray(m.hear)?m.hear:null;p.dec=m.dec;p.far=Array.isArray(m.far)?m.far:null;feed();const mu=!!m.muted;if(fresh||p.muted!==mu){p.muted=mu;changed()}
   if(fresh)here();if(id<k&&!p.pc)call(k);return}
  const p=peers[k]||(peers[k]={seen:Date.now(),pid:''});
  if(m.t==='offer'){const pc=wire(k);p.sid=m.sid;try{await pc.setRemoteDescription({type:'offer',sdp:m.sdp});flush(p);await pc.setLocalDescription(await pc.createAnswer());await gathered(pc);if(p.pc===pc){pc.sent=true;say({t:'answer',to:k,sid:m.sid,sdp:pc.localDescription.sdp})}}catch{hang(p)}}
  else if(m.t==='answer'&&p.pc&&p.sid===m.sid&&p.pc.signalingState==='have-local-offer')try{await p.pc.setRemoteDescription({type:'answer',sdp:m.sdp});flush(p)}catch{hang(p)}
  else if(m.t==='ice'&&p.pc&&p.sid===m.sid&&m.c){if(p.pc.remoteDescription)p.pc.addIceCandidate(m.c).catch(()=>{});else p.late.push(m.c)}
 });
 const v={peers,get on(){return!!mic},get muted(){return muted},get lostMic(){return lostMic},
  async join(){
   if(!navigator.mediaDevices?.getUserMedia||!window.RTCPeerConnection)throw{name:'NoSupport'};
   mic=await ask();since=Date.now();v.moved=false;muted=lostMic=false;hold(mic);giveOut();await far.can;awake();watch=setInterval(listen,60);
   here();beat=setInterval(()=>{here();if(lostMic)regain();/* silence on the table's connection is not the end of a call that still works */for(const k in peers)if(Date.now()-peers[k].seen>17000&&!peers[k].ok&&!peers[k].via)drop(k);seekHelp()},5000);
   meter=setInterval(()=>{let c=false,told=false;const now=Date.now();for(const[k,p]of Object.entries(peers)){
     /* no direct way after a few seconds: ask for this voice through the table, until a direct way is found */
     if(p.ok||p.via)p.out=0;else if(!p.out)p.out=now;const tab=!!p.dec&&!!p.out&&now-p.out>(p.had?1000:6000);if(tab!==!!p.tab){p.tab=tab;told=c=true;if(!tab)far.forget(k)}let l=0;try{l=(p.via?p.rpc:p.pc)?.getReceivers()[0]?.getSynchronizationSources?.()[0]?.audioLevel||0}catch{}const b=p.tab?now-(p.tabAt||0)<450:(p.ok||p.via)&&!p.muted&&l>.02;if(b!==!!p.loud){p.loud=b;c=true}}if(told){here();changed()}else if(c)changed(true)},250);
   changed()},
  /* for the Voice check in the menu */
  async report(){let level=null;const rows=[];
   for(const p of Object.values(peers)){let bytes=0,energy=0;try{const pc=p.via?p.rpc:p.pc;if(pc)for(const s of(await pc.getStats()).values()){if(s.type==='inbound-rtp'&&s.kind==='audio'){bytes=s.bytesReceived||0;energy=s.totalAudioEnergy||0}if(s.type==='media-source'&&s.audioLevel!=null)level=Math.max(level||0,s.audioLevel)}}catch{}
    const o=p.stat||{bytes,energy};if(p.tab)bytes=p.tabBytes||0;p.stat={bytes,energy};rows.push({old:!!p.pid&&!p.hear,hears:!!p.hear?.includes(id),via:peers[p.via]?.pid,pid:p.pid,name:p.name,ok:p.ok||!!p.via||!!p.tab,tab:!!p.tab,muted:p.muted,blocked:p.blocked||p.tab&&far.asleep,fails:p.fails||0,flowing:bytes>o.bytes,sound:energy-o.energy>1e-5})}
   return{level,rows}},
  mute(){muted=!muted;for(const t of mic.getAudioTracks())t.enabled=!muted;if(out)out.enabled=!muted;here();changed()},
  leave(){if(!mic)return;say({t:'bye'});clearInterval(beat);clearInterval(meter);clearInterval(watch);unhelp(()=>true);for(const k in peers){hang(peers[k]);unvia(peers[k]);delete peers[k]}for(const t of mic.getTracks()){t.onended=null;t.stop()}out?.stop();out=null;try{ear?.src.disconnect()}catch{}ear=null;mic=null;lostMic=false;far.close();lock?.release().catch(()=>{});lock=null;changed()}};
 addEventListener('pagehide',()=>v.leave());
 return v}
