/* Ad places: the wooden signboard on the main page, the middle of every card table, and the sign on every board game.
   To add an ad: put its carved picture (880 by 352, see-through) in the site and add a line here. */
const OWNERWA=t=>'https://wa.me/923465326208?text='+encodeURIComponent(t);
const ADS=[
 {id:'chhat',name:'چائے چھت',img:'carved.webp',alt:'چائے چھت, Chai Chhat'},
 {id:'shahjahan',name:'Shah Jahan Tourism',img:'ad-shahjahan.webp',small:'ad-shahjahan-s.webp',alt:'Shah Jahan Tourism. Travel the world with us'},
 {id:'space',name:'Your ad here',img:'ad-space.webp',small:'ad-space-s.webp',alt:'Your ad can be here. WhatsApp 0346 5326208, Online Baithak',link:OWNERWA('Assalam o Alaikum! I want to put my ad on Online Baithak.')}];
/* each table draws its own ad, a new one every round, and everyone at the table sees the same one */
function adFor(seed){let h=2166136261;for(const c of String(seed))h=Math.imul(h^c.charCodeAt(0),16777619);h^=h>>>15;h=Math.imul(h,2246822519);h^=h>>>13;return ADS[(h>>>0)%ADS.length]}
let adNow=ADS[0],adSeed='';const adCount=(id,place)=>{if(typeof account!=='undefined')account.ad(id,place)};
/* the look of the table: picked by the table's code, so it is the same on every phone there and new at the next table */
const LOOKS=['wood','felt','velvet','marble','truck','ajrak','tiles','rug'];let lookOf='';
function tableLook(code){if(code===lookOf)return;lookOf=code;let h=5381;for(const c of 'look'+code)h=Math.imul(h^c.charCodeAt(0),16777619);h^=h>>>15;h=Math.imul(h,2246822519);h^=h>>>13;document.documentElement.dataset.look=window.LOOK||LOOKS[(h>>>0)%LOOKS.length]}
function tableAd(code,round){tableLook(code);const s=code+':'+(round||0);if(s===adSeed)return;adSeed=s;adNow=adFor(s);document.documentElement.style.setProperty('--ad',`url("${new URL(adNow.img,location.href).href}")`);document.querySelector('.felt')?.setAttribute('aria-label',adNow.alt+', carved in the table');
 /* counted once it has really been on the screen */const seen=()=>{if(adSeed!==s)return;if(document.hidden)return setTimeout(seen,5000);adCount(adFor(s).id,'t')};setTimeout(seen,3000)}
/* the signboard: starts with any ad and changes every few seconds */
function signboard(a){let i=Math.floor(Math.random()*ADS.length);let inView=false,timer=0,counted=false;const pic=a.firstElementChild,look=()=>{clearTimeout(timer);if(!counted&&inView&&!document.hidden)timer=setTimeout(()=>{if(!inView||document.hidden)return;counted=true;adCount(ADS[i].id,'b')},1000)},show=()=>{const x=ADS[i];counted=false;look();pic.style.backgroundImage=`url(${x.img})`;a.setAttribute('aria-label',x.alt);if(x.link){a.href=x.link;a.target='_blank';a.rel='noopener'}else a.removeAttribute('href');a.classList.toggle('tap',!!x.link)};
 new IntersectionObserver(e=>{inView=e.at(-1).intersectionRatio>=.5;look()},{threshold:.5}).observe(a);document.addEventListener('visibilitychange',look);a.addEventListener('click',()=>{if(ADS[i].link)adCount(ADS[i].id)});
 for(const x of ADS)new Image().src=x.img;show();setInterval(()=>{if(document.hidden||a.matches(':hover,:focus'))return;pic.style.opacity=0;setTimeout(()=>{i=(i+1+Math.floor(Math.random()*(ADS.length-1)))%ADS.length;show();pic.style.opacity=1},450)},9000)}
