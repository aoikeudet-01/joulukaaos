# joulukaaos! – projektin tiivistelmä

Tämä tiedosto korvaa aiemman keskustelun. Lue tämä ensin, älä vanhoja viestejä. Päivitä tätä, kun päätökset muuttuvat.
Tila: 25.12.2026. Käyttäjä kirjoittaa suomeksi ja puhelimella, joten vastaa suomeksi ja lyhyesti.

## Mikä peli on

Suomenkielinen perhepeli 3–6 pelaajalle. Pelaajat istuvat ringissä, ja jokaisella on oma puhelin (Android tai iPhone). Peli kestää vakiona 3 minuuttia ja on yhteistyöpeli: pisteet ovat yhteiset. Puhelin antaa helppoja kysymyksiä ja tehtäviä. Ehdot (modifikaattorit) muuttavat oikeaa vastausta sen mukaan, mitä muut tekevät ja huutavat.

- Peli: https://aoikeudet-01.github.io/joulukaaos/ (GitHub Pages, haara `main`, kansio `/`)
- Tietokanta: Firebase Realtime Database, osoite tiedostossa `build.py`
- Julkaisu: push haaraan `main` päivittää pelin muutamassa minuutissa. Kaikkien pelaajien pitää ladata sivu uudelleen.

## Käyttäjän päätökset

- Nimi on joulukaaos!. Teema on jouluinen ja elegantti, mutta kaaos näkyy: räjähdyksiä, lentäviä leluja ja pipareita, kaatuva kuusi ja juokseva koira.
- Vain peli. Ei botteja, simulaattoria eikä testiversiota.
- Mokasta näkyy kaikille ”Voi pyllyn pieru, joku mokasi!”. Mokaajalle kerrotaan syy, esimerkiksi ”Ville oli huutanut ”Mimmi on koira” aikaisemmin, etkö huomioinut tätä!?”
- Hertan ja Mimmin ristiriidat (Hertta on koira, mutta huudetaan ”Hertta on kissa”) sekä ”Miau” ovat tarkoituksellista hämmennystä. Älä korjaa niitä.
- Muilta saa kysyä vastauksia. Ei hämäyskortteja, harjoituskierrosta eikä puhetta tai ääniä laitteista.
- Ei tehtäviä, jotka estävät pelaamisen (puhelin alaspäin, kaksi kättä ylhäällä pitkään).
- Näkymän pitää mahtua ruudulle ilman vieritystä kesken pelin.
- Kysy ennen koodaamista, kun käyttäjä pyytää sitä.

## Säännöt

- **Vaiheet, vakio ”Helppo”:** 60 + 60 + 60 s (rento, kaaos, superkaaos) ja enintään 1 ehto kortissa. Loppurutistus on superkaaoksen viimeiset 15 s. Asetuksissa on myös ”Täysi kaaos”: 5 min (60 + 120 + 120 s) ja enintään 2 ehtoa, sekä säätimet. Voimakkuudet ovat taulukossa `STAGE`, vakiot `DEFAULT` ja `FULL`.
- **Huudot:** monta voi olla voimassa yhtä aikaa (enintään 3, 6 tai 10 vaiheen mukaan). Huuto on voimassa, kunnes joku toinen vastaa siihen oikein. Moka ei kuittaa sitä. Kuitattua huutoa ei kysytä ennen kuin se huudetaan uudestaan, ja samaa huutoa kysytään kerrallaan vain yhdeltä.
- **Huutotehtävä** avautuu koko ruudun ikkunana. Peli jatkuu vasta, kun pelaaja napauttaa huutaneensa. Nappi on lukossa ensimmäiset 0,9 s vahinkojen varalta.
- **Ehto, joka pyytää sanomaan jotain:** pelaaja sanoo lauseen, napauttaa keltaista ehtoa ja painaa sitten Jatka tai Vastaa. Erillistä Sanoin-nappia ei ole.
- **”Jos joku”** tarkoittaa jotakuta muuta kuin pelaajaa itseään. Kaksi ehtoa lasketaan ylhäältä alas.
- **Vasen** on ringissä seuraava pelaaja myötäpäivään. ”Vasen on oikea” kääntää suunnat korteissa, joissa se lukee.
- **Keskinäyttö:** jos aulan avaaja ei liity pelaajaksi, laite näyttää kuviota. Kuvioon liittyvät kortit T33, T34, T37, M33, M34, M35 ja M38. Muuten ne jäävät pois.
- **Reiluus:** oikeaksi hyväksytään myös vastaus, joka oli oikein viimeisten 5 sekunnin aikana tai jos toinen on jo tehnyt tehtävänsä mutta ei ole vielä painanut nappia.
- **Pisteet:** oikein +1, joka viides peräkkäinen +2 lisää, moka −1, loppurutistus +3.
- **Loppunäyttö:** tiimin yhteispisteet isoina, toivotus ja siluettikuva. Prosenttiasteikko on 80–100: raakatulos 50–100 % venytetään siihen, ja kuittaamatta jääneet huudot laskevat sitä. 100 % on tyyni jouluyö, 80 % maailmanloppu.
- **Loppuruudun lukko:** ruutu pysyy vähintään 10 s (`HOLD_MS`). Napit laskevat aikaa, ja isäntä hylkää liian aikaiset pyynnöt.
- **Historia:** jokainen laite tallentaa enintään 50 viimeistä tulosta ja vaikeustason asetuskoodina. Se näkyy Peliaulan asetuksissa, ja sieltä säädöt saa uudelleen käyttöön.
- Pelaaja, jonka yhteys katkeaa 25 sekunniksi, on tauolla ja voi palata.

## Rakenne

- `src/engine.js`: säännöt ilman käyttöliittymää. `Q` kysymykset (K01–), `T` tehtävät, `M` ehdot, `STAGE`, `SLIDERS`, `FM` loppurutistuksen ehdot
- `src/cards.js`: kortit, loppurutistus ja säätimet. Asetuskoodi alkaa JK4- (JK3 kelpaa yhä). `History` on pelihistoria
- `src/game.js`: Peliaula, verkko, näkymät ja automaattinen mitoitus (`fit`)
- `src/victory.js`: toivotukset ja voittokuva. `src/art.js`: kuvat ja tehosteet. `src/theme.css`: ulkoasu
- `python3 build.py` kokoaa kaiken tiedostoon `index.html`. Aja se aina muutosten jälkeen.
- `tests/run.sh` ajaa testit. Tarkan pelaajan mokien pitää olla noin 0 % ja rivin ”EI MAHDU” 0.

Aulan avannut laite pyörittää peliä ja kelloa. Se kirjoittaa tilan polkuun `rooms/KOODI/state`, ja muut lähettävät toimintonsa polkuun `rooms/KOODI/in`. Liikenne on Firebasen REST-rajapintaa ja EventSourcea ilman kirjastoja. Kun tallennettu rakenne muuttuu, nosta `v`-numeroa `game.js`:ssä.

## Turvallisuus

- `database.rules.json` sisältää säännöt, jotka omistaja liittää itse Firebasen Rules-välilehdelle. Peli toimii silloin vain, kun Data-välilehdellä on `auki: true`. Ei ole varmistettu, onko tämä tehty.
- Verkosta tuleva tila puhdistetaan (`clean`), tekstit suojataan (`esc`) ja sivulla on tiukka sisältöturva (CSP). Säilytä nämä.
- Huonekoodin tietävä voi huijata tai esiintyä toisena. Tämä on hyväksytty riski perhepelissä. Käytetään lempinimiä.
- Älä lisää repoon sähköpostiosoitteita tai muita henkilötietoja.

## Avoinna

- Safaria ja oikeita puhelimia ei ole testattu kehityksen aikana.
- Vanha commit, jossa on omistajan sähköposti, katoaa GitHubista varmasti vasta, kun repo poistetaan ja luodaan uudelleen.
