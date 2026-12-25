"""Vahinkonapautus ja suora 'again'-viesti eivät saa sulkea loppuruutua 10 sekuntiin."""
import asyncio, json, time
from playwright.async_api import async_playwright
U='http://localhost:8125/'
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();E=[];P=[]
    async def page():
        c=await b.new_context(viewport={'width':375,'height':640});g=await c.new_page();g.on('pageerror',lambda e:E.append(str(e)));return g
    h=await page();await h.goto(U);await h.fill('#db',U+'db');await h.click('#ok');await h.wait_for_selector('#qr svg');await h.wait_for_timeout(300)
    room=await h.evaluate("JSON.parse(localStorage.getItem('jk-room')).room");link=U+'#j='+await h.evaluate(f"btoa(JSON.stringify(['{U}db','{room}']))")
    await h.click('#set');await h.screenshot(path='/tmp/set.png');print('vakio:',await h.inner_text('[data-plan]'));await h.click('#sheet summary');await h.fill('[data-r=len]','120');await h.click('[data-close]')
    for n in 'ABC':
        g=await page();await g.goto(link);await g.fill('#nm',n);await g.click('#ok');await g.wait_for_selector('.ring');P.append(g)
    await h.wait_for_timeout(500);await h.click('#go');await h.wait_for_selector('#clk');await h.wait_for_timeout(2300)
    # siirretään tallennettu peli loppurutistukseen
    await h.evaluate("()=>{const h=JSON.parse(localStorage.getItem('jk-host'));h.G.t=104.8;window.X=JSON.stringify(h)}")
    x=await h.evaluate('X');await h.goto('about:blank');await h.goto(U+'db/x.json');await h.evaluate("x=>{const h=JSON.parse(x);h.at=Date.now();localStorage.setItem('jk-host',JSON.stringify(h))}",x);await h.goto(U);await h.click('#rs')
    t=time.time()
    while time.time()-t<40 and not await h.locator('#ag').count():
        for g in P:
            for s in ['.moka .pri','[data-t]:not([disabled])','[data-f="2"]:not(.sel)','[data-k="6"]','#card [data-ok]']:
                try:
                    if await g.locator(s).count(): await g.locator(s).first.click(timeout=250)
                except Exception: pass
        await h.wait_for_timeout(150)
    await P[0].wait_for_selector('#ag');t=time.time();print('nappi:',await P[0].inner_text('#ag'))
    while time.time()-t<8:
        for g in P: await g.mouse.click(187,560);await g.mouse.click(100,615)
        await P[0].evaluate("([r,p])=>fetch(`/db/rooms/${r}/in/${Date.now()}-x.json`,{method:'PUT',body:JSON.stringify({pid:p,d:'{\"k\":\"again\"}'})})",[room,await P[0].evaluate("JSON.parse(localStorage.getItem('jk-pid'))")])
        await h.wait_for_timeout(400)
    print('8 s napautuksia, ruutu yhä näkyvissä:',[await g.locator('.vic').count() for g in P+[h]])
    await P[0].wait_for_selector('#ag:not([disabled])',timeout=6000);print('avautui',round(time.time()-t,1),'s');await P[0].evaluate("document.querySelector('#sheet')?.remove()");await P[0].click('#ag');await h.wait_for_selector('#clk',timeout=4000);print('uusi peli alkoi',E);await b.close()
asyncio.run(main())
