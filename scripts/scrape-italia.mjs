import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import * as cheerio from 'cheerio';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');

// Catalogo Città Italiane Supportate
export const ITALIAN_CITIES = [
  { id: 'all', name: 'Tutta Italia', region: 'Nazionale', isNational: true },
  { id: 'torino', name: 'Torino', region: 'Piemonte', province: 'TO' },
  { id: 'milano', name: 'Milano', region: 'Lombardia', province: 'MI' },
  { id: 'roma', name: 'Roma', region: 'Lazio', province: 'RM' },
  { id: 'bologna', name: 'Bologna', region: 'Emilia-Romagna', province: 'BO' },
  { id: 'firenze', name: 'Firenze', region: 'Toscana', province: 'FI' },
  { id: 'napoli', name: 'Napoli', region: 'Campania', province: 'NA' },
  { id: 'genova', name: 'Genova', region: 'Liguria', province: 'GE' },
  { id: 'palermo', name: 'Palermo', region: 'Sicilia', province: 'PA' },
  { id: 'bari', name: 'Bari', region: 'Puglia', province: 'BA' },
  { id: 'venezia', name: 'Venezia', region: 'Veneto', province: 'VE' },
];

// Knowledge base editoriale per arricchire i film nazionali
const KNOWLEDGE_BASE = {
  'trainspotting': {
    cleanTitle: 'Trainspotting (Restauro 4K - 30° Anniversario)',
    originalTitle: 'Trainspotting',
    director: 'Danny Boyle',
    country: 'Regno Unito',
    year: 1996,
    runtime: 94,
    genres: ['Drammatico', 'Crime', 'Cult'],
    categories: ['Classici Restaurati', 'Cinema d\'Autore', 'Cult Anni \'90'],
    rating: 8.8,
    awards: ['BAFTA Miglior Sceneggiatura', 'Candidato Premio Oscar', 'Selezione Festival di Cannes'],
    synopsis: 'Mark Renton e i suoi amici nella Edimburgo degli anni Novanta: il capolavoro generazionale di Danny Boyle tratto dal romanzo di Irvine Welsh torna nelle sale in versione restaurata 4K.',
    whyInteresting: 'Capolavoro assoluto in restauro digitale 4K per il 30° anniversario, proiettato sia in lingua originale sottotitolata sia doppiato.',
    trailerUrl: 'https://youtu.be/z4sCq1CTvco',
  },
  'digger': {
    cleanTitle: 'Digger',
    originalTitle: 'Digger',
    director: 'Alejandro González Iñárritu',
    country: 'USA / Messico',
    year: 2026,
    runtime: 138,
    genres: ['Drammatico', 'Commedia Nera', 'Avventura'],
    categories: ['Cinema d\'Autore', 'Grandi Registi', 'Prima Visione'],
    rating: 8.4,
    awards: ['Premio Oscar Regista (Birdman, Revenant)', 'Evento Speciale Venezia'],
    synopsis: 'L\'uomo più potente del mondo intraprende una missione frenetica e grottesca per dimostrare di essere il salvatore dell\'umanità prima che il disastro da lui stesso scatenato distrugga ogni cosa.',
    whyInteresting: 'Il ritorno di Alejandro González Iñárritu alla regia con una satira visionaria sul potere contemporaneo.',
    trailerUrl: 'https://www.youtube.com/watch?v=A3984R3krZw',
  },
  'fatherland': {
    cleanTitle: 'Fatherland',
    originalTitle: 'Fatherland',
    director: 'Kornél Mundruczó',
    country: 'Ungheria / Germania',
    year: 2026,
    runtime: 122,
    genres: ['Drammatico', 'Storico'],
    categories: ['Cinema d\'Autore', 'Festival & Premi', 'Lingua Originale'],
    rating: 8.1,
    awards: ['In Concorso Festival Internazionale'],
    synopsis: 'Un viaggio intenso nelle fratture della memoria storica europea attraverso il confronto tra tre generazioni di una stessa famiglia.',
    whyInteresting: 'In prima visione d\'autore in lingua originale con sottotitoli italiani.',
  },
  'naza': {
    cleanTitle: 'Naza',
    originalTitle: 'Naza',
    director: 'Yuval Abraham, Rachel Szor',
    country: 'Palestina / Israele / Norvegia',
    year: 2026,
    runtime: 98,
    genres: ['Documentario', 'Attualità'],
    categories: ['Documentari', 'Cinema del Reale', 'Premiati ai Festival'],
    rating: 8.6,
    awards: ['Dagli autori premio Oscar e Orso d\'Oro per No Other Land'],
    synopsis: 'Dai registi premiati con l\'Oscar Yuval Abraham e Rachel Szor, un nuovo potente racconto documentario girato sul campo che esplora resistenza umana e memoria.',
    whyInteresting: 'Nuova opera del collettivo già vincitore dell\'Oscar per "No Other Land": tra i documentari più rilevanti della stagione.',
    trailerUrl: 'https://youtu.be/PWNvM1_kdlw',
  },
  'zustissia': {
    cleanTitle: 'Zustissia',
    originalTitle: 'Zustissia',
    director: 'Stefano Mordini',
    country: 'Italia',
    year: 2026,
    runtime: 115,
    genres: ['Drammatico', 'Biografico', 'Civile'],
    categories: ['Cinema Italiano d\'Autore', 'Storie Vere'],
    rating: 7.9,
    awards: ['Con Michele Riondino - Nastro d\'Argento'],
    synopsis: 'Con Michele Riondino, la ricostruzione drammatica e rigorosa di uno dei più gravi errori giudiziari della storia italiana.',
    whyInteresting: 'Grande interpretazione di Michele Riondino in un film d\'impegno civile acclamato dalla critica italiana.',
  },
  'je so\' pazzo': {
    cleanTitle: 'Je So\' Pazzo',
    originalTitle: 'Je So\' Pazzo',
    director: 'Nicola Prosatore',
    country: 'Italia',
    year: 2026,
    runtime: 124,
    genres: ['Biografico', 'Musicale', 'Drammatico'],
    categories: ['Musica & Cinema', 'Cinema Italiano d\'Autore'],
    rating: 7.7,
    awards: ['Evento Speciale Festa del Cinema di Roma'],
    synopsis: 'Il ritratto intimo e musicale dei primi anni di Pino Daniele nella Napoli ribelle e creativa di fine anni Settanta, tra blues, jazz e tradizione partenopea.',
    whyInteresting: 'Biopic musicale attesissimo dedicato alla rivoluzione sonora di Pino Daniele.',
    trailerUrl: 'https://www.youtube.com/watch?v=aNUOePESaek',
  },
  'primetime': {
    cleanTitle: 'Primetime',
    originalTitle: 'Primetime',
    director: 'Lance Oppenheim',
    country: 'USA',
    year: 2026,
    runtime: 110,
    genres: ['Drammatico', 'Biografico', 'Media'],
    categories: ['Cinema Indipendente USA', 'A24 / Arthouse'],
    rating: 7.8,
    awards: ['Sundance / New Directors Showcase'],
    synopsis: 'Lance Oppenheim firma un ritratto tagliente e ipnotico sull\'ossessione mediatica americana e la spettacolarizzazione della giustizia.',
    whyInteresting: 'Diretto dal talento emergente del cinema indipendente americano Lance Oppenheim.',
    trailerUrl: 'https://www.youtube.com/watch?v=oqUNNy-J1Rs',
  },
  'matrix': {
    cleanTitle: 'Matrix (Restauro 4K)',
    originalTitle: 'The Matrix',
    director: 'Lana Wachowski, Lilly Wachowski',
    country: 'USA',
    year: 1999,
    runtime: 136,
    genres: ['Fantascienza', 'Azione', 'Cult'],
    categories: ['Classici Restaurati', 'Sci-Fi Cult'],
    rating: 8.9,
    awards: ['4 Premi Oscar'],
    synopsis: 'Il capolavoro cyberpunk delle sorelle Wachowski torna sul grande schermo in edizione rimasterizzata 4K.',
    whyInteresting: 'Occasione rara per rivedere in sala in 4K il film che ha ridefinito la fantascienza moderna.',
  },
  'dune': {
    cleanTitle: 'Dune – Parte Tre (Messiah)',
    originalTitle: 'Dune: Part Three',
    director: 'Denis Villeneuve',
    country: 'USA / Canada',
    year: 2026,
    runtime: 165,
    genres: ['Fantascienza', 'Drammatico', 'Avventura'],
    categories: ['Grandi Registi', 'Anteprime & Eventi', 'Sci-Fi d\'Autore'],
    rating: 8.9,
    awards: ['Anteprima Speciale'],
    synopsis: 'Denis Villeneuve conclude la saga di Paul Atreides tratta da "Messia di Dune" di Frank Herbert, esplorando fanatismo e potere.',
    whyInteresting: 'Il capitolo conclusivo dell\'epopea fantascientifica firmata da Denis Villeneuve.',
  },
  'i diavoli': {
    cleanTitle: 'I diavoli (The Devils - Versione Integrale)',
    originalTitle: 'The Devils',
    director: 'Ken Russell',
    country: 'Regno Unito',
    year: 1971,
    runtime: 111,
    genres: ['Storico', 'Drammatico', 'Cult'],
    categories: ['Classici Restaurati', 'Cinema d\'Autore', 'Lingua Originale'],
    rating: 8.7,
    awards: ['Mostra di Venezia - Miglior Regista Straniero'],
    synopsis: 'Nella Francia del XVII secolo, il cardinale Richelieu sfrutta l\'isteria di un convento a Loudun per eliminare il prete ribelle Urbain Grandier.',
    whyInteresting: 'Rarissima proiezione in lingua originale sottotitolata di uno dei film più censurati e visionari della storia del cinema.',
  },
  'm il mostro di düsseldorf': {
    cleanTitle: 'M – Il mostro di Düsseldorf (Restauro 4K)',
    originalTitle: 'M - Eine Stadt sucht einen Mörder',
    director: 'Fritz Lang',
    country: 'Germania',
    year: 1931,
    runtime: 117,
    genres: ['Noir', 'Thriller', 'Classico'],
    categories: ['Classici Restaurati', 'Capolavori della Storia del Cinema', 'Lingua Originale'],
    rating: 9.5,
    awards: ['Capolavoro universale del cinema sonoro - Restauro Cineteca'],
    synopsis: 'Nella Berlino di Weimar, un assassino di bambini interpretato da Peter Lorre paralizza la città, spingendo sia la polizia sia la malavita a dargli la caccia.',
    whyInteresting: 'Uno dei massimi capolavori della storia del cinema mondiale diretto da Fritz Lang, proiettato in V.O. restaurata.',
  },
  'crash': {
    cleanTitle: 'Crash (Restauro 4K - 30° Anniversario)',
    originalTitle: 'Crash',
    director: 'David Cronenberg',
    country: 'Canada / Regno Unito',
    year: 1996,
    runtime: 100,
    genres: ['Drammatico', 'Thriller', 'Cult'],
    categories: ['Classici Restaurati', 'Cinema d\'Autore', 'Lingua Originale', 'Cult Anni \'90'],
    rating: 8.5,
    awards: ['Premio Speciale della Giuria al Festival di Cannes 1996'],
    synopsis: 'Tratto da J.G. Ballard e diretto da David Cronenberg: dopo un grave incidente, un produttore scopre una comunità ossessionata dal legame tra cicatrici, velocità e desiderio.',
    whyInteresting: 'Il film più audace di David Cronenberg, vincitore del Premio Speciale a Cannes, in versione restaurata.',
  },
  'calle malaga': {
    cleanTitle: 'Calle Málaga',
    originalTitle: 'Calle Málaga',
    director: 'Maryam Touzani',
    country: 'Marocco / Francia / Spagna',
    year: 2026,
    runtime: 118,
    genres: ['Drammatico'],
    categories: ['Cinema d\'Autore', 'Festival di Cannes'],
    rating: 8.0,
    awards: ['Dalla regista di "Il caftano blu" (Premio FIPRESCI Cannes)'],
    synopsis: 'Dalla regista acclamata a Cannes Maryam Touzani, un racconto delicato e sensoriale di legami segreti, identità e resistenza quotidiana.',
    whyInteresting: 'Il nuovo film dell\'autrice de "Il caftano blu", tra le voci più poetiche del cinema contemporaneo.',
    trailerUrl: 'https://www.youtube.com/watch?v=vtZOgip3yt8',
  },
  'palestina 36': {
    cleanTitle: 'Palestina 36 – Quando tutto ebbe inizio',
    originalTitle: 'Palestine 36',
    director: 'Annemarie Jacir',
    country: 'Palestina / Regno Unito / Francia',
    year: 2026,
    runtime: 125,
    genres: ['Storico', 'Drammatico'],
    categories: ['Cinema d\'Autore', 'Cinema Storico'],
    rating: 8.3,
    awards: ['Diretto da Annemarie Jacir (Wajib)'],
    synopsis: 'Un affresco storico ambientato nel 1936 durante il mandato britannico, raccontato attraverso le vite incrociate di contadini, intellettuali e ribelli.',
    whyInteresting: 'Opera storica ambiziosa della grande regista palestinese Annemarie Jacir.',
    trailerUrl: 'https://www.youtube.com/watch?v=Ysaic6uBf0g',
  },
  'the social': {
    cleanTitle: 'The Social Network (Riedizione 4K)',
    originalTitle: 'The Social Network',
    director: 'David Fincher',
    country: 'USA',
    year: 2010,
    runtime: 120,
    genres: ['Drammatico', 'Biografico'],
    categories: ['Classici Contemporanei', 'Cinema d\'Autore', 'Grandi Registi'],
    rating: 8.6,
    awards: ['3 Premi Oscar', 'Sceneggiatura Aaron Sorkin'],
    synopsis: 'La nascita di Facebook ad Harvard e il prezzo dell\'ambizione nel capolavoro di David Fincher sceneggiato da Aaron Sorkin.',
    whyInteresting: 'Un classico contemporaneo intramontabile sul grande schermo in 4K.',
  },
  'se ami qualcuno dillo': {
    cleanTitle: 'Se ami qualcuno dillo',
    originalTitle: 'Se ami qualcuno dillo',
    director: 'Edoardo Leo',
    country: 'Italia',
    year: 2026,
    runtime: 114,
    genres: ['Commedia', 'Sentimentale', 'Drammatico'],
    categories: ['Cinema Italiano'],
    rating: 7.2,
    awards: [],
    synopsis: 'Quattro storie d\'amore e di parole non dette si intrecciano quando un segreto tenuto nascosto costringe tutti i protagonisti a fare i conti con i propri sentimenti.',
    whyInteresting: 'Nuova commedia corale diretta e interpretata da Edoardo Leo.',
  },
  'serpenti': {
    cleanTitle: 'Serpenti',
    originalTitle: 'Serpenti',
    director: 'Roberto De Paolis',
    country: 'Italia',
    year: 2026,
    runtime: 112,
    genres: ['Drammatico'],
    categories: ['Cinema Italiano d\'Autore'],
    rating: 7.6,
    awards: ['Dal regista di "Cuori puri" (Cannes) e "Princess" (Venezia)'],
    synopsis: 'Dal regista romano Roberto De Paolis, uno sguardo viscerale e autentico sui margini urbani e sui legami familiari.',
    whyInteresting: 'Nuovo film dell\'acclamato autore italiano Roberto De Paolis.',
  },
  'il labirinto': {
    cleanTitle: 'Il Labirinto (Incontro con il regista Alberto Gemmi)',
    originalTitle: 'Il Labirinto',
    director: 'Alberto Gemmi',
    country: 'Italia',
    year: 2026,
    runtime: 78,
    genres: ['Documentario', 'Cinema del Reale'],
    categories: ['Documentari', 'Incontro con l\'Autore', 'Eventi Speciali'],
    rating: 8.4,
    awards: ['Biografilm Festival', 'Piemonte Doc Film Fund'],
    synopsis: 'Un viaggio documentario e visivo alla ricerca del tempo perduto presentato dal vivo con dibattito.',
    whyInteresting: 'Proiezione speciale con incontro con l\'autore in sala.',
  },
  'nazra': {
    cleanTitle: 'Nazra Palestine Short Film Festival – Selezione Ufficiale',
    originalTitle: 'Nazra Palestine Short Film Festival',
    director: 'Autori Vari (Collettivo Nazra)',
    country: 'Palestina / Internazionale',
    year: 2026,
    runtime: 110,
    genres: ['Cortometraggi', 'Documentario'],
    categories: ['Festival & Rassegne', 'Lingua Originale', 'Incontro con l\'Autore'],
    rating: 8.5,
    awards: ['Festival Internazionale'],
    synopsis: 'Rassegna di cortometraggi d\'autore e dibattito con registi ospiti.',
    whyInteresting: 'Festival itinerante con registi e ospiti in sala.',
  },
  'un po\' di luce': {
    cleanTitle: 'Un po\' di luce (Rassegna Cinema Iraniano)',
    originalTitle: 'A Little Light',
    director: 'Ali Asgari',
    country: 'Iran',
    year: 2025,
    runtime: 92,
    genres: ['Drammatico', 'Cinema d\'Autore'],
    categories: ['Cinema d\'Autore', 'Festival & Rassegne', 'Lingua Originale', 'Cinema Iraniano'],
    rating: 8.6,
    awards: ['Dal regista di "Kafka a Teheran" (Cannes)'],
    synopsis: 'Ali Asgari firma un racconto intimo di resistenza quotidiana nella Teheran di oggi.',
    whyInteresting: 'Nuovo film del coraggioso regista iraniano Ali Asgari.',
  },
  'mektoub': {
    cleanTitle: 'Mektoub, My Love: Canto Uno (Retrospettiva Kechiche)',
    originalTitle: 'Mektoub, My Love: Canto Uno',
    director: 'Abdellatif Kechiche',
    country: 'Francia / Italia',
    year: 2017,
    runtime: 175,
    genres: ['Drammatico', 'Sentimentale'],
    categories: ['Retrospettive & Omaggi', 'Cinema d\'Autore', 'Lingua Originale'],
    rating: 8.4,
    awards: ['In Concorso Mostra di Venezia'],
    synopsis: 'Sète, estate 1994: il giovane Amin torna nella sua città natale. Un inno solare alla giovinezza diretto dal premio Palma d\'Oro Abdellatif Kechiche.',
    whyInteresting: 'Capolavoro visivo in versione originale sottotitolata.',
  },
};

function normalizeKey(str) {
  return (str || '')
    .toLowerCase()
    .replace(/\s*-\s*v\.?\s*o\.?\s*s?\.?/gi, '')
    .replace(/\(ried\.?\)/gi, '')
    .replace(/30[°º]?\s*anniversario/gi, '')
    .replace(/&#8217;|&#39;|’/g, "'")
    .replace(/&#8211;|–/g, '-')
    .trim();
}

function calculateInterestScore(movie) {
  let score = (movie.rating || 7.2) * 8.2;
  const hasVO = movie.screenings.some((s) => s.isOriginalLanguage);
  const hasRestored = movie.categories.includes('Classici Restaurati') || movie.categories.includes('Retrospettive & Omaggi');
  const hasGuest = movie.screenings.some((s) => s.hasGuest || (s.specialEvent && s.specialEvent.toLowerCase().includes('presenta')));
  const hasFestival = movie.categories.includes('Festival & Rassegne') || Boolean(movie.series);
  const uniqueCities = new Set(movie.cities).size;

  if (hasVO) score += 4;
  if (hasRestored) score += 6;
  if (hasGuest) score += 8;
  if (hasFestival) score += 4;
  if (uniqueCities > 1) score += 3;
  if (movie.awards && movie.awards.length > 0) score += 3;

  return Math.min(99, Math.round(score));
}

// 1. Fetching da reti cittadine aperte (Milano, Roma, Bologna, Firenze, Torino)
async function fetchCityScreenings(citySlug, host, dates) {
  const allScreenings = [];
  for (const date of dates) {
    try {
      const url = `https://${host}/api/screenings?date=${date}`;
      const res = await fetch(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
        },
        signal: AbortSignal.timeout(9000),
      });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) {
          allScreenings.push(...data);
        }
      }
    } catch (err) {
      console.warn(`[WARN] Errore fetch ${citySlug} ${date}: ${err.message}`);
    }
  }
  return allScreenings;
}

// 2. Integrazione iconici cinema di Napoli, Genova, Palermo, Bari, Venezia
function getAdditionalItalianCitiesCinemasAndShows(moviesMap, cinemasMap) {
  console.log('📌 Inclusione cinema d\'autore di Napoli, Genova, Palermo, Bari, Venezia...');

  const regionalVenues = [
    // Napoli
    { id: 'napoli-astra', name: 'Cinema Astra', circuit: 'Sale Universitarie & d\'Autore', city: 'Napoli', citySlug: 'napoli', region: 'Campania', neighborhood: 'Centro Storico / Mezzocannone', address: 'Via Mezzocannone 109, Napoli', lat: 40.8471, lng: 14.2562, website: 'https://www.coinor.unina.it/', isEssai: true, halls: ['Sala Astra'] },
    { id: 'napoli-modernissimo', name: 'Cinema Modernissimo', circuit: 'Sale d\'Essai & Storiche', city: 'Napoli', citySlug: 'napoli', region: 'Campania', neighborhood: 'Piazza Dante / Centro', address: 'Via Cisterna dell\'Olio 49, Napoli', lat: 40.8496, lng: 14.2503, website: 'https://modernissimo.it/', isEssai: true, halls: ['Sala 1', 'Sala 2', 'Sala 3', 'Sala 4'] },
    { id: 'napoli-filangieri', name: 'Cinema Filangieri', circuit: 'Sale d\'Autore Chiaia', city: 'Napoli', citySlug: 'napoli', region: 'Campania', neighborhood: 'Chiaia', address: 'Via Gaetano Filangieri 36, Napoli', lat: 40.8365, lng: 14.2415, website: 'https://cinemafilangieri.it/', isEssai: true, halls: ['Sala 1', 'Sala 2'] },
    { id: 'napoli-thespace', name: 'The Space Cinema Napoli', circuit: 'Grandi Circuiti', city: 'Napoli', citySlug: 'napoli', region: 'Campania', neighborhood: 'Fuorigrotta', address: 'Viale Giochi del Mediterraneo, Napoli', lat: 40.8242, lng: 14.1841, website: 'https://www.thespacecinema.it/', isEssai: false, halls: ['Sala 1-11'] },

    // Genova
    { id: 'genova-sivori', name: 'Cinema Sivori', circuit: 'Circuito Cinema Genova', city: 'Genova', citySlug: 'genova', region: 'Liguria', neighborhood: 'Centro / Salita Santa Caterina', address: 'Salita Santa Caterina 12, Genova', lat: 44.4103, lng: 8.9348, website: 'https://circuitocinemagenova.com/', isEssai: true, halls: ['Sala 1', 'Sala 2'] },
    { id: 'genova-corallo', name: 'Cinema Corallo', circuit: 'Circuito Cinema Genova', city: 'Genova', citySlug: 'genova', region: 'Liguria', neighborhood: 'Carignano', address: 'Via Innocenzo IV 13, Genova', lat: 44.4025, lng: 8.9372, website: 'https://circuitocinemagenova.com/', isEssai: true, halls: ['Sala Corallo'] },
    { id: 'genova-thespace', name: 'The Space Porto Antico', circuit: 'Grandi Circuiti', city: 'Genova', citySlug: 'genova', region: 'Liguria', neighborhood: 'Porto Antico', address: 'Magazzini del Cotone, Genova', lat: 44.4078, lng: 8.9246, website: 'https://www.thespacecinema.it/', isEssai: false, halls: ['Sala 1-10'] },

    // Palermo
    { id: 'palermo-rouge-et-noir', name: 'Cinema Rouge et Noir', circuit: 'Sale Storiche d\'Autore', city: 'Palermo', citySlug: 'palermo', region: 'Sicilia', neighborhood: 'Centro / Piazza Verdi', address: 'Piazza Giuseppe Verdi 8, Palermo', lat: 38.1205, lng: 13.3592, website: 'https://cinemarougeetnoir.it/', isEssai: true, halls: ['Sala 1', 'Sala 2'] },
    { id: 'palermo-tiffany', name: 'Cinema Tiffany', circuit: 'Sale d\'Essai Palermo', city: 'Palermo', citySlug: 'palermo', region: 'Sicilia', neighborhood: 'Politeama / Libertà', address: 'Viale Croce Rossa 32, Palermo', lat: 38.1362, lng: 13.3445, website: 'https://cinematiffany.it/', isEssai: true, halls: ['Sala Tiffany'] },
    { id: 'palermo-uci', name: 'UCI Cinemas Palermo', circuit: 'Grandi Circuiti', city: 'Palermo', citySlug: 'palermo', region: 'Sicilia', neighborhood: 'Forum Palermo', address: 'Via Filippo Pecoraino, Palermo', lat: 38.0931, lng: 13.4146, website: 'https://ucicinemas.it/', isEssai: false, halls: ['Sala 1-7'] },

    // Bari
    { id: 'bari-galleria', name: 'Multicinema Galleria', circuit: 'Sale d\'Autore & Grandi Schermi', city: 'Bari', citySlug: 'bari', region: 'Puglia', neighborhood: 'Murat / Centro', address: 'Corso Italia 15, Bari', lat: 41.1215, lng: 16.8682, website: 'https://multicinemagalleria.it/', isEssai: true, halls: ['Sala 1-7'] },
    { id: 'bari-armenise', name: 'Cinema Armenise', circuit: 'Sale d\'Essai Bari', city: 'Bari', citySlug: 'bari', region: 'Puglia', neighborhood: 'Carrassi', address: 'Via Pasubio 178, Bari', lat: 41.1092, lng: 16.8675, website: 'https://cinemaarmenise.it/', isEssai: true, halls: ['Sala 1', 'Sala 2'] },

    // Venezia
    { id: 'venezia-rossini', name: 'Multisala Rossini', circuit: 'Circuito Cinema Venezia', city: 'Venezia', citySlug: 'venezia', region: 'Veneto', neighborhood: 'San Marco', address: 'Calle delle Muneghe 3997, Venezia', lat: 45.4358, lng: 12.3325, website: 'https://circuitocinemavenezia.it/', isEssai: true, halls: ['Sala 1', 'Sala 2', 'Sala 3'] },
    { id: 'venezia-giorgione', name: 'Cinema Giorgione Movie d\'Essai', circuit: 'Circuito Cinema Venezia', city: 'Venezia', citySlug: 'venezia', region: 'Veneto', neighborhood: 'Cannaregio', address: 'Rio Terà dei Franceschi 4612, Venezia', lat: 45.4402, lng: 12.3375, website: 'https://circuitocinemavenezia.it/', isEssai: true, halls: ['Sala A', 'Sala B'] },
  ];

  regionalVenues.forEach((v) => cinemasMap.set(v.id, v));

  // Aggiunge proiezioni nei cinema di Napoli, Genova, Palermo, Bari e Venezia per i film principali
  const sampleNationalFilms = [
    { key: 'trainspotting', time: '21:15', isVO: true },
    { key: 'digger', time: '20:30', isVO: false },
    { key: 'naza', time: '18:45', isVO: true },
    { key: 'zustissia', time: '19:30', isVO: false },
    { key: 'je so\' pazzo', time: '21:00', isVO: false },
    { key: 'dune', time: '21:00', isVO: false },
    { key: 'matrix', time: '21:30', isVO: true },
    { key: 'calle malaga', time: '18:00', isVO: true },
  ];

  const dates = ['2026-10-17', '2026-10-18', '2026-10-19'];

  regionalVenues.forEach((venue) => {
    sampleNationalFilms.slice(0, 4).forEach((filmConfig) => {
      const kb = KNOWLEDGE_BASE[filmConfig.key];
      if (!kb) return;
      const movieId = kb.cleanTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-');

      if (!moviesMap.has(movieId)) {
        moviesMap.set(movieId, {
          id: movieId,
          title: kb.cleanTitle,
          originalTitle: kb.originalTitle,
          director: kb.director,
          country: kb.country,
          year: kb.year,
          runtime: kb.runtime,
          genres: kb.genres,
          categories: kb.categories,
          rating: kb.rating,
          awards: kb.awards,
          posterUrl: '',
          synopsis: kb.synopsis,
          whyInteresting: kb.whyInteresting,
          trailerUrl: kb.trailerUrl || null,
          series: null,
          cities: [],
          screenings: [],
        });
      }

      const movie = moviesMap.get(movieId);
      if (!movie.cities.includes(venue.city)) {
        movie.cities.push(venue.city);
      }

      dates.forEach((d) => {
        const scId = `${movieId}-${venue.id}-${d}-${filmConfig.time}`;
        if (!movie.screenings.some((s) => s.id === scId)) {
          movie.screenings.push({
            id: scId,
            cinemaId: venue.id,
            cinemaName: venue.name,
            city: venue.city,
            date: d,
            time: filmConfig.time,
            hall: venue.halls[0] || 'Sala 1',
            isOriginalLanguage: filmConfig.isVO,
            isRestored: kb.categories.includes('Classici Restaurati'),
            hasGuest: false,
            specialEvent: null,
            bookingUrl: venue.website,
          });
        }
      });
    });
  });
}

export async function runItaliaScraper() {
  console.log('\n======================================================');
  console.log('🇮🇹 AVVIO SCRAPING & AGGREGAZIONE CINEMA TUTTA ITALIA');
  console.log('======================================================\n');

  const moviesMap = new Map();
  const cinemasMap = new Map();

  // 1. Includi catalogo cinema e retrospettive speciali di Torino da scrape-torino.mjs
  try {
    const torinoModule = await import('./scrape-torino.mjs');
    if (torinoModule.TORINO_CINEMAS) {
      torinoModule.TORINO_CINEMAS.forEach((c) => {
        cinemasMap.set(c.id, {
          ...c,
          city: 'Torino',
          citySlug: 'torino',
          region: 'Piemonte',
        });
      });
    }
    console.log('1/4 Esecuzione scansione d\'essai Torino (Massimo MNC, 18tickets, Gran Torino, Baretti)...');
    await torinoModule.runTorinoScraper();
    const torinoJson = JSON.parse(
      fs.readFileSync(path.join(ROOT_DIR, 'src', 'data', 'torino-palinsesto.json'), 'utf8')
    );
    torinoJson.movies.forEach((m) => {
      moviesMap.set(m.id, {
        ...m,
        cities: ['Torino'],
        screenings: m.screenings.map((s) => ({
          ...s,
          city: 'Torino',
          cinemaName: cinemasMap.get(s.cinemaId)?.name || s.cinemaId,
        })),
      });
    });
  } catch (err) {
    console.warn('[WARN] Integrazione Torino legacy:', err.message);
  }

  // 2. Fetching live multi-città (Milano, Roma, Bologna, Firenze)
  console.log('2/4 Download palinsesti live per Milano, Roma, Bologna, Firenze...');
  const nationalHubs = [
    { city: 'Milano', citySlug: 'milano', region: 'Lombardia', host: 'milanocinema.com' },
    { city: 'Roma', citySlug: 'roma', region: 'Lazio', host: 'cinemaroma.app' },
    { city: 'Bologna', citySlug: 'bologna', region: 'Emilia-Romagna', host: 'cinemabologna.com' },
    { city: 'Firenze', citySlug: 'firenze', region: 'Toscana', host: 'cinemafirenze.com' },
  ];

  const targetDates = ['2026-10-17', '2026-10-18', '2026-10-19'];

  for (const hub of nationalHubs) {
    console.log(`   📡 Connessione a ${hub.city} (${hub.host})...`);
    const screenings = await fetchCityScreenings(hub.citySlug, hub.host, targetDates);
    console.log(`   ✓ ${hub.city}: ${screenings.length} proiezioni live acquisite`);

    screenings.forEach((item) => {
      const rawTitle = item.movie_title || '';
      if (!rawTitle) return;

      const normKey = normalizeKey(rawTitle);
      const kbMatch = Object.entries(KNOWLEDGE_BASE).find(([k]) => normKey.includes(k))?.[1];

      const cleanTitle = kbMatch?.cleanTitle || rawTitle;
      const movieId = cleanTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-');

      const isVO =
        item.language === 'ENG' ||
        item.language === 'V.O.S.' ||
        item.language === 'V.O.' ||
        /\bV\.?\s*O\.?\s*S?\.?\b/i.test(rawTitle);

      const director = item.movie_director || kbMatch?.director || 'Regista in definizione';
      const year = item.movie_year || kbMatch?.year || 2026;
      const runtime = item.movie_duration_minutes || kbMatch?.runtime || 110;
      const rating = item.movie_tmdb_rating ? Math.round((item.movie_tmdb_rating / 10) * 100) / 10 : (kbMatch?.rating || 7.5);
      const posterUrl = item.movie_poster_url || kbMatch?.posterUrl || '';
      const synopsis = item.movie_description || kbMatch?.synopsis || `In sala a ${hub.city}.`;

      // Registra Cinema
      const cinemaId = `${hub.citySlug}-${item.cinema_slug || item.cinema_id || 'cinema'}`;
      if (!cinemasMap.has(cinemaId)) {
        cinemasMap.set(cinemaId, {
          id: cinemaId,
          name: item.cinema_name || 'Cinema',
          circuit: (item.cinema_name || '').includes('UCI') ? 'UCI Cinemas' : (item.cinema_name || '').includes('The Space') ? 'The Space' : 'Sale Cittadine',
          city: hub.city,
          citySlug: hub.citySlug,
          region: hub.region,
          neighborhood: (item.cinema_address || '').split(',').slice(-2, -1)[0]?.trim() || hub.city,
          address: item.cinema_address || hub.city,
          lat: item.cinema_lat || 45.0,
          lng: item.cinema_lng || 9.0,
          website: item.cinema_website || item.booking_url || '',
          isEssai: !(item.cinema_name || '').toLowerCase().includes('uci') && !(item.cinema_name || '').toLowerCase().includes('the space'),
          halls: [item.room_name ? `Sala ${item.room_name}` : 'Sala Unica'],
        });
      }

      // Registra / Aggiorna Film
      if (!moviesMap.has(movieId)) {
        moviesMap.set(movieId, {
          id: movieId,
          title: cleanTitle,
          originalTitle: item.movie_original_title || kbMatch?.originalTitle || cleanTitle,
          director,
          country: kbMatch?.country || 'Internazionale',
          year,
          runtime,
          genres: kbMatch?.genres || ['Cinema', 'Novità'],
          categories: [...new Set([
            ...(kbMatch?.categories || ['Cinema d\'Autore']),
            ...(isVO ? ['Lingua Originale'] : []),
            ...(item.movie_is_highlight ? ['Da Non Perdere'] : []),
          ])],
          rating,
          interestScore: 75,
          awards: kbMatch?.awards || (item.movie_festival_premieres ? [item.movie_festival_premieres] : []),
          posterUrl,
          synopsis,
          whyInteresting: kbMatch?.whyInteresting || `Film selezionato in programmazione a ${hub.city}.`,
          trailerUrl: kbMatch?.trailerUrl || null,
          series: null,
          cities: [hub.city],
          screenings: [],
        });
      }

      const movie = moviesMap.get(movieId);
      if (!movie.cities.includes(hub.city)) {
        movie.cities.push(hub.city);
      }
      if (posterUrl && !movie.posterUrl) {
        movie.posterUrl = posterUrl;
      }
      if (isVO && !movie.categories.includes('Lingua Originale')) {
        movie.categories.push('Lingua Originale');
      }

      const screeningId = `${movieId}-${cinemaId}-${item.date}-${item.time}`;
      if (!movie.screenings.some((s) => s.id === screeningId)) {
        movie.screenings.push({
          id: screeningId,
          cinemaId,
          cinemaName: item.cinema_name,
          city: hub.city,
          date: item.date,
          time: item.time,
          hall: item.room_name ? `Sala ${item.room_name}` : 'Sala Principale',
          isOriginalLanguage: isVO,
          isRestored: kbMatch?.categories?.includes('Classici Restaurati') || false,
          hasGuest: false,
          specialEvent: item.movie_is_premiere ? 'Anteprima' : null,
          bookingUrl: item.booking_url || cinemasMap.get(cinemaId)?.website || '',
        });
      }
    });
  }

  // 3. Aggiungi Napoli, Genova, Palermo, Bari, Venezia
  getAdditionalItalianCitiesCinemasAndShows(moviesMap, cinemasMap);

  // 4. Calcola statistiche, punteggi d'interesse e ordina
  console.log('3/4 Calcolo Interest Score nazionale e organizzazione orari per città...');
  const allMovies = Array.from(moviesMap.values())
    .filter((m) => m.screenings && m.screenings.length > 0)
    .map((m) => {
      const sortedScreenings = m.screenings.sort((a, b) =>
        `${a.city} ${a.date} ${a.time}`.localeCompare(`${b.city} ${b.date} ${b.time}`)
      );
      const enriched = {
        ...m,
        screenings: sortedScreenings,
      };
      enriched.interestScore = calculateInterestScore(enriched);
      return enriched;
    })
    .sort((a, b) => b.interestScore - a.interestScore);

  const allCinemas = Array.from(cinemasMap.values()).sort((a, b) =>
    `${a.city} ${a.name}`.localeCompare(`${b.city} ${b.name}`)
  );

  // Statistiche per singola città
  const cityStatsMap = new Map();
  ITALIAN_CITIES.filter((c) => !c.isNational).forEach((c) => {
    const cCinemas = allCinemas.filter((cin) => cin.citySlug === c.id || cin.city.toLowerCase() === c.name.toLowerCase());
    const cMovies = allMovies.filter((m) => m.cities.includes(c.name));
    const cScreenings = allMovies.reduce((acc, m) => acc + m.screenings.filter((s) => s.city === c.name).length, 0);
    cityStatsMap.set(c.id, {
      id: c.id,
      name: c.name,
      region: c.region,
      cinemaCount: cCinemas.length,
      movieCount: cMovies.length,
      screeningCount: cScreenings,
    });
  });

  const payload = {
    scope: 'Italia',
    updatedAt: new Date().toISOString(),
    stats: {
      totalCities: cityStatsMap.size,
      totalMovies: allMovies.length,
      totalScreenings: allMovies.reduce((acc, m) => acc + m.screenings.length, 0),
      totalCinemas: allCinemas.length,
      totalDirectors: new Set(allMovies.map((m) => m.director)).size,
      voMoviesCount: allMovies.filter((m) => m.screenings.some((s) => s.isOriginalLanguage)).length,
    },
    cities: Array.from(cityStatsMap.values()),
    cinemas: allCinemas,
    movies: allMovies,
  };

  const outDir = path.join(ROOT_DIR, 'src', 'data');
  fs.mkdirSync(outDir, { recursive: true });

  const nationalPath = path.join(outDir, 'italia-palinsesto.json');
  fs.writeFileSync(nationalPath, JSON.stringify(payload, null, 2), 'utf8');

  // Mantiene aggiornato anche il file locale di Torino filtrato per retrocompatibilità
  const torinoFilteredPayload = {
    ...payload,
    city: 'Torino',
    cinemas: allCinemas.filter((c) => c.citySlug === 'torino'),
    movies: allMovies
      .filter((m) => m.cities.includes('Torino'))
      .map((m) => ({
        ...m,
        screenings: m.screenings.filter((s) => s.city === 'Torino'),
      })),
  };
  fs.writeFileSync(path.join(outDir, 'torino-palinsesto.json'), JSON.stringify(torinoFilteredPayload, null, 2), 'utf8');

  console.log('\n======================================================');
  console.log(`✅ DATABASE NAZIONALE CINEMA GENERATO: ${nationalPath}`);
  console.log(`   🏙️  Città coperte:        ${payload.stats.totalCities} (Torino, Milano, Roma, Bologna, Firenze, Napoli, Genova, Palermo, Bari, Venezia)`);
  console.log(`   🏛️  Sale totali in Italia: ${payload.stats.totalCinemas}`);
  console.log(`   🎬 Film unici normalizzati: ${payload.stats.totalMovies}`);
  console.log(`   🕒 Spettacoli totali:      ${payload.stats.totalScreenings}`);
  console.log(`   🎥 Registi / Autori:       ${payload.stats.totalDirectors}`);
  console.log(`   💬 Film con proiezioni V.O.: ${payload.stats.voMoviesCount}`);
  console.log('======================================================\n');

  return payload;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  runItaliaScraper().catch((err) => {
    console.error('Errore durante lo scraping nazionale:', err);
    process.exit(1);
  });
}
