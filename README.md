# 🎬 CineItalia — Palinsesto Nazionale Cinema d'Autore, Cineteche e Sale d'Italia

Applicazione Web & PWA (Progressive Web App) per esplorare in un'unica interfaccia la programmazione di **319 sale cinematografiche** in **tutte le 20 Regioni d'Italia** (**139 Comuni** tra Capoluoghi di Regione 👑, Capoluoghi di Provincia 🏛️ e città culturali).

---

## ✨ Funzionalità Principali

- **Navigazione Geografica Gerarchica (`Regione ➔ Città & Province`)**:
  - Filtra prima per **Regione** (tutte le 20 regioni italiane) e poi per **Città / Provincia / Comune**, con badge dedicati per Capoluoghi di Regione (`👑`) e Capoluoghi di Provincia (`🏛️`).
- **Indice di Rilevanza Culturale (`Interest Score 0–100`)**:
  - Mette in evidenza restauri in 4K, retrospettive d'autore, film in **Lingua Originale Sottotitolata (V.O.S.)**, eventi con registi in sala e premi dei grandi festival (Venezia, Cannes, Berlino, Oscar).
- **Filtri Intelligenti Combinabili**:
  - **Quando**: filtro per giorno della settimana (`Oggi`, `Domani`, `Lun–Dom`, ecc.).
  - **Fascia Oraria**: *Pomeriggio (< 18:00)*, *Sera (18:00–21:00)*, *Seconda Serata (> 21:00)*.
  - **Filtri Rapidi 1-Click**: *Solo i più interessanti (85+)*, *Lingua Originale (V.O.S.)*, *Classici Restaurati*, *Ospiti & Rassegne*.
  - **Ricerca e Selettori Tematici**: per **Autore/Regista** (130+ registi), **Categoria/Genere**, **Sala Cinematografica** e ordinamento.
- **Modalità Desktop (PC) e App Mobile (Telefono)**:
  - Interfaccia responsiva nativa; aggiungendo `?mobile=1` all'URL attiva la vista App Mobile con barra di navigazione inferiore fissa e supporto installazione PWA su iOS e Android.
- **Motore di Aggiornamento Live (`/api/refresh`)**:
  - Scraper Node.js integrato ([`scripts/scrape-italia.mjs`](./scripts/scrape-italia.mjs)) per aggiornare i palinsesti direttamente dall'interfaccia col pulsante **Live Italia**.

---

## 🚀 Come Avviare il Progetto in Locale (Windows / Mac / Linux)

### Prerequisiti
- **Node.js** (versione 18+ o 20+) installato ([nodejs.org](https://nodejs.org/)).

### 1. Installa le dipendenze
Apri il terminale nella cartella del progetto ed esegui:
```bash
npm install
```

### 2. Avvia l'applicazione completa (Frontend + Server API Live)
```bash
npm start
```
L'applicazione sarà subito attiva su:
- 💻 **Versione PC**: [http://localhost:4173](http://localhost:4173)
- 📱 **Versione Telefono**: [http://localhost:4173/?mobile=1](http://localhost:4173/?mobile=1)

*(In alternativa, per lo sviluppo con Hot-Reload Vite puoi usare `npm run dev` su `http://localhost:5173`).*

---

## 🔄 Aggiornare il Palinsesto via Terminale

Per rigenerare il database nazionale [`src/data/italia-palinsesto.json`](./src/data/italia-palinsesto.json) da riga di comando:
```bash
npm run scrape
```

---

## 📁 Struttura della Repository

```text
torino-cinema/
├── public/
│   └── manifest.webmanifest       # Configurazione PWA installabile su iOS/Android
├── scripts/
│   ├── scrape-italia.mjs          # Motore di scraping e aggregazione nazionale (20 regioni, 139 città, 319 sale)
│   └── scrape-torino.mjs          # Scraper specifico sale di Torino
├── src/
│   ├── data/
│   │   └── italia-palinsesto.json # Dataset completo (regioni, città, sale, film, 15.600+ proiezioni)
│   ├── App.tsx                    # Interfaccia principale React + Tailwind CSS
│   ├── types.ts                   # Modelli TypeScript (Movie, Cinema, Screening, RegionInfo, CityInfo)
│   └── main.tsx                   # Entrypoint React
├── server.mjs                     # Server HTTP + API REST (/api/palinsesto, /api/refresh)
└── package.json
```
