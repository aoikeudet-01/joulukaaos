#!/bin/sh
# Ajaa kaikki testit. Vaatii: node, python3 ja playwright (chromium).
cd "$(dirname "$0")/.." || exit 1
python3 build.py && python3 -c "import build; open('tests/test.html','w').write(build.page(''))"
node tests/engine_test.js
node tests/mock_db.js & DB=$!
sleep 1
python3 tests/fit.py; python3 tests/multiplayer.py; python3 tests/injection.py; python3 tests/end_screen.py
kill $DB
