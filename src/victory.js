/* Voittosivun asteikko on 80–100 %. 80 % = maailmanloppu, 100 % = joulurauha.
   Raakatulos (oikeat vastaukset, kuittaamattomat huudot vähentävät) 50–100 % venytetään tälle välille. */
const scalePct=raw=>Math.round(80+20*Math.min(1,Math.max(0,(raw-50)/50)));
/* [alaraja %, otsikko, [toivotuksia]]. Peli arpoo yhden toivotuksen osuvasta luokasta. */
const WISHES=[
[100,'Epäilyttävän täydellistä',['Kaikki meni oikein. Joulupukki on pyytänyt tarkistuslaskentaa.','Täydellinen joulu. Tästä ei jää yhtään tarinaa kerrottavaksi.','Kuusi on suorassa. Tontut katsovat teitä nyt vähän eri tavalla.']],
[98,'Melkein joulurauha',['Vain yksi pallo putosi kuusesta. Se oli tosin mummon vanhin.','Kinkku onnistui, tunnelma onnistui, joku vain söi suklaakalenterin loppuun.','Lähes virheetöntä. Se pieni särö teissä tekee joulusta inhimillisen.']],
[96,'Kelpo joulu, kai',['Kuusi on vähän vinossa. Niin on moni muukin täällä.','Ihan hyvä. Näin sanoi isäkin villasukistaan, seitsemättä vuotta.','Glögi kiehui yli, mutta tuoksu jäi. Niin meistäkin joskus.']],
[94,'Kuusi nojaa menneeseen',['Kuusi nojaa. Älkää katsoko sitä liian pitkään, se huomaa.','Lahjat menivät perille. Eivät oikeille ihmisille, mutta perille.','Rosolli jäi. Rosolli jää aina.']],
[92,'Vain joulupuu kaatui',['Vain joulupuu kaatui, siis ihan hyvä tulos, kai...','Kuusi on nyt vaakatasossa. Sen alle mahtuu enemmän lahjoja, jos sellaisia tulee.','Kuusi kaatui hiljaa ja arvokkaasti. Ottakaamme siitä mallia.']],
[90,'Koira söi kinkun',['Koira söi kinkun. Se on ainoa, joka tänä jouluna sai mitä toivoi.','Joulupöydässä oli tunnelmaa ja yksi tyhjä vati. Koira ei katso silmiin.','Koira juoksee yhä. Kukaan ei tiedä mitä pakoon, mutta se vaikuttaa viisaalta.']],
[88,'Lumiukko menetti päänsä',['Lumiukko menetti päänsä. Muut ovat menettämässä omansa vuorollaan.','Pukki kurkisti ikkunasta, huokaisi ja jatkoi matkaa.','Joku jätti oven auki. Nyt on ainakin valkea joulu, eteisessä.']],
[86,'Reki teki pakkolaskun',['Reki teki pakkolaskun. Lahjat ovat nyt laajalla alueella ja jokseenkin tasa-arvoisesti.','Petteri on palauttanut punaisen nenänsä ja hakenut töitä kesäkohteesta.','Radiossa soi kaunis laulu. Kukaan ei uskalla mennä sammuttamaan sitä.']],
[84,'Kuusi savuaa',['Kuusi savuaa hieman. Sanokaamme sitä tunnelmavalaistukseksi.','Palovaroitin lauloi, ja se oli illan kaunein esitys.','Taivas on lämpimän punainen. Se ei ole auringonlasku, mutta kaunis silti.']],
[82,'Piparit putoavat taivaalta',['Taivaalta sataa palavia pipareita. Lapsuudessa tätä olisi sanottu ihmeeksi.','Piparitalo on nyt pipariraunio. Siitä on kuitenkin hyvät näkymät.','Tontut ovat evakuoineet itsensä. Pöydälle jäi lappu: ”Kiitos tästä vuodesta.”']],
[80,'Kuusi palaa, valot räpsyvät',['Kuusi palaa, valot räpsyvät ja taivas on punainen. Mutta olipahan lämmin joulu.','Jos kukaan ei kysy, sanotaan että oli sähkökatko.','Kuusi, kinkku, koira, toivo. Tässä järjestyksessä. Hyvää joulua kuitenkin.']]];
const wishFor=p=>{const w=WISHES.find(x=>p>=x[0])||WISHES[WISHES.length-1];return {t:w[1],s:w[2][Math.random()*w[2].length|0]}};
/* siluettikuva: tuho d kasvaa 0:sta (100 %) 1:een (80 %) */
const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.substr(i,2),16)*(1-t)+parseInt(b.substr(i,2),16)*t).toString(16).padStart(2,'0')).join('');
const ramp=(c,d)=>{const x=Math.min(.999,Math.max(0,d))*(c.length-1),i=x|0;return mix(c[i],c[i+1],x-i)};
const FLAME=(x,y,s,c='')=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="flame ${c}"><path d="M0 0Q-15-4-12-19Q-9-15-7-16Q-9-31 3-42Q2-30 9-25Q11-28 10-32Q18-20 14-9Q11 0 0 0Z" fill="#ff7a1f"/><path d="M1-1Q-8-4-6-13Q-1-14 1-25Q9-15 8-8Q7-1 1-1Z" fill="#ffd84d"/></g></g>`;
const BOOMSIL=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s}) translate(-50 -50)">${G_BOOM}</g>`;
function victorySvg(p){const d=Math.min(1,Math.max(0,(100-p)/20)),at=t=>d>=t-.001,ink=ramp(['#071d1b','#120f1c','#170507'],d),win=at(.9)?'#ff9a3d':'#ffd977';
const treeRot=at(.4)?84:d*60,burn=at(.95)?1:at(.8)?.6:0,tx=at(.4)?196:222;
const lights=[[-8,-24],[7,-34],[-3,-46],[13,-16],[2,-12],[-15,-12],[4,-56]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="2.3" fill="${['#ffd34d','#ff5a5f','#7fd6ff'][i%3]}" ${at(.9)?`class="flick f${i%3}"`:''} ${at(.6)&&i%3===1?'opacity=".15"':''}/>`).join('');
const windows=[[52,112],[76,112],[64,88]].map(([x,y],i)=>`<rect x="${x}" y="${y}" width="13" height="14" fill="${at(.7)&&i===1?ink:win}" ${at(.7)?`class="flick f${i}"`:''}/><path d="M${x+6.5} ${y}v14M${x} ${y+7}h13" stroke="${ink}" stroke-width="1.6"/>`).join('');
const cookie=(x,y,s)=>`<g transform="translate(${x} ${y}) rotate(-38)"><path d="M6-5L${62*s}-2L6 5Z" fill="#ff8a2a" opacity=".85"/><path d="M4-3L${38*s}-1L4 3Z" fill="#ffe07a"/><g transform="scale(${.38*s}) translate(-30 -30)">${G_COOKIE.replace(/#b9703a/g,ink).replace(/#fff/g,'#ff9a3d')}</g></g>`;
const deer=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="9" ry="4"/><path d="M7-2L13-10L17-9L12 1ZM13-10l-3-6M13-10l3-7M-6 3L-10 11M-3 3L-5 12M5 3L10 10M7 2L13 8" stroke="${ink}" stroke-width="1.8" fill="${ink}" stroke-linecap="round"/></g>`;
const sleigh='<path d="M-14-6Q-12 4-2 4H12Q18 4 18-4M-14 9H16Q22 9 22 4M-6 4v5M10 4v5" stroke="INK" stroke-width="2.4" fill="none"/><path d="M-14-6Q-12 4-2 4H12L14-6H2L0-2H-8Z" fill="INK"/><circle cx="4" cy="-9" r="4.5" fill="INK"/><path d="M0-12L10-20L8-11Z" fill="INK"/>'.replaceAll('INK',ink);
const gid='g'+p;return svg('0 0 320 200',`<defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${ramp(['#0d2b4a','#2b1f4d','#5a0a14'],d)}"/><stop offset=".6" stop-color="${ramp(['#1f5c6b','#8a3a5c','#c71f1a'],d)}"/><stop offset="1" stop-color="${ramp(['#8fc4b7','#ef8a5a','#ff9a2e'],d)}"/></linearGradient></defs>
<rect width="320" height="200" fill="url(#${gid})"/>${[[20,20],[60,38],[110,16],[150,44],[186,20],[300,60],[286,18],[34,62],[130,66],[90,54]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.5" fill="#fff" opacity="${(.95*(1-d)).toFixed(2)}"/>`).join('')}
<circle cx="250" cy="48" r="${22+d*10}" fill="${ramp(['#fff6d8','#ffc98a','#ff3b1f'],d)}"/>
${at(.5)?[[40,44,46],[128,28,58],[214,74,50],[296,34,48]].slice(0,1+Math.floor((d-.5)*6.1)).map(([x,y,w])=>`<path d="M${x-w} ${y}q${w*.3}-18 ${w*.7}-8q${w*.3}-16 ${w*.7}-2q${w*.4}-6 ${w*.6} 10Z" fill="${ink}" opacity=".5"/>`).join(''):''}
${d<.65?`<g transform="translate(${236-d*60} ${48+d*46}) rotate(${-8+d*30})" fill="${ink}">${deer(38,2,.8)}${deer(62,-2,.8)}<path d="M20 0L60-3" stroke="${ink}"/>${sleigh}</g>`:''}
<path d="M0 142L34 118L58 136L96 108L140 140L178 116L222 142L262 112L320 140V200H0Z" fill="${ink}" opacity=".38"/>
${at(.8)?BOOMSIL(28,122,.42)+(at(.95)?BOOMSIL(290,112,.62)+BOOMSIL(146,118,.36):''):''}
<g fill="${ink}"><path d="M40 160V104L70 74L100 104V160Z"/><path d="M32 108L70 70L108 108L103 113L70 80L37 113Z"/><path d="${at(.7)?'M88 90L98 70L108 76L96 98Z':'M86 92V68H97V100Z'}"/></g>${windows}<rect x="64" y="136" width="12" height="24" fill="${mix(win,ink,.45)}"/>
${d<.3?'<path d="M91 62q-7-8 0-15t0-15" stroke="#fff" stroke-width="3" fill="none" opacity=".35" stroke-linecap="round"/>':''}${at(.6)?`<path d="M70 104l7 11-9 9 10 14" stroke="${ramp(['#ff9a3d','#ffd84d'],d)}" stroke-width="2" fill="none"/>`:''}
${at(.9)?FLAME(56,88,.62,'b')+FLAME(86,92,.85):''}
<path d="M0 158Q60 148 120 157T240 155T320 157V200H0Z" fill="${ink}"/>
<g transform="translate(${tx} 160) rotate(${treeRot.toFixed(0)})"><path d="M-4 0V-9H4V0ZM0-74L15-50H9L22-31H14L28-9H-28L-14-31H-22L-9-50H-15Z" fill="${ink}" stroke="${at(.4)?ramp(['#ffb36b','#ff8a3d'],d):'none'}" stroke-width=".8"/>${lights}<path d="M0-84l2.6 6 6.4.6-4.8 4.2 1.4 6.4L0-70.200l-5.600 3.400 1.400-6.400-4.800-4.200 6.400-.6Z" fill="#ffd34d"/></g>
${burn?[[212,158,.8],[232,157,1.150],[252,158,1],[270,158,.6]].slice(0,burn===1?4:2).map(([x,y,s],i)=>FLAME(x,y,s*(burn===1?1.25:.7),i%2?'b':'')).join(''):''}${at(.75)?'<path d="M236 122q-14-14 0-28t0-28q-8-12 2-22" stroke="#120507" stroke-width="9" fill="none" opacity=".45" stroke-linecap="round"/>':''}
<g fill="${ink}" transform="translate(140 158)"><circle cy="-8" r="10"/>${at(.6)?`<circle cx="22" cy="-5" r="6.500"/><path d="M27-10l8 3-3 7-8-3Z"/>`:'<circle cy="-23" r="7"/><path d="M-7-28H7V-31H4V-39H-4V-31H-7Z"/>'}<path d="M-9-11L-19-18M9-11L19-19" stroke="${ink}" stroke-width="1.800"/></g>
${at(.65)?`<g transform="translate(290 154) rotate(38)">${sleigh}</g>`:''}
${at(.5)?`<g transform="translate(${at(.8)?168:150} 142) scale(.3)" class="sil">${G_DOG.replace(/#(d79a62|b8773f|a0642f|fbe6cb|8a5230|174f38|b3202f|2a1a17|ee6f86)/g,ink)}</g>`:''}
${at(.9)?cookie(120,62,1)+cookie(184,96,.75)+cookie(40,40,.8)+(at(.95)?cookie(262,88,.9)+cookie(206,36,.6):''):''}
${at(.85)?`<path d="M104 200L114 184L108 178L122 166M118 200L126 188L140 182M262 200L254 186L264 176L258 168" stroke="#ff7a1f" stroke-width="${at(.95)?3.500:2}" fill="none" stroke-linejoin="round"/>`:''}
${d<.45?[[24,30],[76,70],[160,90],[206,60],[270,96],[120,110],[300,124]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.400" fill="#fff" opacity=".8"/>`).join(''):''}`,'class="vsc"')}
