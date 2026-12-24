import asyncio,json
from playwright.async_api import async_playwright
U='http://localhost:8125/'
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();g=await b.new_page(viewport={'width':390,'height':844});L=[];g.on('console',lambda m:L.append(m.text[:110]));g.on('pageerror',lambda e:L.append(str(e)))
    await g.goto(U+'#j='+await g.evaluate(f"btoa(JSON.stringify(['{U}db','hyokka']))"));await g.fill('#nm','T');await g.click('#ok');pid=await g.evaluate("JSON.parse(localStorage.getItem('jk-pid'))")
    X='<img src=x onerror="window.PWN=1">';base={'roster':[{'pid':pid,'name':X[:40],'av':X},{'pid':'b','name':X,'av':1},{'pid':'c','name':'c','av':2}]}
    pl=[{'off':False,'state':X,'target':0,'fb':None,'card':{'uid':1,'kind':'q','q':{'type':'valinta','text':X,'opts':[X,'b'],'pic':X},'mods':[X],'swap':False}}]*3
    for st in [{**base,'status':'lobby'},{**base,'status':'play','t':X,'len':300,'ph':1,'score':X,'streak':X,'oops':0,'air':X,'players':pl,'finale':None},{**base,'status':'over','summary':{'pct':X,'score':X,'best':X,'cards':X,'n':X,'sh':X,'rec':X,'wish':{'t':X,'s':X},'fun':[{'who':X,'text':X,'mods':[X],'why':X}],'left':[[X,X]]}}]:
        await g.evaluate("([s])=>fetch('/db/rooms/hyokka/state.json',{method:'PUT',body:JSON.stringify(JSON.stringify(s))})",[st]);await g.wait_for_timeout(700);print(st['status'],'ajettu:',await g.evaluate('window.PWN'),'img-elementtejä:',await g.locator('#app img').count())
    await g.evaluate("document.body.insertAdjacentHTML('beforeend','<img src=x onerror=\"window.PWN=2\">')");await g.wait_for_timeout(400);print('CSP pysäyttää suoran injektion:',await g.evaluate('window.PWN')is None)
    print([l for l in L if 'Content Security' not in l and 'Failed to load' not in l][:5],[l for l in L if 'font' in l][:2]);await b.close()
asyncio.run(main())
