/* Online table without accounts. Every page keeps a copy of the table and swaps
   encrypted updates through two public message relays; the newest update wins. */
function openTable(code,relays,onLink,quiet){ /* quiet.only: just this one entry; quiet: rely on what the relays keep, do not repeat everything to each newcomer */
 const te=new TextEncoder(),td=new TextDecoder(),docs={},docSubs=[],colSubs=[],links=[],heard=new Set(),gone={},saySubs=[],beamSubs=[];let key,topic,shut=false,ready=false,chain=Promise.resolve();
 const uid=Math.random().toString(36).slice(2,10),b64=u=>btoa(String.fromCharCode(...u)),un=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
 const snap=p=>({id:p.split('/').pop(),exists:!!docs[p],data:()=>docs[p]?.d,metadata:{fromCache:!ready,hasPendingWrites:false}});
 const tell=p=>{if(!ready)return;for(const s of docSubs)if(!p||s.p===p)s.f(snap(s.p));for(const s of colSubs)if(!p||p.startsWith(s.p+'/'))s.f({docs:Object.keys(docs).filter(k=>k.startsWith(s.p+'/')).map(snap),metadata:{fromCache:false}})};
 const seal=async o=>{const iv=crypto.getRandomValues(new Uint8Array(12)),c=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,te.encode(JSON.stringify(o)));return b64(iv)+'.'+b64(new Uint8Array(c))};
 const open=async s=>{const[a,b]=s.split('.');return JSON.parse(td.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:un(a)},key,un(b))))};
 const up=()=>links.some(l=>l.connected);
 const slug=p=>p.replace(/\//g,'_');
 const send=async p=>{const m=await seal({p,...docs[p]});for(const l of links)if(l.connected)l.publish(topic+'/d/'+slug(p),m,{qos:1,retain:true})};
 const hello=async l=>{const m=await seal({hi:uid});if(l.connected)l.publish(topic+'/hi',m)};
 const ver=p=>docs[p].n+docs[p].by;
 const take=async(txt,from)=>{let o;try{o=await open(txt)}catch{return}
  if(o.v){if(!heard.has(o.v)){heard.add(o.v);if(heard.size>500)heard.delete(heard.values().next().value);for(const f of saySubs)f(o)}return}
  if(o.hi){if(o.hi!==uid&&ready&&!quiet)setTimeout(()=>Object.keys(docs).forEach(send),Math.random()*400);return}
  from.seen[o.p]=o.n+o.by;
  const h=docs[o.p];if(typeof o.p!=='string'||!o.d||!(o.n>0)||(h&&(h.n>o.n||(h.n===o.n&&h.by>=o.by))))return;
  docs[o.p]={n:o.n,by:o.by,d:o.d};tell(o.p);
  /* pass it on to a relay that has not carried it, for players who reach only that one */
  setTimeout(async()=>{for(const l of links)if(l.connected&&l.seen[o.p]!==ver(o.p))l.publish(topic+'/d/'+slug(o.p),await seal({p:o.p,...docs[o.p]}),{qos:1,retain:true})},80+Math.random()*250)};
 /* small sealed packets of sound, sent once and never kept */
 const beamed=async m=>{if(!beamSubs.length||m.length<29)return;try{const u=new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:m.slice(0,12)},key,m.slice(12)));for(const f of beamSubs)f(u)}catch{}};
 const start=(async()=>{
  const dig=async s=>new Uint8Array(await crypto.subtle.digest('SHA-256',te.encode(s)));
  key=await crypto.subtle.importKey('raw',await dig('rung key '+code),'AES-GCM',false,['encrypt','decrypt']);
  topic='rung6/'+[...await dig('rung topic '+code)].slice(0,16).map(x=>x.toString(16).padStart(2,'0')).join('');
  const join=(r,k)=>{const l=mqtt.connect(r,{clientId:'rung'+uid+(k?k.toString(36):''),clean:true,keepalive:25,reconnectPeriod:k?1000:2500,connectTimeout:k?6000:9000,queueQoSZero:false});l.seen={};l.url=r;l.last=0;
   l.on('connect',()=>{l.on_?.()});l.on('connect',()=>l.subscribe(quiet?.only?topic+'/d/'+slug(quiet.only):topic+'/#',{qos:1},()=>{hello(l);if(!quiet)Object.keys(docs).forEach(send);if(!ready)setTimeout(()=>{if(!ready){ready=true;tell()}},1800);onLink(true)}));
   l.on('message',(t,m)=>{l.last=Date.now();if(t===topic+'/a')return beamed(m);const s=m.toString();chain=chain.then(()=>take(s,l))});
   l.on('close',()=>setTimeout(()=>onLink(up()),2500));l.on('error',()=>{});return l};
  for(const r of relays)links.push(join(r,0));
  /* Back from another app or a dark screen: phones quietly cut the line, and it can look alive for half a minute. So every line is asked for an answer.
     A line that is down, or was left alone for long, gets a new one beside it at once; the old one goes when the new one works. */
  let turn=0,left=0;const swap=l=>{if(l.next||shut)return;const n=l.next=join(l.url,++turn);born(n);n.on_=()=>{n.on_=null;const k=links.indexOf(l);if(k<0||shut)return n.end(true);links[k]=n;setTimeout(()=>{l.removeAllListeners('message');l.end(true)},1500)};
    /* the old line answered after all, and the new one does not get through: keep the old one */
    setTimeout(()=>{if(n.on_&&l.connected&&l.last>born(n)){n.on_=null;n.end(true);l.next=null}},15000)},born=n=>n.born||(n.born=Date.now());
  const back=()=>{if(shut||document.hidden)return;const away=left?Date.now()-left:0;left=0;for(const l of[...links]){if(l.next)continue;if(!l.connected||away>15000){swap(l);if(l.connected)hello(l);continue}if(quiet?.only)continue;const t=Date.now();hello(l);setTimeout(()=>{if(!shut&&!document.hidden&&l.last<t)swap(l)},1500)}};
  document.addEventListener('visibilitychange',()=>{if(document.hidden)left=Date.now();else back()});addEventListener('pageshow',e=>{if(e.persisted){left=left||1;back()}});addEventListener('online',()=>{left=left||1;back()});
 })();
 const doc=p=>({get:async()=>snap(p),
  async set(d){if(!up())throw{code:'unavailable'};docs[p]={n:Math.max(docs[p]?.n||0,gone[p]||0)+1,by:uid,d};tell(p);await send(p)},
  async acquire(){return{acquired:up()}},
  onSnapshot(f){docSubs.push({p,f});if(ready)f(snap(p))}});
 return{start,doc,
  forget(p){gone[p]=Math.max(gone[p]||0,docs[p]?.n||0);delete docs[p];for(const l of links)if(l.connected)l.publish(topic+'/d/'+slug(p),'',{qos:1,retain:true})},
  close(){shut=true;for(const l of links){l.end(true);l.next?.end(true)}},
  onSay:f=>saySubs.push(f),
  async say(o){const m=await seal({...o,v:uid+Math.random().toString(36).slice(2,10)});for(const l of links)if(l.connected)l.publish(topic+'/v',m,{qos:1})},
  onBeam:f=>beamSubs.push(f),
  async beam(u){const iv=crypto.getRandomValues(new Uint8Array(12)),c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,u)),m=new Uint8Array(12+c.length);m.set(iv);m.set(c,12);/* a slow line drops sound rather than playing it late */for(const l of links)if(l.connected&&!(l.stream?.writableLength>12000))l.publish(topic+'/a',m,{qos:0})},
  collection:p=>({onSnapshot(f){colSubs.push({p,f});if(ready)tell()}})}}
