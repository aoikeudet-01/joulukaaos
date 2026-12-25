
const Engine=(()=>{
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)), pick=a=>a[R(0,a.length-1)], shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const num=(text,v,extra)=>Object.assign({type:'luku',text,v},extra);
const ch=(text,right,wrong,extra)=>{const opts=shuf([right,...wrong]);return Object.assign({type:'valinta',text,opts,v:opts.indexOf(right)},extra)};
const COL=['punainen','sininen','vihreä','keltainen'];
const ANIM=['🐶','🐱','🐮','🐷','🐸','🐟'], THING=['🪑','🔨','🚗','⚽','📎','🧦'];
const Q={
K01:()=>{const a=R(2,5),b=R(3,9);return num(`Aulikilla on ${a} pussia, joissa jokaisessa ${b} pullaa. Montako pullaa?`,a*b)},
K02:()=>{const a=R(11,19),b=R(3,9);return num(`Urholla oli ${a} sukkaa, ${b} katosi. Montako jäi?`,a-b)},
K03:()=>{const a=R(3,6),b=R(3,8);return num(`Ritva jakaa ${a*b} karkkia ${a} lapselle. Montako kullekin?`,b)},
K04:()=>{const n=R(4,11);return num('Montako omenaa Anita piirsi?',n,{pic:'🍎'.repeat(n)})},
K05:()=>num('Montako jalkaa on Hertalla ja Mimmillä yhteensä?',8),
K06:()=>num('Montako päivää Pinjamiinin viikossa on?',7),
K07:()=>num('Montako kulmaa on kolmiossa ja neliössä yhteensä?',7),
K08:()=>{const h=R(1,10);return num(`Hilkan kello näyttää tasan ${h}. Mikä tunti on tunnin päästä?`,h+1,{pic:'🕰️'})},
K09:()=>ch('Minkä värinen on Petterin kypsä banaani?','keltainen',['sininen','punainen','vihreä'],{colors:true}),
K10:()=>ch('Mikä näistä lentää?','lokki',['kala','lehmä']),
K11:()=>ch('Mikä ei kuulu Urhon hedelmäkoriin?','vasara',['omena','päärynä']),
K12:()=>ch('Kumpi on suurempi?','norsu',['Hertta']),
K13:()=>ch('Mikä kuukausi tulee maaliskuun jälkeen?','huhtikuu',['toukokuu','helmikuu']),
K14:()=>ch('Mikä on sanan ”kyllä” vastakohta?','ei',['ehkä','joo']),
K15:()=>{const [w,c]=shuf(COL);return ch('Millä värillä sana on kirjoitettu?',c,COL.filter(x=>x!==c),{colors:true,word:[w.toUpperCase(),c]})},
K16:()=>{const d=pick([['⬆️','ylös'],['⬇️','alas'],['⬅️','vasemmalle'],['➡️','oikealle']]);return ch('Mihin suuntaan Aulikki osoittaa?',d[1],['ylös','alas','vasemmalle','oikealle'].filter(x=>x!==d[1]),{pic:d[0]})},
K17:()=>{const items=shuf(['r','r','r','b','b','b',pick(['r','b']),'g','g']);return {type:'napautus',kind:'balls',text:'Napauta kaikki Hilkan punaiset joulupallot',items}},
K18:()=>({type:'napautus',kind:'order',text:'Napauta numerot 1–5 järjestyksessä',items:shuf([1,2,3,4,5])}),
K19:()=>({type:'napautus',kind:'max',text:'Napauta suurin luku',items:shuf(Array.from({length:30},(_, i)=>i+10)).slice(0,6)}),
K20:()=>({type:'napautus',kind:'animals',text:'Napauta kaikki eläimet',items:shuf([...shuf(ANIM).slice(0,3),...shuf(THING).slice(0,3)])}),
K21:()=>({type:'napautus',kind:'knock',text:'Soita Ritvan ovikelloa 3 kertaa'}),
K22:()=>({type:'ele',kind:'swipe',text:'Pyyhkäise Mimmi ulos lenkille (ylöspäin)'}),
K23:()=>ch('Mikä eläin Hertta on?','koira',['kissa','hevonen']),
K24:()=>ch('Mikä eläin Mimmi on?','kissa',['koira','pupu']),
K25:()=>ch('Mikä on Ruotsin pääkaupunki?','Tukholma',['Göteborg','Oslo','Malmö']),
K26:()=>ch('Mikä on Norjan pääkaupunki?','Oslo',['Bergen','Tukholma','Kööpenhamina']),
K27:()=>ch('Mikä on Viron pääkaupunki?','Tallinna',['Tartto','Riika','Vilna']),
K28:()=>ch('Mikä on Ranskan pääkaupunki?','Pariisi',['Lyon','Lontoo','Bryssel']),
K29:()=>ch('Mikä on Italian pääkaupunki?','Rooma',['Milano','Madrid','Venetsia']),
K30:()=>ch('Mikä on Japanin pääkaupunki?','Tokio',['Peking','Soul','Osaka']),
K31:()=>ch('Missä maassa ovat Gizan pyramidit?','Egypti',['Meksiko','Kreikka','Intia']),
K32:()=>ch('Mihin parasetamoli auttaa?','kipuun ja kuumeeseen',['nälkään','murtuman korjaamiseen']),
K33:()=>ch('Mikä elin pumppaa verta?','sydän',['maksa','keuhkot','vatsa']),
K34:()=>ch('Millä elimillä hengitetään?','keuhkoilla',['munuaisilla','maksalla','vatsalla']),
K35:()=>ch('Mikä aine on H2O?','vesi',['suola','happi','sokeri']),
K36:()=>ch('Mikä planeetta on lähinnä Aurinkoa?','Merkurius',['Venus','Mars','Maa']),
K37:()=>ch('Mitä mehiläiset valmistavat?','hunajaa',['maitoa','siirappia']),
K38:()=>ch('Missä tunturissa Joulupukki asuu?','Korvatunturilla',['Saanalla','Pallaksella','Levillä']),
K39:()=>num('Montako pelaajaa jalkapallojoukkueella on kentällä?',11),
K40:()=>num('Montako minuuttia on tunnissa?',60),
K41:()=>num('Monessako celsiusasteessa vesi jäätyy?',0),
K42:()=>{const a=R(3,9),b=R(2,8);return num(`Pertalla on ${a} kukkaa ja hän saa ${b} lisää. Montako nyt?`,a+b)},
K43:()=>{const a=R(10,18),b=R(2,8);return num(`Petrulla oli ${a} mansikkaa, hän söi ${b}. Montako jäi?`,a-b)},
};
/* tehtävät: [teksti, tila, tyyppi, alkuvaihe] tyyppi p=pysyvä e=huuto w=kuiskaus/näyttö c=tabletti-ehto */
const T={
T01:['Nosta nyrkki ilmaan','nyrkki','p',0],T02:['Laita käsi pään päälle','käsi-päässä','p',1],T03:['Nouse seisomaan','seisoo','p',0],
T04:['Sano kovaan ääneen ”Olen valmis” ja odota hetki','valmis','e',0],T05:['Kuiskaa vasemmalle ”plus {n}”','kuiskattu-luku','w',1],
T06:['Kuiskaa oikealle ”{c}”','kuiskattu-väri','w',1],T07:['Näytä tämä numero oikealla istuvalle: {n}','näytetty-luku','w',2],
T10:['Hauku kerran kuin Hertta','haukku','e',1],T11:['Taputa kahdesti','taputus','e',0],T12:['Osoita pelaajaa {p} ja pidä sormi siinä','osoittaa','p',2],
T13:['Laita sormi nenälle','sormi-nenällä','p',1],T14:['Hymyile leveästi, kunnes saat uuden luvan','hymy','p',1],
T15:['Kysy ääneen ”Paljonko kello on?”','kello','e',1],T16:['Sano ääneen jokin hedelmä','hedelmä','e',0],T17:['Anna ylävitonen vasemmalle','ylävitonen','e',1],
T19:['Kysy ”Onko sauna muuten päällä?”','sauna','e',1],T20:['Kysy ”Milloin syödään?”','ruoka','e',1],T21:['Huokaise ”Joulupukilla tulee kiire”','joulu','e',1],
T22:['Pyydä: ”Toisiko joku vissyn”','vissy','e',1],T23:['Kysy ”Keitetäänkö kahvit?”','kahvi','e',1],T24:['Ilmoita ”Hertta on kissa”','hertta','e',1],
T25:['Ilmoita ”Mimmi on koira”','mimmi','e',1],T26:['Kysy ”Onko kukaan nähnyt Aulikkia?”','aulikki','e',1],T27:['Ilmoita ”Ritva soitti äsken”','ritva','e',1],
T28:['Ilmoita ”Urho lupasi tiskata”','urho','e',1],T29:['Ilmoita ”Anita tulee kylään”','anita','e',1],T30:['Valita ”Petteri hukkasi taas sukkansa”','petteri','e',1],
T31:['Huhuile ”Pinjamiini, oletko se sinä?”','pinjamiini','e',1],T32:['Kehu ”Hilkka leipoo taas pullaa”','hilkka','e',1],
T33:['Jos keskinäytöllä on neliö, sano ”Näytöllä on Paavo Väyrynen”. Muuten paina Jatka.','paavo','c',1],
T34:['Jos keskinäytöllä on lehmä, sano ”Ammuu”. Muuten paina Jatka.','ammuu','c',1],
T37:['Jos keskinäytöllä on koira, hauku kovaan ääneen. Muuten paina Jatka.','haukku','c',1],
T35:['Ilmoita ”Pertta pesee ikkunoita”','pertta','e',1],T36:['Kysy ”Onko Petru jo hereillä?”','petru','e',1],
};
const RELEASE={'nyrkki':'Laske nyrkki','käsi-päässä':'Ota käsi pois pään päältä','seisoo':'Istu alas','osoittaa':'Lopeta osoittaminen','sormi-nenällä':'Ota sormi pois nenältä','hymy':'Saat lopettaa hymyilyn'};
const SAYS=['Etkä ole','Peliaika','(toinen hedelmä)','Löylyä!','Ilman maitoa','Miau','Urho tiskaa','Hyvä lehmä'];
const ev=t=>(w,i)=>w.ev.some(e=>e.tag===t&&e.by!==i), any=t=>(w,i)=>w.st.some((x,j)=>x===t&&j!==i);
const add=n=>s=>{s.num+=n}, say=x=>s=>{s.says.push(x)}, sayGo=x=>s=>{s.says.push(x);s.action='jatka'}, wrong=s=>{s.mode='wrong'};
/* modifikaattorit: sopii, tila, alkuvaihe, teksti, ehto, vaikutus */
const M={
M01:['luku','nyrkki',0,'Jos jollain muulla on nyrkki ilmassa, lisää 3',any('nyrkki'),add(3)],
M02:['luku','seisoo',0,'Jos joku muu seisoo, vähennä 1',any('seisoo'),add(-1)],
M03:['luku','käsi-päässä',2,'Jos vasemmallasi on käsi pään päällä, kerro kahdella',(w,i,l)=>w.st[l]==='käsi-päässä',s=>{s.num*=2}],
M04:['luku','kuiskattu-luku',1,'Jos sinulle kuiskattiin luku, lisää se',(w,i)=>w.in[i].num!=null,(s,w,i)=>{s.num+=w.in[i].num}],
M05:['luku','näytetty-luku',2,'Jos sinulle näytettiin numero, vastaa se numero',(w,i)=>w.in[i].shown!=null,(s,w,i)=>{s.num=w.in[i].shown}],
M06:['luku','nyrkki',1,'Lisää muiden ilmassa olevien nyrkkien määrä',any('nyrkki'),(s,w,i)=>{s.num+=w.st.filter((x,j)=>x==='nyrkki'&&j!==i).length}],
M07:['valinta','hymy',1,'Jos joku muu hymyilee leveästi, valitse väärä vastaus',any('hymy'),wrong],
M08:['väri','kuiskattu-väri',1,'Jos sinulle kuiskattiin väri, valitse se väri',(w,i)=>w.in[i].color!=null,(s,w,i,q)=>{s.mode='fixed';s.idx=q.opts.indexOf(w.in[i].color)}],
M09:['valinta','osoittaa',2,'Jos joku osoittaa sinua, valitse alin vaihtoehto',(w,i)=>w.pt.includes(i),(s,w,i,q)=>{s.mode='fixed';s.idx=q.opts.length-1}],
M10:['balls','haukku',1,'Jos joku haukkui, napauta siniset punaisten sijaan',ev('haukku'),s=>{s.blue=true}],
M11:['order','taputus',0,'Jos joku taputti, napauta käänteisessä järjestyksessä',ev('taputus'),s=>{s.rev=true}],
M12:['kaikki','seisoo',2,'Jos oikealla istuva seisoo, odota 5 sekuntia ennen kuin vastaat',(w,i,l,r)=>w.st[r]==='seisoo',s=>{s.wait=5}],
M13:['kaikki','valmis',0,'Jos joku sanoi ”Olen valmis”, sano ”Etkä ole” ja paina Jatka',ev('valmis'),sayGo('Etkä ole')],
M14:['kaikki','kello',1,'Jos joku kysyi kelloa, sano ”Peliaika” ja vastaa',ev('kello'),say('Peliaika')],
M15:['kaikki','hedelmä',0,'Jos joku sanoi hedelmän, sano toinen hedelmä ja vastaa',ev('hedelmä'),say('(toinen hedelmä)')],
M16:['kaikki','seisoo',1,'Jos joku muu seisoo, paina Ohita',any('seisoo'),s=>{s.action='ohita'}],
M17:['luku','sormi-nenällä',1,'Jos jollain muulla on sormi nenällä, vähennä 2',any('sormi-nenällä'),add(-2)],
M18:['luku','ylävitonen',1,'Jos näit ylävitosen, lisää 5',ev('ylävitonen'),add(5)],
M19:['kaikki','sauna',1,'Jos joku kysyi saunasta, huuda ”Löylyä!” ja vastaa',ev('sauna'),say('Löylyä!')],
M20:['luku','ruoka',1,'Jos joku kysyi ruoasta, lisää 2',ev('ruoka'),add(2)],
M21:['luku','joulu',1,'Jos joku mainitsi Joulupukin, vähennä 1',ev('joulu'),add(-1)],
M22:['valinta','vissy',1,'Jos joku pyysi vissyä, valitse ylin vaihtoehto',ev('vissy'),s=>{s.mode='fixed';s.idx=0}],
M23:['kaikki','kahvi',1,'Jos joku kysyi kahvista, sano ”Ilman maitoa” ja paina Jatka',ev('kahvi'),sayGo('Ilman maitoa')],
M24:['kaikki','hertta',1,'Jos joku mainitsi Hertan, sano ”Miau” ja vastaa',ev('hertta'),say('Miau')],
M25:['valinta','mimmi',1,'Jos joku mainitsi Mimmin, napauta vastausta kahdesti',ev('mimmi'),s=>{s.dbl=true}],
M26:['luku','aulikki',1,'Jos joku mainitsi Aulikin, lisää 4',ev('aulikki'),add(4)],
M27:['valinta','ritva',1,'Jos joku mainitsi Ritvan, valitse väärä vastaus',ev('ritva'),wrong],
M28:['kaikki','urho',1,'Jos joku mainitsi Urhon, sano ”Urho tiskaa” ja paina Jatka',ev('urho'),sayGo('Urho tiskaa')],
M29:['luku','anita',1,'Jos joku mainitsi Anitan, kerro kahdella',ev('anita'),s=>{s.num*=2}],
M30:['luku','petteri',1,'Jos joku mainitsi Petterin, lisää 10',ev('petteri'),add(10)],
M31:['luku','pinjamiini',1,'Jos joku huhuili Pinjamiinia, vastaa nolla',ev('pinjamiini'),s=>{s.num=0}],
M32:['luku','hilkka',1,'Jos joku mainitsi Hilkan, lisää nimen kirjainten määrä',ev('hilkka'),add(6)],
M33:['luku','paavo',1,'Jos joku on maininnut nimen Paavo, lisää 4',ev('paavo'),add(4)],
M34:['kaikki','ammuu',1,'Jos joku sanoi ”Ammuu”, sano ”Hyvä lehmä” ja vastaa',ev('ammuu'),say('Hyvä lehmä')],
M35:['luku','tabletti',1,'Jos keskinäytön kuvio on punainen, lisää 10',w=>w.sym&&w.sym.color==='punainen',add(10)],
M38:['luku','tabletti',1,'Jos keskinäytöllä on ympyrä, vähennä 3',w=>w.sym&&w.sym.shape==='ympyrä',add(-3)],
M36:['luku','pertta',1,'Jos joku mainitsi Pertan, vähennä 4',ev('pertta'),add(-4)],
M37:['luku','petru',1,'Jos joku mainitsi Petrun, lisää 7',ev('petru'),add(7)],
};

const SKIP=['M13','M16','M23','M28'], GO=['M14','M15','M19','M24','M34'], PICK=['M07','M08','M09','M22','M27'], TABLET=['M33','M34','M35','M38','T33','T34','T37'];
/* lause, jonka pelaaja sanoo ennen kuin napauttaa ehtoa */
const SAYOF=Object.fromEntries(Object.keys(M).filter(id=>SKIP.includes(id)||GO.includes(id)).map(id=>{const t={says:[]};M[id][5](t);return [id,t.says[0]]}).filter(x=>x[1]));
const EVT=new Set(Object.values(T).filter(t=>t[2]==='e'||t[2]==='c').map(t=>t[1]));
const WHISPER={M04:'num',M05:'shown',M08:'color'};
const PHASES=['Rento','Kaaos','Superkaaos','Loppurutistus'];
/* Kaaoksen kolme vaihetta. gate = mitkä kortit ovat mukana, mods = ehtoja kortissa keskimäärin, task = tehtävien osuus %,
   maxsh = huutoja ilmassa enintään, truth = kuinka usein suositaan tosia ehtoja %, swap = "vasen on oikea" -väli s (0 = ei), sym = kuvio vaihtuu s */
const STAGE=[
{gate:0,mods:.3,task:30,maxsh:3,truth:78,swap:0,know:20,sym:20},
{gate:2,mods:1.2,task:40,maxsh:6,truth:78,swap:25,know:30,sym:18},
{gate:3,mods:1.9,task:46,maxsh:10,truth:70,swap:12,know:30,sym:15}];
/* säätimet: [avain, nimi, min, max, askel, yksikkö]; prosentit kertovat vaiheiden perusarvoja */
const SLIDERS=[['len','Pelin pituus',120,480,15,'s'],['t1','Kaaos alkaa',15,180,5,'s'],['t2','Superkaaos alkaa',30,420,10,'s'],['maxm','Ehtoja kortissa enintään',1,2,1,'kpl'],['mods','Ehtojen määrä',0,160,10,'%'],['task','Tehtävien määrä',40,160,10,'%'],['shouts','Huutoja ilmassa',20,160,10,'%'],['swap','”Vasen on oikea” -hetkiä',0,200,20,'%'],['know','Tietokysymysten määrä',0,200,20,'%']];
/* vakio on helppo: 60 + 60 + 60 s ja yksi ehto kerrallaan */
const DEFAULT={len:180,t1:60,t2:120,maxm:1,mods:100,task:100,shouts:100,swap:100,know:100};
const FULL={...DEFAULT,len:300,t2:180,maxm:2};
const tuneFrom=o=>{const t={...DEFAULT};for(const [k,,min,max] of SLIDERS)if(o&&Number.isFinite(+o[k]))t[k]=Math.min(max,Math.max(min,+o[k]));return t};
const encodeTune=t=>'JK4-'+SLIDERS.map(x=>t[x[0]]).join('.');
const decodeTune=c=>{const m=/^JK([34])-([\d.]+)$/.exec(String(c).trim());if(!m)return null;const v=m[2].split('.').map(Number);if(m[1]==='3')v.splice(3,0,2);return v.length===SLIDERS.length?tuneFrom(Object.fromEntries(SLIDERS.map((x,i)=>[x[0],v[i]]))):null};
const tuneName=t=>{const c=encodeTune(t);return c===encodeTune(DEFAULT)?'Helppo':c===encodeTune(FULL)?'Täysi kaaos':'Omat säädöt'};
/* vaiheiden alkuhetket; lyhyessä pelissä jokainen vaihe mahtuu silti mukaan */
const starts=t=>{const end=t.len-15,a=Math.min(t.t1,end-40),b=Math.min(end-20,Math.max(a+20,t.t2));return [0,a,b,end]};
const phaseOf=G=>starts(G.tune).reduce((a,s,i)=>G.t>=s?i:a,0);
const stage=G=>{const s=STAGE[Math.min(2,phaseOf(G))],u=G.tune;return {...s,mods:Math.min(u.maxm,s.mods*u.mods/100),task:Math.min(75,s.task*u.task/100),maxsh:Math.max(1,Math.round(s.maxsh*u.shouts/100)),swap:s.swap&&u.swap?s.swap*100/u.swap:0,know:Math.min(90,s.know*u.know/100)}};
/* ensimmäiset sekunnit ovat pelkkiä kysymyksiä */
const warm=G=>G.t>=starts(G.tune)[1]*.35;
const symbol=()=>{const c=pick(COL);return Math.random()<.55?{shape:pick(['neliö','ympyrä','kolmio']),color:c}:{animal:pick(['lehmä','kissa','koira'])}};
const newDecks=()=>({K:[],T:[],M:[]});
function drawFrom(G,k,all,ok){let d=G.decks[k],i=d.findIndex(ok);if(i<0){const f=shuf(all.filter(x=>ok(x)&&!d.includes(x)));if(!f.length)return null;i=d.length;d.push(...f)}return d.splice(i,1)[0]}
/* events = kuittaamattomat huudot {tag,by,s,at}; shouted = tässä pelissä jo kuullut huudot */
function create(cfg,decks){const n=cfg.names.length,tune=tuneFrom(cfg.tune);const G={cfg,tune,n,t:0,seq:0,fbSeq:0,score:0,streak:0,best:0,acks:0,oops:0,mistakes:[],events:[],shouted:{},hist:[],histAt:0,decks:decks||newDecks(),sym:cfg.tablet?symbol():null,symAt:STAGE[0].sym,swapUntil:0,eventAt:starts(tune)[1]+15,noised:false,over:false,finale:null,stats:{cards:0,mods:0,trueMods:0,wrong:0,shouts:0,maxsh:0},
players:cfg.names.map(name=>({name,off:false,state:null,since:0,target:null,in:{},inBy:{},had:{},card:null,done:0,noise:false,fb:null}))};
G.players.forEach((p,i)=>draw(G,i));return G}
function world(G){return {st:G.players.map(p=>p.state),pt:G.players.map(p=>p.state==='osoittaa'?p.target:null),in:G.players.map(p=>({...p.in})),ev:G.events.map(e=>({tag:e.tag,by:e.by})),sym:G.sym&&{...G.sym}}}
const nb=(G,i,swap)=>{const l=(i+1)%G.n,r=(i+G.n-1)%G.n;return swap?[r,l]:[l,r]};
/* flip: {id:true/false} pakottaa ehdon (syyn selvitys) */
function expected(G,i,card,w,flip){const q=card.q,s={action:'answer',num:q.v,mode:'correct',says:[],wait:0,blue:false,rev:false,dbl:false,why:[]};const [l,r]=nb(G,i,card.swap);
for(const id of card.mods){const m=M[id],yes=flip&&id in flip?flip[id]:!!m[4](w,i,l,r);s.why.push({id,yes});if(yes)m[5](s,w,i,q)}return s}
const same=(a,b)=>a.length===b.length&&a.every((x,j)=>x===b[j]);
function judge(q,s,a){const says=a.says||[];if(s.wait&&a.after<s.wait)return 'Piti odottaa 5 sekuntia.';
const miss=s.says.filter(x=>!says.includes(x));if(miss.length)return `Piti sanoa ”${miss.join('” ja ”')}” ja napauttaa ehtoa.`;if(says.some(x=>!s.says.includes(x)))return 'Napautit ehtoa turhaan.';
if(a.action!==s.action)return s.action==='jatka'?'Piti painaa Jatka.':s.action==='ohita'?'Piti painaa Ohita.':'Piti vastata kysymykseen.';
if(s.action!=='answer')return null;
if(q.type==='luku')return a.value===s.num?null:`Oikea vastaus oli ${s.num}.`;
if(q.type==='valinta'){const ok=s.mode==='wrong'?a.value!==q.v&&a.value>=0:a.value===(s.mode==='fixed'?s.idx:q.v);if(!ok)return s.mode==='wrong'?'Piti valita väärä vastaus.':`Piti valita ”${q.opts[s.mode==='fixed'?s.idx:q.v]}”.`;if(!!a.double!==s.dbl)return s.dbl?'Piti napauttaa kahdesti.':'Yksi napautus olisi riittänyt.';return null}
const v=a.value;if(q.kind==='balls'){const want=q.items.map((c,j)=>c===(s.blue?'b':'r')?j:-1).filter(j=>j>=0);return same([...v].sort((x,y)=>x-y),want)?null:`Piti napauttaa kaikki ${s.blue?'siniset':'punaiset'}.`}
if(q.kind==='order'){const want=s.rev?[5,4,3,2,1]:[1,2,3,4,5];return same(v,want)?null:`Oikea järjestys: ${want.join(' ')}.`}
if(q.kind==='max')return v===Math.max(...q.items)?null:`Suurin oli ${Math.max(...q.items)}.`;
if(q.kind==='animals'){const want=q.items.map((c,j)=>ANIM.includes(c)?j:-1).filter(j=>j>=0);return same([...v].sort((x,y)=>x-y),want)?null:'Piti valita juuri eläimet.'}
if(q.kind==='knock')return v===3?null:'Ovikelloa piti soittaa 3 kertaa.';
return v==='ylös'?null:'Piti pyyhkäistä ylöspäin.'}
/* oikea syöte annetulle odotukselle (botit ja testit) */
function solve(q,s){const a={action:s.action,says:s.says.slice(),after:99,double:s.dbl};if(s.action!=='answer')return a;
if(q.type==='luku')a.value=s.num;else if(q.type==='valinta')a.value=s.mode==='wrong'?(q.v+1)%q.opts.length:s.mode==='fixed'?s.idx:q.v;
else if(q.kind==='balls')a.value=q.items.map((c,j)=>c===(s.blue?'b':'r')?j:-1).filter(j=>j>=0);else if(q.kind==='order')a.value=s.rev?[5,4,3,2,1]:[1,2,3,4,5];
else if(q.kind==='max')a.value=Math.max(...q.items);else if(q.kind==='animals')a.value=q.items.map((c,j)=>ANIM.includes(c)?j:-1).filter(j=>j>=0);else if(q.kind==='knock')a.value=3;else a.value='ylös';return a}

function fits(id,q){const f=M[id][0];return f==='kaikki'||f===q.type||(f==='väri'&&q.colors)||f===q.kind}
/* Reiluus: kuitattua huutoa ei kysytä ennen kuin se huudetaan uudestaan, ja samaa huutoa kysytään kerrallaan yhdeltä. */
function fair(G,i,id){const tag=M[id][1],p=G.players[i];if(WHISPER[id])return p.in[WHISPER[id]]!=null||!p.had[WHISPER[id]];if(!EVT.has(tag))return true;
if(G.players.some((o,j)=>j!==i&&o.card&&o.card.kind==='q'&&o.card.mods.includes(id)))return false;
const act=G.events.filter(e=>e.tag===tag);return act.length?act.some(e=>e.by!==i):!G.shouted[tag]}
function chooseMods(G,i,q,count,swap){const S=stage(G),w=world(G),[l,r]=nb(G,i,swap),mods=[],p=G.players[i],has=a=>mods.some(x=>a.includes(x));
const ok=id=>fits(id,q)&&!mods.includes(id)&&(G.cfg.tablet||!TABLET.includes(id))&&M[id][2]<=S.gate&&fair(G,i,id)&&!(SKIP.includes(id)&&(has(SKIP)||has(GO)))&&!(GO.includes(id)&&has(SKIP))&&!(PICK.includes(id)&&has(PICK));
const forced=p.in.num!=null?'M04':p.in.shown!=null?'M05':p.in.color!=null?'M08':null;if(forced&&count&&fits(forced,q))mods.push(forced);
while(mods.length<count){const want=Math.random()*100<S.truth;
/* tosista ehdoista puolet varataan kuittaamattomille huudoille */
const live=want&&Math.random()<.5?drawFrom(G,'M',Object.keys(M),x=>ok(x)&&EVT.has(M[x][1])&&!!M[x][4](w,i,l,r)):null;
const id=live||drawFrom(G,'M',Object.keys(M),x=>ok(x)&&!!M[x][4](w,i,l,r)===want)||drawFrom(G,'M',Object.keys(M),ok);if(!id)break;mods.push(id)}
return mods}
const open=G=>G.players.map(p=>p.card).filter(c=>c&&c.kind==='task');
function taskOk(G,i,id){const [,tag,type,ph]=T[id],p=G.players[i];if(ph>stage(G).gate||(!G.cfg.tablet&&TABLET.includes(id)))return false;if(type==='p')return !p.state;
const o=open(G);if(type==='w'){const [l,r]=nb(G,i,G.t<G.swapUntil),k=id==='T05'?l:r,t=G.players[k];return !t.off&&!Object.keys(t.in).length&&!o.some(c=>c.to===k)}
if(o.some(c=>c.tag===tag)||G.events.some(e=>e.tag===tag))return false;return G.events.length+o.filter(c=>EVT.has(c.tag)).length<stage(G).maxsh}
function makeTask(G,i,id,swap){const [text,tag,type]=T[id],others=G.players.map((_,j)=>j).filter(j=>j!==i&&!G.players[j].off),d={n:R(2,9),c:pick(COL),p:others.length?pick(others):(i+1)%G.n};if(id==='T05')d.n=R(2,5);
const [l,r]=nb(G,i,swap);return {kind:'task',tid:id,tag,type,d,swap,to:type==='w'?(id==='T05'?l:r):null,text:text.replace('{n}',d.n).replace('{c}',d.c).replace('{p}',G.players[d.p].name)}}
function makeQ(G,i,qid,mods,swap){return {kind:'q',qid,q:Q[qid](),mods,swap}}
const KNOW=k=>+k.slice(1)>=25&&+k.slice(1)<=41;
function draw(G,i){const p=G.players[i],U=stage(G),swap=G.t<G.swapUntil;let c=null;p.card=null;if(p.off)return;
if(p.state&&p.done-p.since>=2&&Math.random()<.45)c={kind:'release',tag:p.state,text:RELEASE[p.state]};
if(!c&&(p.noise||(warm(G)&&Math.random()*100<U.task))){const id=drawFrom(G,'T',Object.keys(T),x=>taskOk(G,i,x)&&(!p.noise||['e','p'].includes(T[x][2])));if(id){c=makeTask(G,i,id,swap);p.noise=false}}
if(!c){let count=0;if(warm(G)){const e=U.mods;count=Math.floor(e)+(Math.random()<e%1?1:0)}
const color=p.in.color!=null&&count;const know=Math.random()*100<U.know;const qid=color?drawFrom(G,'K',Object.keys(Q),x=>x==='K09'||x==='K15'):drawFrom(G,'K',Object.keys(Q),x=>KNOW(x)===know);c=makeQ(G,i,qid,[],swap);c.mods=chooseMods(G,i,c.q,count,swap)}
c.uid=++G.seq;c.born=G.t;p.card=c}
const fmt=t=>`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,'0')}`;
function score(G,ok){if(ok){G.score++;G.streak++;G.best=Math.max(G.best,G.streak);if(G.streak%5===0)G.score+=2}else{G.score=Math.max(0,G.score-1);G.streak=0;G.oops++}}
const symNeed=(sym,tid)=>!!sym&&(tid==='T33'?sym.shape==='neliö':sym.animal===(tid==='T37'?'koira':'lehmä'));
const quote=t=>{const m=t.match(/”(.+?)”/);return m?m[1]:t};
const EVS={haukku:'Hau!',taputus:'taputus','ylävitonen':'ylävitonen','hedelmä':'jokin hedelmä'};
function shout(G,i,c){G.shouted[c.tag]=true;G.stats.shouts++;if(c.acked)return;G.events.push({tag:c.tag,by:i,s:EVS[c.tag]||quote(c.text),at:G.t});G.stats.maxsh=Math.max(G.stats.maxsh,G.events.length)}
function doTask(G,i,c,a){const p=G.players[i];if(c.kind==='release'){if(p.state===c.tag){p.state=null;p.target=null}return null}
if(c.type==='c'){const did=a.action==='tein',need=symNeed(G.sym,c.tid);if(did&&!G.events.some(e=>e.tag===c.tag))shout(G,i,c);if(did!==need&&!G.hist.some(h=>symNeed(h.w.sym,c.tid)===did))return need?'Keskinäytön kuvio vaati huutamaan, etkö katsonut!?':'Keskinäytöllä ei ollut oikeaa kuviota. Piti painaa Jatka.';return null}
if(c.type==='p'){p.state=c.tag;p.since=p.done;p.target=c.tid==='T12'?c.d.p:null}
else if(c.type==='w'){const o=G.players[c.to],k=c.tid==='T05'?'num':c.tid==='T06'?'color':'shown';if(!c.acked){o.in[k]=k==='color'?c.d.c:c.d.n;o.inBy[k]=i}o.had[k]=true}
else shout(G,i,c);return null}
/* Muiden keskeneräiset tehtävät: teko on voitu jo tehdä, vaikka nappia ei ole vielä painettu. */
function variants(G,i){let ws=[{w:world(G),used:[]}];G.players.forEach((p,j)=>{const c=p.card;if(j===i||!c||c.kind==='q'||G.t-c.born<1)return;
ws=ws.concat(ws.map(({w,used})=>{const v={st:w.st.slice(),pt:w.pt.slice(),in:w.in.map(x=>({...x})),ev:w.ev.slice(),sym:w.sym};
if(c.kind==='release'){v.st[j]=null;v.pt[j]=null}else if(c.type==='p'){v.st[j]=c.tag;v.pt[j]=c.tid==='T12'?c.d.p:null}else if(c.type==='w')v.in[c.to][c.tid==='T05'?'num':c.tid==='T06'?'color':'shown']=c.tid==='T06'?c.d.c:c.d.n;else v.ev.push({tag:c.tag,by:j});
return {w:v,used:[...used,j]}}))});return ws}
const EVB={'hedelmä':'sanoi ääneen hedelmän',haukku:'haukkui',taputus:'taputti kahdesti','ylävitonen':'antoi ylävitosen'},STB={'nyrkki':'piti nyrkkiä ilmassa','käsi-päässä':'piti kättä pään päällä','seisoo':'seisoi','osoittaa':'osoitti sinua','sormi-nenällä':'piti sormea nenällä','hymy':'hymyili leveästi'};
function blameText(G,i,id,w,card){const tag=M[id][1],P=G.players,[l,r]=nb(G,i,card.swap);
if(EVT.has(tag)){const e=[...G.events].reverse().find(e=>e.tag===tag&&e.by!==i);if(!e)return null;return EVB[tag]?`${P[e.by].name} ${EVB[tag]} aikaisemmin, etkö huomioinut tätä!?`:`${P[e.by].name} oli huutanut ”${e.s}” aikaisemmin, etkö huomioinut tätä!?`}
const k=WHISPER[id];if(k){const by=P[P[i].inBy[k]];return by&&P[i].in[k]!=null?(k==='shown'?`${by.name} näytti sinulle numeron ${P[i].in[k]}, etkö katsonut!?`:`${by.name} kuiskasi sinulle ”${k==='num'?'plus ':''}${P[i].in[k]}”, etkö kuunnellut!?`):null}
if(id==='M35')return 'Keskinäytön kuvio oli punainen, etkö katsonut!?';if(id==='M38')return 'Keskinäytöllä oli ympyrä, etkö katsonut!?';
const j=id==='M03'?l:id==='M12'?r:id==='M09'?w.pt.indexOf(i):w.st.findIndex((x,j)=>x===tag&&j!==i);return j>=0?`${P[j].name} ${STB[tag]}, etkö huomannut!?`:null}
/* Etsi huomiotta jäänyt ehto: vastaus olisi ollut oikein ilman sitä. */
function explain(G,i,c,a,w){const s=expected(G,i,c,w),yes=s.why.filter(x=>x.yes).map(x=>x.id),ok=f=>!judge(c.q,expected(G,i,c,w,f),a);
for(const id of yes)if(ok({[id]:false}))return blameText(G,i,id,w,c);if(yes.length>1&&ok(Object.fromEntries(yes.map(x=>[x,false]))))return yes.map(id=>blameText(G,i,id,w,c)).filter(Boolean).join(' ');
for(const x of s.why)if(!x.yes&&ok({[x.id]:true}))return `Tämä ei ollut voimassa: ”${M[x.id][3]}”.`;
for(const id of yes){const t={says:[]};if(SKIP.includes(id)||GO.includes(id)){M[id][5](t);if(t.says.some(x=>!(a.says||[]).includes(x)))return blameText(G,i,id,w,c)}}return null}
function submit(G,i,a){const p=G.players[i],c=p.card;if(G.over||G.finale||!c)return null;let err=null,blame=null,ack=[];
if(c.kind!=='q'){err=doTask(G,i,c,a);if(err)score(G,false);else if(c.type==='c')score(G,true)}
else{const q=c.q;if(a.after==null)a.after=G.t-c.born;const w=world(G),now=expected(G,i,c,w);let s=now,used=[];err=judge(q,now,a);
if(err){const v=variants(G,i).slice(1).find(v=>!judge(q,expected(G,i,c,v.w),a));if(v){err=null;used=v.used;s=expected(G,i,c,v.w)}}
if(err){const h=G.hist.find(h=>!judge(q,expected(G,i,c,h.w),a));if(h){err=null;s=expected(G,i,c,h.w)}}
if(err)blame=explain(G,i,c,a,w);score(G,!err);G.stats.cards++;if(err)G.stats.wrong++;G.stats.mods+=c.mods.length;G.stats.trueMods+=now.why.filter(x=>x.yes).length;
if(!err)for(const x of s.why)if(x.yes){const tag=M[x.id][1],k=WHISPER[x.id];if(EVT.has(tag)){for(const e of G.events.filter(e=>e.tag===tag&&e.by!==i)){ack.push(G.players[e.by].name);G.acks++}G.events=G.events.filter(e=>e.tag!==tag||e.by===i);
for(const j of used){const o=G.players[j].card;if(o&&o.tag===tag){o.acked=true;G.shouted[tag]=true;ack.push(G.players[j].name);G.acks++}}}
if(k){delete p.in[k];for(const j of used){const o=G.players[j].card;if(o&&o.type==='w'&&o.to===i){o.acked=true;p.had[k]=true}}}}
if(err)for(const x of now.why)if(x.yes&&WHISPER[x.id])delete p.in[WHISPER[x.id]]}
if(err)G.mistakes.push({who:p.name,text:c.kind==='q'?c.q.text:c.text,mods:c.kind==='q'?c.mods.map(id=>M[id][3]):[],why:blame||err});
p.fb={id:++G.fbSeq,ok:!err,s:err?err:ack.length?`Oikein! Kuittasit: ${ack.join(', ')}`:c.kind==='q'?'Oikein!':'Tehty',blame};p.done++;draw(G,i);return {ok:!err,err,blame,ack}}
function setOff(G,i,off){const p=G.players[i];if(p.off===off)return;p.off=off;if(off){const c=p.card;if(c&&c.kind==='task'&&EVT.has(c.tag))G.shouted[c.tag]=true;if(c&&c.type==='w')G.players[c.to].had[c.tid==='T05'?'num':c.tid==='T06'?'color':'shown']=true;p.state=null;p.target=null;p.in={};p.card=null}else if(!G.finale)draw(G,i)}
function tick(G,dt){if(G.over||G.finale)return;G.t+=dt;const U=stage(G),ph=phaseOf(G);
if(ph>=3){startFinale(G);return}
if(G.sym&&G.t>=G.symAt){G.sym=symbol();G.symAt=G.t+U.sym*(.85+Math.random()*.3)}
if(ph>=1&&!G.noised){G.noised=true;G.players.forEach(p=>p.noise=true)}
if(U.swap&&ph>=1&&G.t>=G.eventAt){G.swapUntil=G.t+10;G.eventAt=G.t+10+U.swap}
if(G.t-G.histAt>=.4){G.histAt=G.t;G.hist.push({t:G.t,w:world(G)})}G.hist=G.hist.filter(h=>G.t-h.t<=(G.cfg.grace||5))}
/* loppurutistus: ehto riippuu vain sormista, ei asennoista */
const FM=[['Jos joku näyttää nollaa, lisää 3',f=>f.includes(0),3],['Jos vähintään kaksi näyttää samaa määrää, vähennä 2',f=>new Set(f).size<f.length,-2],['Jos joku näyttää viittä, lisää 5',f=>f.includes(5),5],['Jos kukaan ei näytä ykköstä, lisää 1',f=>!f.includes(1),1]];
function startFinale(G){G.t=Math.max(G.t,G.tune.len-15);const act=G.players.map((_,i)=>i).filter(i=>!G.players[i].off),k=act.length?R(0,act.length-1):0;G.players.forEach(p=>{p.state=null;p.card=null});
G.finale={kind:Math.random()<.65?'fingers':'order',fingers:G.players.map(()=>null),mod:R(0,FM.length-1),order:[...act.slice(k),...act.slice(0,k)],tapped:[],shown:false}}
const finaleSum=f=>{const v=f.fingers.filter(x=>x!=null),m=FM[f.mod];return v.reduce((a,b)=>a+b,0)+(m[1](v)?m[2]:0)};
function finaleAnswer(G,v){const f=G.finale;if(G.over)return;const ok=f.kind==='fingers'?v===finaleSum(f):v===true;f.ok=ok;
if(ok)G.score+=3;else{score(G,false);G.mistakes.push({who:'Kaikki',text:'Loppurutistus',mods:f.kind==='fingers'?[FM[f.mod][0]]:[],why:f.kind==='fingers'?`Oikea summa oli ${finaleSum(f)}.`:'Järjestys meni sekaisin.'})}G.over=true;return ok}
return {Q,T,M,FM,SAYS,SAYOF,EVT,PHASES,SLIDERS,DEFAULT,FULL,tuneName,STAGE,stage,TABLET,SKIP,GO,WHISPER,tuneFrom,encodeTune,decodeTune,starts,create,tick,submit,setOff,expected,world,solve,judge,phaseOf,fmt,fits,makeTask,makeQ,symNeed,finaleSum,finaleAnswer,startFinale,newDecks};
})();
if(typeof module!=='undefined')module.exports=Engine;
