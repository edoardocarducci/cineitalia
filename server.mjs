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
const MAX_DAYS_AHEAD = 10;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webmanifest': 'application/manifest+json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
};

let inFlightRefresh = null;
let cachedDatasetMeta = null;

function getLocalTodayYMD(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function addDaysLocalYMD(ymd, days) {
  const parts = String(ymd || '').split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) {
    const dt = new Date();
    return getLocalTodayYMD(new Date(dt.getFullYear(), dt.getMonth(), dt.getDate() + days, 12, 0, 0));
  }
  return getLocalTodayYMD(new Date(parts[0], parts[1] - 1, parts[2] + days, 12, 0, 0));
}

function getActiveDataPath(city = null) {
  return (city === 'torino' && !fs.existsSync(ITALIA_DATA_PATH))
    ? TORINO_DATA_PATH
    : (fs.existsSync(ITALIA_DATA_PATH) ? ITALIA_DATA_PATH : TORINO_DATA_PATH);
}

function readDatasetMeta() {
  const dataPath = getActiveDataPath();
  if (!fs.existsSync(dataPath)) return null;
  try {
    const stat = fs.statSync(dataPath);
    if (cachedDatasetMeta && cachedDatasetMeta.filePath === dataPath && cachedDatasetMeta.mtimeMs === stat.mtimeMs) {
      return cachedDatasetMeta;
    }
    const parsed = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
    const lastUpdated = parsed.lastUpdated || parsed.updatedAt || null;
    const generatedForDate = parsed.generatedForDate || parsed.windowStart || null;
    const datasetDate = generatedForDate || (lastUpdated ? getLocalTodayYMD(new Date(lastUpdated)) : null);
    cachedDatasetMeta = {
      filePath: dataPath,
      mtimeMs: stat.mtimeMs,
      generatedForDate,
      windowStart: parsed.windowStart || datasetDate,
      windowEnd: parsed.windowEnd || (datasetDate ? addDaysLocalYMD(datasetDate, MAX_DAYS_AHEAD) : null),
      lastUpdated,
      datasetDate,
    };
    return cachedDatasetMeta;
  } catch {
    return null;
  }
}

function isDatasetStale(meta) {
  if (!meta || !meta.datasetDate) return true;
  return meta.datasetDate !== getLocalTodayYMD();
}

function triggerRefresh(reason = 'manual') {
  if (!inFlightRefresh) {
    console.log(`🔄 Avvio aggiornamento palinsesto nazionale (${reason})...`);
    inFlightRefresh = runItaliaScraper()
      .then((updated) => {
        const today = getLocalTodayYMD();
        cachedDatasetMeta = {
          filePath: ITALIA_DATA_PATH,
          mtimeMs: fs.existsSync(ITALIA_DATA_PATH) ? fs.statSync(ITALIA_DATA_PATH).mtimeMs : Date.now(),
          generatedForDate: updated.generatedForDate || today,
          windowStart: updated.windowStart || today,
          windowEnd: updated.windowEnd || addDaysLocalYMD(today, MAX_DAYS_AHEAD),
          lastUpdated: updated.lastUpdated || new Date().toISOString(),
          datasetDate: updated.generatedForDate || today,
        };
        return updated;
      })
      .finally(() => {
        inFlightRefresh = null;
      });
  }
  return inFlightRefresh;
}

function ensureDailyFreshness(reason) {
  const meta = readDatasetMeta();
  if (isDatasetStale(meta)) {
    triggerRefresh(reason).catch((err) => {
      console.error(`❌ Errore refresh automatico (${reason}):`, err);
    });
    return true;
  }
  return false;
}

function isAllowedOrigin(origin) {
  if (!origin) return false;
  try {
    const parsed = new URL(origin);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return false;
    const host = parsed.hostname;
    if (host === 'localhost' || host === '127.0.0.1' || host === '::1') return true;
    if (/^192\.168\.\d{1,3}\.\d{1,3}$/.test(host)) return true;
    if (/^10\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(host)) return true;
    if (/^172\.(1[6-9]|2\d|3[0-1])\.\d{1,3}\.\d{1,3}$/.test(host)) return true;
    return false;
  } catch {
    return false;
  }
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);

  // CORS headers (restricted to localhost and private LAN origins)
  const requestOrigin = req.headers.origin;
  if (requestOrigin && isAllowedOrigin(requestOrigin)) {
    res.setHeader('Access-Control-Allow-Origin', requestOrigin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  }

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  // API Endpoint: stato freschezza giornaliera e finestra temporale [oggi .. oggi + 10gg]
  if (url.pathname === '/api/status' && req.method === 'GET') {
    const today = getLocalTodayYMD();
    const meta = readDatasetMeta();
    res.writeHead(200, {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    });
    res.end(JSON.stringify({
      today,
      windowStart: today,
      windowEnd: addDaysLocalYMD(today, MAX_DAYS_AHEAD),
      maxDaysAhead: MAX_DAYS_AHEAD,
      generatedForDate: meta?.generatedForDate || meta?.datasetDate || null,
      lastUpdated: meta?.lastUpdated || null,
      isStale: isDatasetStale(meta),
      isRefreshing: Boolean(inFlightRefresh),
    }));
    return;
  }

  // API Endpoint: restituisce il palinsesto JSON aggiornato
  if (url.pathname === '/api/palinsesto' && req.method === 'GET') {
    const city = url.searchParams.get('city');
    const dataPath = getActiveDataPath(city);
    ensureDailyFreshness('api-palinsesto-stale');

    if (!fs.existsSync(dataPath)) {
      res.writeHead(404, {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
      });
      res.end(JSON.stringify({ error: 'Dataset palinsesto non trovato' }));
      return;
    }

    try {
      const payload = fs.readFileSync(dataPath, 'utf8');
      res.writeHead(200, {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
        'X-Palinsesto-Refreshing': inFlightRefresh ? 'true' : 'false',
      });
      res.end(payload);
    } catch (err) {
      console.error('❌ Errore lettura palinsesto:', err);
      res.writeHead(500, {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
      });
      res.end(JSON.stringify({ error: err instanceof Error ? err.message : 'Errore interno' }));
    }
    return;
  }

  // API Endpoint: forza una nuova scansione live dei cinema d'Italia
  if (url.pathname === '/api/refresh' && req.method === 'POST') {
    try {
      const updated = await triggerRefresh('api-refresh');
      res.writeHead(200, {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
      });
      res.end(JSON.stringify({
        success: true,
        moviesCount: updated.movies.length,
        cinemasCount: updated.cinemas.length,
        citiesCount: updated.cities.length,
        lastUpdated: updated.lastUpdated,
        data: updated,
      }));
    } catch (err) {
      console.error('❌ Errore durante refresh API:', err);
      res.writeHead(500, {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
      });
      res.end(JSON.stringify({ error: err instanceof Error ? err.message : 'Errore interno' }));
    }
    return;
  }

  // Static files dalla build dist/ (con protezione path traversal sul path grezzo)
  const rawPath = (req.url || '/').split('?')[0];
  let decodedPath;
  try {
    decodedPath = decodeURIComponent(rawPath);
  } catch {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Bad Request');
    return;
  }

  if (decodedPath.split(/[/\\]/).includes('..')) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  const requestedPath = decodedPath === '/' ? 'index.html' : decodedPath.replace(/^[/\\]+/, '');
  const resolvedPath = path.resolve(DIST_DIR, requestedPath);
  if (resolvedPath !== DIST_DIR && !resolvedPath.startsWith(DIST_DIR + path.sep)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  let filePath = resolvedPath;
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(DIST_DIR, 'index.html');
  }

  if (!fs.existsSync(filePath)) {
    res.writeHead(503, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Build non disponibile. Eseguire npm run build.');
    return;
  }

  const ext = path.extname(filePath);
  res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, () => {
  console.log(`🚀 Server CineItalia (Nazionale Web + API Live Scraper) attivo su http://localhost:${PORT}`);
  ensureDailyFreshness('startup');
  const dailyTimer = setInterval(() => ensureDailyFreshness('daily-scheduler'), 15 * 60 * 1000);
  dailyTimer.unref();
});
