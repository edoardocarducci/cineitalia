<p align="center">
  <img src="docs/banner-cineitalia.jpg" alt="CineItalia Banner" width="100%" />
</p>

# CineItalia — Palinsesto Nazionale Cinema d'Autore, Cineteche e Sale d'Italia

Applicazione Web & PWA (Progressive Web App) per esplorare in un'unica interfaccia editoriale la programmazione di **oltre 320 sale cinematografiche** in **tutte le 20 Regioni d'Italia** (**139 Comuni** tra Capoluoghi di Regione, Capoluoghi di Provincia e città culturali).

<p align="center">
  <img src="https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black" alt="React 18">
  <img src="https://img.shields.io/badge/TypeScript-5.6-3178C6?logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white" alt="Vite">
  <img src="https://img.shields.io/badge/Tailwind%20CSS-3.4-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/License-MIT-green" alt="MIT License">
</p>

---

## Funzionalità Principali

- **Navigazione Geografica Gerarchica (`Regione -> Città & Province -> Quartiere`)**:
  - Filtra per **Regione** (tutte le 20 regioni italiane), **Città / Provincia / Comune** (con badge per Capoluoghi di Regione e di Provincia) e **Quartiere / Zona**.
- **Indice di Rilevanza Culturale (`Interest Score 0–100`)**:
  - Evidenzia restauri in 4K, retrospettive d'autore, proiezioni in **Lingua Originale Sottotitolata (V.O.S.)**, eventi con registi/critici in sala e film premiati ai principali festival internazionali.
- **Filtri Intelligenti Combinabili**:
  - **Finestra temporale dinamica (`Oggi .. +10 giorni`)**, **Fascia Oraria** (*Pomeriggio < 18:00*, *Sera 18:00–21:00*, *Seconda Serata > 21:00*), filtri rapidi 1-Click (*Interest 85+*, *V.O.S.*, *Classici Restaurati*, *Ospiti & Rassegne*), ricerca per **Autore/Regista**, **Categoria/Genere** e **Sala**.
- **Modalità Desktop e App Mobile (PWA)**:
  - Layout editoriale responsivo; aggiungendo `?mobile=1` o aprendo `/mobile` attiva la navigazione mobile dedicata e l'installazione PWA su iOS/Android.
- **Server HTTP + Aggiornamento Live (`/api/status`, `/api/palinsesto`, `/api/refresh`)**:
  - Con guardia di concorrenza (`inFlightRefresh`), aggiornamento automatico giornaliero quando il dataset è scaduto, protezione path traversal (`403`/`400`) e policy CORS ristretta a `localhost` e reti LAN private.

---

## Come Avviare il Progetto in Locale

### Prerequisiti
- **Node.js** 18+ o 20+ ([nodejs.org](https://nodejs.org/)).

### 1. Installa le dipendenze
```bash
npm install
```

### 2. Avvia l'applicazione completa (Build + Server Live)
```bash
npm start
```
L'applicazione sarà attiva su:
- **Desktop**: `http://localhost:4173`
- **Mobile**: `http://localhost:4173/?mobile=1`

Per sviluppo con Hot-Reload Vite (con proxy automatico `/api` verso `:4173`):
```bash
npm run dev
```

### 3. Launcher rapido su Windows
Puoi avviare direttamente `launch-cineitalia.ps1` o `launch-cineitalia.vbs`: il launcher risolve automaticamente la cartella del progetto, esegue `npm run build` se `dist/` non esiste ancora, avvia il server in background e apre l'app in modalità finestra dedicata.

---

## Aggiornare il Palinsesto via Terminale

Per rigenerare `src/data/torino-palinsesto.json` e `src/data/italia-palinsesto.json`:
```bash
npm run scrape
```

---

## Fonti Dati, Trasparenza & Crediti

### Fonti di aggregazione live
Lo scraper integrato ([`scripts/scrape-italia.mjs`](./scripts/scrape-italia.mjs) e [`scripts/scrape-torino.mjs`](./scripts/scrape-torino.mjs)) acquisisce proiezioni live da fonti pubbliche metropolitane e circuiti d'essai:
- **Torino**: [Circuito Cinema Torino / 18tickets](https://cctorino.18tickets.it/), [Cinema Massimo — Museo Nazionale del Cinema](https://www.cinemamassimotorino.it/), Circuito Gran Torino e sale d'essai cittadine.
- **Milano**: [milanocinema.com](https://milanocinema.com/)
- **Roma**: [cinemaroma.app](https://cinemaroma.app/)
- **Bologna**: [cinemabologna.com](https://cinemabologna.com/)
- **Firenze**: [cinemafirenze.com](https://cinemafirenze.com/)

> **Nota sulla provenienza dei dati:** Per le sale regionali e di provincia prive di feed API pubblico, lo scraper completa il catalogo con una schedulazione dimostrativa basata sulla knowledge base d'essai integrata. Prima di recarsi in sala, verificare sempre orari e disponibilità direttamente sul sito ufficiale del cinema tramite il link diretto presente nella scheda.

### Stack Open Source
- [React](https://react.dev/) · [Vite](https://vite.dev/) · [Tailwind CSS](https://tailwindcss.com/) · [TypeScript](https://www.typescriptlang.org/) · [Lucide Icons](https://lucide.dev/) · [Cheerio](https://cheerio.js.org/)

---

## Struttura della Repository

```text
torino-cinema/
├── docs/
│   └── banner-cineitalia.jpg      # Grafica banner del progetto
├── public/
│   ├── favicon.svg
│   └── manifest.webmanifest       # Configurazione PWA
├── scripts/
│   ├── scrape-italia.mjs          # Aggregatore nazionale (20 regioni, 139 città, 320+ sale)
│   └── scrape-torino.mjs          # Scraper sale d'essai di Torino
├── src/
│   ├── data/                      # Dataset palinsesto nazionale e Torino
│   ├── App.tsx                    # Interfaccia React + Tailwind CSS
│   ├── types.ts                   # Modelli TypeScript
│   └── main.tsx                   # Entrypoint React
├── server.mjs                     # Server HTTP statico + API REST (/api/status, /api/palinsesto, /api/refresh)
├── launch-cineitalia.ps1          # Launcher portabile Windows PowerShell
├── launch-cineitalia.vbs          # Launcher silenzioso Windows
└── package.json
```

---

## Licenza

Distribuito sotto licenza [MIT](LICENSE).
