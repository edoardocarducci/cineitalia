import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { runItaliaScraper } from './scripts/scrape-italia.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.join(__dirname, 'dist');
const ITALIA_DATA_PATH = path.join(__dirname, 'src', 'data', 'italia-palinsesto.json');
const TORINO_DATA_PATH = path.join(__dirname, 'src', 'data', 'torino-palinsesto.json');
const PORT = process.env.PORT || 4173;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webmanifest': 'application/manifest+json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
};

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://${req.headers.host}`);

  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  // API Endpoint: restituisce il palinsesto JSON aggiornato
  if (url.pathname === '/api/palinsesto' && req.method === 'GET') {
    const city = url.searchParams.get('city');
    const dataPath = (city === 'torino' && !fs.existsSync(ITALIA_DATA_PATH))
      ? TORINO_DATA_PATH
      : (fs.existsSync(ITALIA_DATA_PATH) ? ITALIA_DATA_PATH : TORINO_DATA_PATH);

    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(fs.readFileSync(dataPath, 'utf8'));
    return;
  }

  // API Endpoint: forza una nuova scansione live dei cinema d'Italia
  if (url.pathname === '/api/refresh' && req.method === 'POST') {
    try {
      console.log('🔄 Ricevuta richiesta di aggiornamento palinsesto nazionale...');
      const updated = await runItaliaScraper();
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({
        success: true,
        moviesCount: updated.movies.length,
        cinemasCount: updated.cinemas.length,
        citiesCount: updated.cities.length,
        lastUpdated: updated.lastUpdated
      }));
    } catch (err) {
      console.error('❌ Errore durante refresh API:', err);
      res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ error: err.message }));
    }
    return;
  }

  // Static files dalla build dist/
  let filePath = path.join(DIST_DIR, url.pathname === '/' ? 'index.html' : url.pathname);
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(DIST_DIR, 'index.html');
  }

  const ext = path.extname(filePath);
  res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, () => {
  console.log(`🚀 Server CineItalia (Nazionale Web + API Live Scraper) attivo su http://localhost:${PORT}`);
});
