# Fa Tour

A Fa Tour jótékonysági vándorkiállítás weboldala (Stratos Webdesign · Impact Program), élesben: https://fatour.hu/
Görgetéssel bejárható erdő-galéria: a festmények aranykeretben függnek a fák között, megnyithatók, a séta végén pedig hajnalodik.

## Futtatás

Nincs build lépés. A mappát bármilyen statikus szerverrel ki lehet szolgálni:

```bash
python3 -m http.server 4175
```

Ezután: http://localhost:4175

A `?debug` címmel (`http://localhost:4175/?debug`) elérhető a `window.__fa` teszt-horog.

## Tartalom szerkesztése

Minden szöveg és később tölthető lista a `src/content.js` fájlban van:

- `STOPS` – a séta állomásai (a képek egyben a menüpontok) és a megnyitott kép melletti szöveg
- `AMBASSADORS`, `EMPTY_FRAMES` – nagykövetek és az üres „Hamarosan” keretek száma
- `SUPPORTERS` – támogatók (név, link, logó)
- `EVENTS` – rendezvények (dátum, cím, helyszín)
- `COMPETITION_VIDEO` – a pályázati videó linkje
- `COMPETITION` – a pályázat dátumai, e-mail-címe és a Facebook-oldal linkje
- `VERSES` – a séta közben beúszó sorok

Új nagyköveti fotó: 4:5 arányú állókép az `assets/ambassadors` mappába.

## Felépítés

- `index.html`, `styles.css` – az oldal váza és a tipográfia
- `src/content.js` – a szerkeszthető tartalom
- `src/main.js` – betöltés, belépés, görgetés, menü, a képek megnyitása
- `src/world.js` – az erdő (fák, köd, fények, hajnal)
- `src/paintings.js` – a keret, a festményanyag és a portrék
- `src/audio.js` – generált háttérhang
- `src/path.js` – az ösvény és a közös segédfüggvények
- `assets/paintings/`, `assets/ambassadors/`, `assets/people/`, `assets/supporters/` – festmények, nagyköveti portrék, szervezők, támogatói logók
- `assets/logo/` – a „Fatour” logó SVG-ben (`fatour.svg` nagy méretre, `fatour-kicsi.svg` a fejlécbe)
- `tools/logo/` – a logót rajzoló szkriptek; újragenerálás: `python3 tools/logo/fatour2.py svg assets/logo/fatour.svg`
  (a kis változathoz: `… assets/logo/fatour-kicsi.svg hair=4.4 shade=15`)

## Állapot

Éles oldal. A hírlevél szakasz rejtve van, amíg nincs mögötte feliratkozási szolgáltatás; az online galéria gombja egyelőre a „hamarosan megnyílik” üzenetet írja ki.
A three.js és a Lenis jelenleg CDN-ről töltődik, élesítés előtt csomagolni kell.
A festmények Moldvai Réka alkotásai, a portrék a nagykövetek és a szervezők fotói; minden joguk a tulajdonosuké.
