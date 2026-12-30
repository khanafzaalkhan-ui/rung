"""Daily check: every game against bots, some games on two phones, and the main page in both languages. See README.md."""
import asyncio,datetime,json,pathlib,re,shutil,subprocess,sys,tempfile
from playwright.async_api import async_playwright
SITE=pathlib.Path(sys.argv[1]);HERE=pathlib.Path(__file__).parent;SHOT=HERE/'shots';shutil.rmtree(SHOT,True);SHOT.mkdir();TMP=pathlib.Path(tempfile.mkdtemp())/'s'
shutil.copytree(SITE,TMP,ignore=shutil.ignore_patterns('.git'))
for f in('play.js','index.html'):
    p=TMP/f;t=p.read_text();n=re.subn(r'^function render\(\)\{','function render(){window.G_=game;',t,flags=re.M);assert n[1]==1,f'{f}: hook not found, the check itself needs an update';p.write_text(n[0])
VER=(SITE/'version.txt').read_text().strip();U='http://localhost:9100/';BAD=[]
AUTO=(HERE/'robot.js').read_text()
def fail(where,what):BAD.append(f'{where}: {what}')
ONLY=set(sys.argv[2].split(',')) if len(sys.argv)>2 else None # for example: 6,r
async def main():
 async with async_playwright() as pw:
  b=await pw.chromium.launch();gate=asyncio.Semaphore(4)
  async def phone(name,lang='en',acct=True,E=None):
   c=await b.new_context(viewport=dict(width=360,height=740),timezone_id='Asia/Karachi');code='acc'+''.join('%02x'%ord(x) for x in (name+'x'*32)[:32])
   await c.add_init_script("window.LMISS=new Set();window.RELAYS=['ws://localhost:9101','ws://localhost:9102'];try{localStorage['baaz-lang']='\"%s\"';localStorage['baaz-sex']='\"m\"';localStorage['rung-name']='%s';%s}catch{}"%(lang,name,"localStorage['baaz-account']=JSON.stringify({code:'%s',label:'+920000000000'})"%code if acct else ''))
   p=await c.new_page();p.on('pageerror',lambda e:E.append(str(e)[:200]));return p
  wide="document.documentElement.scrollWidth-innerWidth"
  async def home(lang):
   E=[];p=await phone('Ali',lang,E=E);await p.goto(U+'home.html');await asyncio.sleep(3);n=0
   for t in('#tabCards','#tabBoard','#tabKids'):await p.click(t);await asyncio.sleep(.4);n+=await p.locator('#games button:visible').count()
   w=await p.evaluate(wide);print('main page',lang,'game buttons',n,'errors',E)
   if n<24:fail('main page '+lang,f'only {n} game buttons')
   if w>2:fail('main page '+lang,f'{w}px too wide')
   if E:fail('main page '+lang,E[0])
   await p.screenshot(path=SHOT/f'home-{lang}.png');keys=await p.evaluate("Object.keys(GAMES).map(k=>[k,GAMES[k].name,GAMES[k].size])");await p.context.close();return keys
  async def game(i,k,name,n):
   async with gate:
    E=[];lang='ur' if (i+DAY)%2 else 'en';p=await phone('Ali',lang,E=E);w=f'{name} ({n} players, {lang})'
    try:
     await p.goto(U+('index.html#'+'dailycheck'+'%04d'%i if k=='6' else f'play.html#z{k}{n}'+'dailycheckab'+chr(97+i)));await asyncio.sleep(3);await p.locator('[data-do=solo]').first.click();await asyncio.sleep(4);await p.evaluate(AUTO);await p.evaluate('LMISS.clear()') # the page swaps its rules to Urdu while loading
     v0=0;seen=0;still=0
     for q in range(9):
      await asyncio.sleep(4);v=await p.evaluate("G_?JSON.stringify([G_.v,G_.round,G_.phase]):''");still=still+1 if v==seen else 0;seen=v
      if still>=5:fail(w,'the game stood still for 20 seconds: '+(await p.inner_text('#status'))[:90]);break
      if q==4:await p.screenshot(path=SHOT/f'{k}.png')
     over=await p.evaluate(wide);miss=[x for x in await p.evaluate('[...LMISS]') if not re.search(r'0346|Travel the world|چائے|, Online Baithak$|^[2-9A-HJ-NP-Z]{6}$',x)]
     if over>2:fail(w,f'{over}px too wide')
     if lang=='ur' and miss:fail(w,'no Urdu for: '+'; '.join(miss[:3]))
     if E:fail(w,'error '+E[0])
     print(w,seen,'errors',len(E))
    except Exception as e:fail(w,'could not be played: '+str(e).split('\n')[0][:160]);await p.screenshot(path=SHOT/f'{k}-failed.png')
    await p.context.close()
  async def two(k,name,n,i):
   async with gate:
    E=[];w=f'{name} on two phones';P=[await phone(x,E=E) for x in('Ali','Sara')]
    try:
     h=U+('index.html#twophones'+'%04d'%i if k=='6' else f'play.html#z{k}{n}'+'twophonesabc'+chr(97+i))
     for p in P:await p.goto(h)
     await asyncio.sleep(4)
     for p in P:await p.locator('[data-sit]').first.click();await asyncio.sleep(1.2)
     for _ in range(20):
      D=[p for p in P if await p.locator('[data-do=deal]:visible').count()]
      if D:break
      await asyncio.sleep(1)
     if not D:raise RuntimeError('nobody has the deal button; status: '+' / '.join([await p.inner_text('#status') for p in P]))
     await D[0].locator('[data-do=deal]:visible').first.click();await asyncio.sleep(1)
     for p in P:await p.evaluate(AUTO)
     await asyncio.sleep(25)
     for p in P:await p.evaluate('clearInterval(window._a)')
     same=False
     for _ in range(30):
      await asyncio.sleep(.5);G=[await p.evaluate("JSON.stringify(G_,(k,v)=>k==='since'?0:v)") for p in P]
      if G[0]==G[1]:same=True;break
     v=json.loads(G[0]).get('v',0);print(w,'same' if same else 'DIFFERENT','moves',v,'errors',len(E))
     if not same:fail(w,'the phones show different games')
     if v<4:fail(w,'the game hardly moved')
     if E:fail(w,'error '+E[0])
    except Exception as e:fail(w,'could not be played: '+str(e).split('\n')[0][:160])
    for p in P:await p.context.close()
  DAY=datetime.date.today().toordinal()+int(__import__("os").environ.get("DAY_PLUS",0));K=await home('en');await home('ur');L=[('6','6 Baaz',[6])]+[tuple(x) for x in K]
  if ONLY:L=[x for x in L if x[0] in ONLY]
  await asyncio.gather(*[game(i,k,nm,s[DAY%len(s)]) for i,(k,nm,s) in enumerate(L)])
  T=[L[(DAY*6+j)%len(L)] for j in range(min(6,len(L)))];await asyncio.gather(*[two(k,nm,s[0],j) for j,(k,nm,s) in enumerate(T)]);await b.close()
R=[subprocess.Popen(['node',str(HERE/'relay.mjs'),x],stdout=subprocess.DEVNULL) for x in('9101','9102')]+[subprocess.Popen([sys.executable,'-m','http.server','9100','-d',str(TMP)],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)]
try:
 import time;time.sleep(1.5);asyncio.run(main())
finally:
 for x in R:x.kill()
print('RESULT version',VER,'| problems:',len(BAD))
for x in BAD:print(' -',x)
