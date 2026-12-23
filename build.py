"""Kokoaa src-kansion tiedostoista yhden index.html:n. Aja: python3 build.py"""
import base64
import hashlib
import json
import re
from pathlib import Path
ROOT = Path(__file__).parent
DB = "https://joulukaaos-default-rtdb.europe-west1.firebasedatabase.app"


def page(demo, db):
    r = lambda n: (ROOT / "src" / n).read_text(encoding="utf-8")
    qr = "" if demo else f"<script>\n{r('qrcode.js')}</script>\n"
    how = ("Kokeiluversio, jossa yhdellä laitteella ohjataan kaikkia pelaajia." if demo
           else "Pelaajat liittyvät omilla puhelimillaan QR-koodilla.")
    html = f"""<!DOCTYPE html>
<html lang="fi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>joulukaaos!</title>
<meta name="claude:search" content="Suomenkielinen jouluinen seurapeli 3–6 pelaajalle. Pelaajat vastaavat helppoihin kysymyksiin, tekevät tehtäviä ja muistavat muiden huudot. {how} Lopuksi voittosivu melankolisine joulutoivotuksineen.">
<meta name="theme-color" content="#0a2a23">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Berkshire+Swash&family=Figtree:wght@400;600;700;800&display=swap">
<style>
{r('theme.css')}</style>
</head>
<body>
<div id="bg"></div><main id="app"></main><div id="layer"></div><div id="fx"></div>
{qr}<script>const DEMO={json.dumps(demo)}, DEFAULT_DB={json.dumps(db)};</script>
<script>{r('engine.js')}</script>
<script>
{r('art.js')}{r('victory.js')}{r('cards.js')}{r('game.js')}</script>
</body>
</html>
"""
    if demo:
        return html
    # Sisältöturva: vain nämä skriptit saavat ajaa, ja yhteydet sallitaan vain Firebaseen.
    hashes = " ".join("'sha256-" + base64.b64encode(hashlib.sha256(s.encode()).digest()).decode() + "'"
                      for s in re.findall(r"<script>(.*?)</script>", html, re.S))
    csp = (f"default-src 'none'; script-src {hashes}; style-src 'unsafe-inline' https://fonts.googleapis.com; "
           "font-src https://fonts.gstatic.com; img-src data:; base-uri 'none'; form-action 'none'; "
           "connect-src 'self' https://*.firebasedatabase.app https://*.firebaseio.com")
    return html.replace('<meta name="viewport"', f'<meta http-equiv="Content-Security-Policy" content="{csp}">\n<meta name="referrer" content="no-referrer">\n<meta name="viewport"', 1)


if __name__ == "__main__":
    (ROOT / "index.html").write_text(page(False, DB), encoding="utf-8")
