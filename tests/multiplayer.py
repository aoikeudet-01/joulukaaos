import asyncio, random, time, json, statistics as st
from playwright.async_api import async_playwright
U='http://localhost:8125/'
SOLVE='''([i,uid])=>{const h=JSON.parse(localStorage.getItem('jk-host'));const G=h&&h.G;if(!G||G.finale)return null;const c=G.players[i].card;if(!c||c.uid!==uid)return null;
if(c.kind!=='q')return {t:1,did:c.type!=='c'||E.symNeed(G.sym,c.tid)};const s=E.expected(G,i,c,E.world(G)),a=E.solve(c.q,s);
return {a,sm:s.why.filter(x=>x.yes&&E.SAYOF[x.id]).map(x=>x.id),wait:s.wait,q:c.q,shout:s.why.some(x=>x.yes&&E.EVT.has(E.M[x.id][1]))}}'''
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();errs=[];lat=[]
    async def page(n,vp=(390,760)):
        c=await b.new_context(viewport={'width':vp[0],'height':vp[1]},device_scale_factor=1.5);g=await c.new_page();g.on('pageerror',lambda e:errs.append(n+': '+str(e)));return g
    h=await page('screen',(1024,768));await h.goto(U);await h.fill('#db',U+'db');await h.click('#ok');await h.wait_for_selector('#qr svg')
    await h.click('#set');await h.click('#sheet summary');await h.fill('[data-r=len]','120');await h.fill('[data-r=t1]','15');await h.fill('[data-r=t2]','60');await h.click('[data-close]')
    room=json.loads(await h.evaluate("localStorage.getItem('jk-host')") or '{}').get('room')
    if not room: await h.wait_for_timeout(2200);room=json.loads(await h.evaluate("localStorage.getItem('jk-host')"))['room']
    link=U+'#j='+await h.evaluate(f"btoa(JSON.stringify(['{U}db','{room}']))")
    N=['Isä','Äiti','Ville','Mummi'];P=[]
    for n in N:
        g=await page(n);await g.goto(link);await g.fill('#nm',n)
        if n=='Isä': await g.screenshot(path='/tmp/m1.png')
        await g.click('#ok');await g.wait_for_selector('.ring');await g.wait_for_timeout(500);P.append(g)
    await h.wait_for_timeout(500);await h.screenshot(path='/tmp/m2.png',full_page=True);await P[1].screenshot(path='/tmp/m3.png',full_page=True)
    await h.click('[data-p]:has-text("Mummi")');await h.click('[data-p]:has-text("Isä")');await h.wait_for_timeout(500)
    names=[r['name'] for r in json.loads(await h.evaluate("localStorage.getItem('jk-host')"))['roster']];await h.wait_for_timeout(2100)
    names=[r['name'] for r in json.loads(await h.evaluate("localStorage.getItem('jk-host')"))['roster']];print('järjestys vaihdettu',names)
    order=[P[N.index(x)] for x in names];await h.click('#go');await h.wait_for_selector('#clk')
    await P[2].wait_for_selector('#pz');await P[2].click('#pz');await h.wait_for_selector('#pause');t=await h.inner_text('#clk');await h.wait_for_timeout(1500);assert t==await h.inner_text('#clk');await P[3].click('#rs');await h.wait_for_timeout(600);assert not await h.locator('#pause').count();print('tauko ok')
    seenH=[];t0=time.time();done=False;missed=[];phase2=False
    async def state(): return json.loads(await h.evaluate(f"fetch('{U}db/rooms/{room}/state.json').then(r=>r.json())"))
    drop={'on':False}
    async def human(i,g):
        nonlocal done;last=None
        while not done:
            try:
                if i==2 and drop['on']: await asyncio.sleep(.5);continue
                g=order[i]
                if await g.locator('#ag').count(): done=True;return
                if await g.locator('.moka [class~=pri]').count(): await asyncio.sleep(.5);await g.click('.moka .pri',timeout=800)
                V=await state()
                if V['status']!='play' or V.get('paused'): await asyncio.sleep(.3);continue
                f=V.get('finale')
                if f:
                    if f['kind']=='order':
                        k=f['order'][len(f['tapped'])] if len(f['tapped'])<len(f['order']) else -1
                        if k==i: await asyncio.sleep(.4);await g.click('[data-t]',timeout=1000)
                    elif not f['shown']: await g.click(f'[data-f="{i}"]',timeout=1000)
                    elif i==0:
                        await g.screenshot(path='/tmp/m7.png');s=await h.evaluate("E.finaleSum(JSON.parse(localStorage.getItem('jk-host')).G.finale)")
                        for d in str(max(s,0)): await g.click(f'#card [data-k="{d}"]')
                        await g.click('[data-ok]')
                    await asyncio.sleep(1);continue
                c=V['players'][i]['card']
                if not c or c['uid']==last: await asyncio.sleep(.2);continue
                await asyncio.sleep(2.1);r=await h.evaluate(SOLVE,[i,c['uid']])
                if not r: continue
                last=c['uid']
                if await g.locator('#huuto').count():  # HUUTO
                    seenH.append(1);await g.wait_for_timeout(900)
                    if len(seenH)==1: await g.screenshot(path='/tmp/h1.png')
                    await g.click('#huuto .pri',timeout=2500);continue
                if r.get('t'): await g.click('[data-did]' if r['did'] else '[data-jat]',timeout=1000);continue
                a=r['a'];q=r['q']
                if r['shout'] and len(missed)<3: # leikitään ettei kuultu
                    await g.click('[data-a=ohita]' if a['action']!='ohita' else '[data-a=jatka]',timeout=1000);await g.wait_for_selector('.moka',timeout=3000);missed.append(await g.inner_text('.moka p'))
                    if len(missed)==1: await g.wait_for_timeout(1300);await g.screenshot(path='/tmp/m5.png')
                    continue
                if r['wait']: await asyncio.sleep(4)
                for m in r['sm']: await g.click(f'[data-m={m}]',timeout=1000)
                k='[data-ok]'
                if a['action']!='answer': k=f"[data-a={a['action']}]"
                elif q['type']=='luku':
                    for d in str(abs(a['value'])): await g.click(f'#card [data-k="{d}"]',timeout=1000)
                    if a['value']<0: await g.click('[data-k="±"]')
                elif q['type']=='valinta':
                    for _ in range(2 if a['double'] else 1): await g.click(f"[data-o=\"{a['value']}\"]",timeout=1000)
                elif q['kind']=='max': k=f"[data-i=\"{q['items'].index(a['value'])}\"]"
                elif q['kind']=='order':
                    for v in a['value']: await g.click(f"[data-i=\"{q['items'].index(v)}\"]",timeout=1000)
                elif q['kind'] in('balls','animals'):
                    for j in a['value']: await g.click(f'[data-i="{j}"]',timeout=1000)
                elif q['kind']=='knock':
                    for _ in range(3): await g.click('[data-bell]')
                else: k='[data-d=ylös]'
                await g.click(k,timeout=1000)
            except Exception as e:
                if 'Timeout' not in str(e): errs.append(names[i]+' '+str(e)[:120])
                await asyncio.sleep(.2)
    async def story():
        await asyncio.sleep(24);await order[0].screenshot(path='/tmp/m4.png');await h.screenshot(path='/tmp/m6.png')
        drop['on']=True;g=order[2];await g.goto('about:blank');await asyncio.sleep(31);V=await state();print('katkos: tauolla',[p['off'] for p in V['players']])
        await g.goto(link);await g.fill('#nm',names[2]);await g.click('#ok');await g.wait_for_selector('#clk',timeout=5000);await asyncio.sleep(1);V=await state();print('paluu',[p['off'] for p in V['players']]);drop['on']=False
        await asyncio.sleep(3);s=await h.inner_text('#sc');await h.wait_for_timeout(2100);await h.reload();await h.wait_for_selector('#rs');print('isäntä ladattu uudelleen, tauolla; pisteet',s,await h.inner_text('#sc'));await h.click('#rs')
    await asyncio.wait_for(asyncio.gather(*[human(i,g) for i,g in enumerate(order)],story()),240)
    await h.wait_for_timeout(2600);await order[1].screenshot(path='/tmp/m8.png',full_page=True);print('ohituksen syyt',missed);print((await h.inner_text('#app'))[:900])
    await order[1].reload();await order[1].fill('#nm',names[1]);await order[1].click('#ok');await order[1].wait_for_selector('#ag')
    print('loppuruudun lukko: isännällä',await h.locator('#ag').is_disabled(),'uudelleen ladatulla',await order[1].locator('#ag').is_disabled())
    await order[3].wait_for_timeout(200);print('historia puhelimessa',await order[3].evaluate("JSON.parse(localStorage.getItem('jk-hist')).length"),await h.evaluate("JSON.parse(localStorage.getItem('jk-hist'))[0].code"))
    await order[1].wait_for_selector('#ag:not([disabled])',timeout=12000);await order[1].click('#ag');await h.wait_for_selector('#clk',timeout=4000);print('uusi peli ok, huutoikkunoita',len(seenH));await h.click('#pz');await h.click('#qt');await h.wait_for_selector('#qr svg');await h.click('#set');await h.click('.hist summary');await h.screenshot(path='/tmp/hist.png');print('historia:',(await h.inner_text('.hist')).replace(chr(10),' ')[:160]);print('aulaan ok','virheet',errs)
    await b.close()
asyncio.run(main())
