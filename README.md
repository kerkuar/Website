# andishehu.eu

Sito in italiano e inglese, fatto con Astro. Netlify lo ricostruisce da solo a ogni modifica su GitHub (ramo `main`).

## Che cosa cambiare, e dove

- **Un video scelto**, con storia e fonti: `src/data/video.json`. L'`id` è la parte finale dell'indirizzo YouTube; la copertina va in `public/img/video/<id>.jpg`.
- **Gli ultimi video**: arrivano da soli dal canale il lunedì e il giovedì (`.github/workflows/video.yml`). Per mostrare solo quelli di una playlist, scrivere il suo id in `src/data/youtube.json`.
- **Un lavoro, un'intervista, un laboratorio**: `src/data/lavori.json`. Con `"home": true` compare anche in home.
- **Un saggio**: il testo in `src/saggi/<slug>.md`, la scheda in `src/data/saggi.json`, l'immagine in `public/img/saggi/`.
- **I dossier**: `src/data/temi.js`.

## Provarlo sul computer

    npm install
    npm run dev

`npm run build && node scripts/anteprima.mjs` crea la cartella `anteprima`, che si apre con un doppio clic su `index.html`.
