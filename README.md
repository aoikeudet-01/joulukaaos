# joulukaaos!

Jouluinen seurapeli 3–6 pelaajalle. Jokainen pelaa omalla puhelimellaan, ja peliin liitytään Peliaulan QR-koodilla.

**Pelaa:** https://aoikeudet-01.github.io/joulukaaos/

## Muokkaaminen

Muokkaa `src`-kansion tiedostoja ja aja sitten `python3 build.py`, joka kokoaa niistä `index.html`:n.

- `src/engine.js`: kysymykset (`Q`), tehtävät (`T`), modifikaattorit (`M`) ja säännöt
- `src/engine.js`, taulukko `STAGE`: rennon vaiheen, kaaoksen ja superkaaoksen voimakkuus
- `src/victory.js`: voittosivun toivotukset prosenttiluokittain
- `src/art.js` ja `src/theme.css`: kuvat ja ulkoasu
- `src/cards.js` ja `src/game.js`: näkymät ja verkkopeli

## Testit

`tests/run.sh` ajaa testit. Projektin päätökset ja rakenne ovat tiedostossa `CLAUDE.md`.

## Tietokanta

Peli käyttää Firebase Realtime Databasea. Turvallisemmat säännöt ovat tiedostossa `database.rules.json`. Kopioi sen sisältö Firebasen Rules-välilehdelle. Pelkkä tiedoston muuttaminen repossa ei muuta sääntöjä.

Tietokannassa on lukko: peli toimii vain, kun Data-välilehdellä on `auki: true`. Vaihda arvoksi `false`, kun ette pelaa. Vain tietokannan omistaja voi muuttaa sitä.

Säännöt rajaavat huoneen nimen, kentät ja tekstien pituudet. Huoneen tietoja voi silti lukea ja muuttaa jokainen, joka tietää osoitteen ja huonekoodin. Käyttäkää vain lempinimiä.

QR-koodi: qrcode-generator, © Kazuhiko Arase, MIT-lisenssi.
