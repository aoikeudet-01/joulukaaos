import asyncio,json,sys
from playwright.async_api import async_playwright
U='http://localhost:8125/'
VP=[(320,568),(360,560),(375,553),(390,664),(412,780),(740,340),(667,320),(820,1100)]
MK='''()=>{const L=(q)=>Object.keys(E.M).filter(m=>E.fits(m,q)).sort((a,b)=>E.M[b][3].length-E.M[a][3].length).slice(0,2);const o=[];
for(const k in E.Q){const q=E.Q[k]();o.push([k,{kind:'q',q,mods:L(q),swap:true}])}
for(const t in E.T)o.push([t,{kind:'task',type:E.T[t][2],text:E.T[t][0].replace('{n}',9).replace('{c}','keltainen').replace('{p}','Pinjamiiniii'),mods:[],swap:true}]);return o}'''
CHK='''()=>{const a=document.querySelector('#app'),H=innerHeight,W=innerWidth;let bad=[];for(const e of document.querySelectorAll('#app button,#app .qt,#app .mod,#app .strip,#app .hold,#app h1,#app .wish,#layer button,#layer p')){if(!e.offsetParent&&getComputedStyle(e).position!=='fixed')continue;const r=e.getBoundingClientRect();if(!r.width)continue;if(r.bottom>H+1||r.top<-1||r.right>W+1||r.left<-1)bad.push((e.textContent||e.id).slice(0,20)+' '+Math.round(r.top)+'-'+Math.round(r.bottom))}
const bs=[...document.querySelectorAll('#card button')].map(b=>b.getBoundingClientRect().height);return {k:+getComputedStyle(document.documentElement).getPropertyValue('--k'),t:document.documentElement.classList.contains('tight'),s:document.documentElement.classList.contains('scrollok')||a.scrollHeight>a.clientHeight+1,bad,btn:bs.length?Math.min(...bs):99}}'''
async def main():
  async with async_playwright() as p:
    eng=getattr(p,sys.argv[1] if len(sys.argv)>1 else 'chromium');b=await eng.launch();g=await b.new_page(viewport={'width':390,'height':664});ER=[];g.on('pageerror',lambda e:ER.append(str(e)))
    await g.goto(U);link=U+'#j='+await g.evaluate(f"btoa(JSON.stringify(['{U}db','mitta2']))");await g.goto('about:blank');await g.goto(link);res={v:[] for v in VP};allbad=[]
    async def look(name,sh=None):
        for v in VP:
            await g.set_viewport_size({'width':v[0],'height':v[1]});await g.wait_for_timeout(45);r=await g.evaluate(CHK);res[v].append((r['k'],r['btn'],name))
            if r['s'] or r['bad']: allbad.append((v,name,r))
            if sh and v in sh: await g.screenshot(path=f'/tmp/f_{name}_{v[0]}.png')
    await look('liity');await g.set_viewport_size({'width':390,'height':664});await g.fill('#nm','T');await g.click('#ok');pid=await g.evaluate("JSON.parse(localStorage.getItem('jk-pid'))")
    ro=[{'pid':pid,'name':'Pinjamiiniii','av':0}]+[{'pid':'x%d'%i,'name':n,'av':i} for i,n in enumerate(['Maximiliano','Ukki','Mummi','Annukkainen','Ville'],1)]
    async def put(s): await g.evaluate("([s])=>fetch('/db/rooms/mitta2/state.json',{method:'PUT',body:JSON.stringify(JSON.stringify(s))})",[s]);await g.wait_for_timeout(330)
    await put({'status':'lobby','roster':ro,'screen':True});await look('aula')
    def st(card,fin=None,fb=None): return {'status':'play','roster':ro,'t':200,'len':300,'ph':3,'score':123,'streak':12,'oops':0,'air':10,'swap':False,'sym':None,'paused':False,'finale':fin,'players':[{'off':i==4,'state':'sormi-nenällä' if i==0 else None,'target':0,'fb':fb if i==0 else None,'card':card} for i in range(6)]}
    cards=await g.evaluate(MK);uid=1
    for n,c in cards:
        uid+=1;c['uid']=uid;await put(st(c));await look(n,[(375,553),(740,340)] if n in('K01','K08','T10') else None)
        if n in('K01','K12'):
            await g.set_viewport_size({'width':390,'height':664});await g.click('[data-m]');await look(n+'sano',[(375,553)])
    for f in [{'kind':'order','shown':False,'mod':0,'order':[0,1,2],'tapped':[]},{'kind':'fingers','shown':False,'mod':1,'order':[0],'tapped':[]},{'kind':'fingers','shown':True,'mod':1,'order':[0],'tapped':[]}]: await put(st(None,f));await look('loppu-'+f['kind']+str(f['shown']),[(375,553)])
    uid+=1;c=cards[0][1];c['uid']=uid;await put(st(c,None,{'id':1,'ok':False,'s':'Piti sanoa ääneen: ”Etkä ole”, ja painaa Jatka.','blame':'Maximiliano oli huutanut ”Hertta on kissa” aikaisemmin, etkö huomioinut tätä!? Annukkainen kuiskasi sinulle ”plus 3”, etkö kuunnellut!?'}));await look('moka',[(375,553)])
    m={'who':'Ville','text':'Montako päivää','mods':['Jos joku'],'why':'x'}
    await put({'status':'over','roster':ro,'summary':{'pct':80,'score':123,'best':20,'cards':90,'n':12,'sh':40,'rec':'Ennätys näillä asetuksilla: 183','wish':{'t':'Lumiukko menetti päänsä','s':'Reki teki pakkolaskun. Lahjat ovat nyt laajalla alueella ja jokseenkin tasa-arvoisesti.'},'fun':[m]*5,'left':[['Ville','Hau!']]}});await look('voitto',[(375,553),(740,340)])
    for v in VP: r=sorted(res[v]);print(v,'pienin k',r[0][0],r[0][2],'| mediaani',r[len(r)//2][0],'| pienin nappi',round(min(x[1] for x in res[v])),'px')
    print('EI MAHDU',len(allbad));[print(x) for x in allbad[:12]];print(ER[:3]);await b.close()
asyncio.run(main())
