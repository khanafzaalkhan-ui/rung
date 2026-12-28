/* Ad places: the wooden signboard on the main page, the middle of every card table, and the sign on every board game.
   To add an ad: put its carved picture (880 by 352, see-through) in the site and add a line here. */
const ADS=[
 {id:'chhat',img:'carved.webp',alt:'چائے چھت, Chai Chhat'},
 {id:'space',img:'ad-space.webp',small:'ad-space-s.webp',alt:'Your ad can be here. WhatsApp 0346 5326208, Online Baithak',link:'https://wa.me/923465326208?text='+encodeURIComponent('Assalam o Alaikum! I want to put my ad on Online Baithak.')}];
/* each table draws its own ad, a new one every round, and everyone at the table sees the same one */
function adFor(seed){let h=2166136261;for(const c of String(seed))h=Math.imul(h^c.charCodeAt(0),16777619);h^=h>>>15;h=Math.imul(h,2246822519);h^=h>>>13;return ADS[(h>>>0)%ADS.length]}
let adNow=ADS[0],adSeed='';
function tableAd(code,round){const s=code+':'+(round||0);if(s===adSeed)return;adSeed=s;adNow=adFor(s);document.documentElement.style.setProperty('--ad',`url("${new URL(adNow.img,location.href).href}")`);document.querySelector('.felt')?.setAttribute('aria-label',adNow.alt+', carved in the table')}
/* the signboard: starts with any ad and changes every few seconds */
function signboard(a){let i=Math.floor(Math.random()*ADS.length);const pic=a.firstElementChild,show=()=>{const x=ADS[i];pic.style.backgroundImage=`url(${x.img})`;a.setAttribute('aria-label',x.alt);if(x.link){a.href=x.link;a.target='_blank';a.rel='noopener'}else a.removeAttribute('href');a.classList.toggle('tap',!!x.link)};
 for(const x of ADS)new Image().src=x.img;show();setInterval(()=>{if(document.hidden||a.matches(':hover,:focus'))return;pic.style.opacity=0;setTimeout(()=>{i=(i+1+Math.floor(Math.random()*(ADS.length-1)))%ADS.length;show();pic.style.opacity=1},450)},9000)}
