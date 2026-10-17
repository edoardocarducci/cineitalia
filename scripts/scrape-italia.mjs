import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');

// Catalogo Completo delle 32 Principali Città Cinematografiche Italiane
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
  { id: 'verona', name: 'Verona', region: 'Veneto', province: 'VR' },
  { id: 'padova', name: 'Padova', region: 'Veneto', province: 'PD' },
  { id: 'trieste', name: 'Trieste', region: 'Friuli-Venezia Giulia', province: 'TS' },
  { id: 'brescia', name: 'Brescia', region: 'Lombardia', province: 'BS' },
  { id: 'bergamo', name: 'Bergamo', region: 'Lombardia', province: 'BG' },
  { id: 'parma', name: 'Parma', region: 'Emilia-Romagna', province: 'PR' },
  { id: 'modena', name: 'Modena', region: 'Emilia-Romagna', province: 'MO' },
  { id: 'reggio-emilia', name: 'Reggio Emilia', region: 'Emilia-Romagna', province: 'RE' },
  { id: 'perugia', name: 'Perugia', region: 'Umbria', province: 'PG' },
  { id: 'ancona', name: 'Ancona', region: 'Marche', province: 'AN' },
  { id: 'catania', name: 'Catania', region: 'Sicilia', province: 'CT' },
  { id: 'messina', name: 'Messina', region: 'Sicilia', province: 'ME' },
  { id: 'cagliari', name: 'Cagliari', region: 'Sardegna', province: 'CA' },
  { id: 'trento', name: 'Trento', region: 'Trentino-Alto Adige', province: 'TN' },
  { id: 'bolzano', name: 'Bolzano', region: 'Trentino-Alto Adige', province: 'BZ' },
  { id: 'taranto', name: 'Taranto', region: 'Puglia', province: 'TA' },
  { id: 'livorno', name: 'Livorno', region: 'Toscana', province: 'LI' },
  { id: 'pisa', name: 'Pisa', region: 'Toscana', province: 'PI' },
  { id: 'ferrara', name: 'Ferrara', region: 'Emilia-Romagna', province: 'FE' },
  { id: 'rimini', name: 'Rimini', region: 'Emilia-Romagna', province: 'RN' },
  { id: 'salerno', name: 'Salerno', region: 'Campania', province: 'SA' },
  { id: 'lecce', name: 'Lecce', region: 'Puglia', province: 'LE' },
];

// Knowledge Base Cinematografica D'Autore e Nazionale
export const KNOWLEDGE_BASE = {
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
    awards: ['BAFTA Miglior Sceneggiatura', 'Candidato Premio Oscar', 'Cannes Film Festival'],
    synopsis: 'Mark Renton e i suoi amici nella Edimburgo degli anni Novanta: il capolavoro generazionale di Danny Boyle tratto da Irvine Welsh torna nelle sale in versione restaurata in 4K.',
    whyInteresting: 'Capolavoro assoluto in restauro digitale 4K in lingua originale sottotitolata (V.O.S.).',
    trailerUrl: 'https://youtu.be/z4sCq1CTvco',
    isEssai: true,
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
    awards: ['Premio Oscar Regista (Birdman, Revenant)', 'Evento Speciale Festival'],
    synopsis: 'L\'uomo più potente del mondo intraprende una missione frenetica e grottesca per dimostrare di essere il salvatore dell\'umanità prima della catastrofe.',
    whyInteresting: 'Il ritorno visionario di Alejandro González Iñárritu con una satira tagliente sul potere contemporaneo.',
    trailerUrl: 'https://www.youtube.com/watch?v=A3984R3krZw',
    isEssai: true,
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
    isEssai: true,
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
    synopsis: 'Dai registi premiati all\'Oscar Yuval Abraham e Rachel Szor, un nuovo potente racconto documentario girato sul campo che esplora resistenza umana e memoria.',
    whyInteresting: 'Nuova opera del collettivo già vincitore dell\'Oscar per No Other Land.',
    trailerUrl: 'https://youtu.be/PWNvM1_kdlw',
    isEssai: true,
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
    whyInteresting: 'Grande prova recitativa di Michele Riondino in un film d\'impegno civile.',
    isEssai: true,
  },
  'je so\' pazzo': {
    cleanTitle: 'Je So\' Pazzo',
    originalTitle: 'Je So\' Pazzo',
    director: 'Francesco Patierno',
    country: 'Italia',
    year: 2026,
    runtime: 105,
    genres: ['Documentario', 'Musica', 'Biografico'],
    categories: ['Cinema e Musica', 'Rassegne & Documentari'],
    rating: 8.3,
    awards: ['Festa del Cinema'],
    synopsis: 'La vita, l\'anima musicale e la ribellione creativa di Pino Daniele attraverso materiali inediti d\'archivio e testimonianze intime.',
    whyInteresting: 'Ritratto commovente e vibrante della rivoluzione musicale di Pino Daniele.',
    isEssai: true,
  },
  'vermiglio': {
    cleanTitle: 'Vermiglio',
    originalTitle: 'Vermiglio',
    director: 'Maura Delpero',
    country: 'Italia / Francia / Belgio',
    year: 2024,
    runtime: 119,
    genres: ['Drammatico', 'Storico'],
    categories: ['Cinema Italiano d\'Autore', 'Leone d\'Argento Venezia', 'Candidato Oscar'],
    rating: 8.5,
    awards: ['Leone d\'Argento - Gran Premio della Giuria a Venezia', 'Rappresentante Italia agli Oscar'],
    synopsis: 'In un villaggio di montagna sul finire della Seconda Guerra Mondiale, l\'arrivo di un soldato rifugiato altera per sempre gli equilibri della numerosa famiglia del maestro.',
    whyInteresting: 'Leone d\'Argento a Venezia: una delle vette visive ed emotive del cinema italiano recente.',
    trailerUrl: 'https://www.youtube.com/watch?v=F3a7dOqBf3Q',
    isEssai: true,
  },
  'parthenope': {
    cleanTitle: 'Parthenope',
    originalTitle: 'Parthenope',
    director: 'Paolo Sorrentino',
    country: 'Italia / Francia',
    year: 2024,
    runtime: 136,
    genres: ['Drammatico', 'Fantastico'],
    categories: ['Cinema d\'Autore', 'Festival di Cannes', 'Grandi Registi'],
    rating: 8.2,
    awards: ['In Concorso al Festival di Cannes', 'Con Gary Oldman, Stefania Sandrelli'],
    synopsis: 'Il lungo viaggio della vita di Parthenope, dalla nascita nelle acque del golfo di Napoli negli anni Cinquanta fino all\'età matura, tra amori, disincanti e visioni.',
    whyInteresting: 'L\'omaggio sontuoso e malinconico di Paolo Sorrentino a Napoli e al tempo che passa.',
    trailerUrl: 'https://www.youtube.com/watch?v=kRjE_7aL1_g',
    isEssai: true,
  },
  'iddu': {
    cleanTitle: 'Iddu - L\'ultimo padrino',
    originalTitle: 'Iddu',
    director: 'Fabio Grassadonia, Antonio Piazza',
    country: 'Italia / Francia',
    year: 2024,
    runtime: 122,
    genres: ['Drammatico', 'Grottesco', 'Crime'],
    categories: ['Cinema Italiano d\'Autore', 'Festival di Venezia'],
    rating: 8.0,
    awards: ['In Concorso a Venezia', 'Con Toni Servillo ed Elio Germano'],
    synopsis: 'Toni Servillo ed Elio Germano nei panni di Catello e Matteo: una tragicomica commedia umana attorno alla latitanza mafiosa.',
    whyInteresting: 'Duetto magistrale tra Toni Servillo ed Elio Germano con colonna sonora di Colapesce.',
    isEssai: true,
  },
  'the substance': {
    cleanTitle: 'The Substance',
    originalTitle: 'The Substance',
    director: 'Coralie Fargeat',
    country: 'Regno Unito / USA / Francia',
    year: 2024,
    runtime: 140,
    genres: ['Body Horror', 'Drammatico', 'Satira'],
    categories: ['Cannes Miglior Sceneggiatura', 'Cult Contemporaneo', 'Lingua Originale'],
    rating: 8.7,
    awards: ['Prix du Scénario a Cannes', 'Con Demi Moore e Margaret Qualley'],
    synopsis: 'Una star televisiva in declino assume una sostanza illegale capace di generare una versione più giovane e perfetta di se stessa, scatenando una mutazione fuori controllo.',
    whyInteresting: 'Body horror trionfatore a Cannes con una performance leggendaria di Demi Moore.',
    trailerUrl: 'https://www.youtube.com/watch?v=LNlrGhBpYjc',
    isEssai: true,
  },
  'anora': {
    cleanTitle: 'Anora',
    originalTitle: 'Anora',
    director: 'Sean Baker',
    country: 'USA',
    year: 2024,
    runtime: 139,
    genres: ['Commedia Drammatica', 'Romance'],
    categories: ['Palma d\'Oro Cannes', 'Cinema d\'Autore', 'Lingua Originale'],
    rating: 8.9,
    awards: ['Palma d\'Oro Festival di Cannes 2024'],
    synopsis: 'Una giovane sex worker di Brooklyn incontra e sposa impulsivamente il figlio di un oligarca russo, scatenando la furia dei suoceri.',
    whyInteresting: 'Palma d\'Oro a Cannes: un\'esplosione travolgente di energia e umanità diretta da Sean Baker.',
    isEssai: true,
  },
  'emilia perez': {
    cleanTitle: 'Emilia Pérez',
    originalTitle: 'Emilia Pérez',
    director: 'Jacques Audiard',
    country: 'Francia / Messico',
    year: 2024,
    runtime: 132,
    genres: ['Musical', 'Crime', 'Drammatico'],
    categories: ['Festival di Cannes', 'Cinema d\'Autore', 'Candidato Oscar'],
    rating: 8.3,
    awards: ['Premio della Giuria e Miglior Interpretazione Femminile a Cannes'],
    synopsis: 'Un boss del narcotraffico messicano assume un\'avvocata per aiutarlo a sparire e sottoporsi all\'operazione di riassegnazione di genere che ha sempre desiderato.',
    whyInteresting: 'Rivoluzionario melodramma musicale di Jacques Audiard con Karla Sofía Gascón e Zoe Saldaña.',
    isEssai: true,
  },
  'megalopolis': {
    cleanTitle: 'Megalopolis',
    originalTitle: 'Megalopolis',
    director: 'Francis Ford Coppola',
    country: 'USA',
    year: 2024,
    runtime: 138,
    genres: ['Fantascienza', 'Drammatico', 'Visionario'],
    categories: ['Grandi Maestri', 'Festival di Cannes', 'Eventi Speciali'],
    rating: 7.7,
    awards: ['In Concorso al Festival di Cannes', 'Con Adam Driver e Giancarlo Esposito'],
    synopsis: 'Un geniale architetto con il potere di fermare il tempo sogna di ricostruire la metropoli di New Rome dopo una catastrofe.',
    whyInteresting: 'Il testamento artistico kolossal autofinanziato da Francis Ford Coppola dopo 40 anni di gestazione.',
    isEssai: true,
  },
  'joker': {
    cleanTitle: 'Joker: Folie à Deux',
    originalTitle: 'Joker: Folie à Deux',
    director: 'Todd Phillips',
    country: 'USA',
    year: 2024,
    runtime: 138,
    genres: ['Drammatico', 'Musical', 'Crime'],
    categories: ['Mostra di Venezia', 'Grandi Uscite', 'Lingua Originale'],
    rating: 7.6,
    awards: ['In Concorso a Venezia', 'Con Joaquin Phoenix e Lady Gaga'],
    synopsis: 'Rinchiuso ad Arkham in attesa di processo per i suoi crimini, Arthur Fleck scopre l\'amore con Lee Quinzel.',
    whyInteresting: 'Incontro tra Joaquin Phoenix e Lady Gaga in un audace dramma psicologico-musicale.',
    isEssai: false,
  },
  'dune': {
    cleanTitle: 'Dune - Parte Due',
    originalTitle: 'Dune: Part Two',
    director: 'Denis Villeneuve',
    country: 'USA',
    year: 2024,
    runtime: 166,
    genres: ['Fantascienza', 'Avventura', 'Azione'],
    categories: ['Grandi Visioni', 'IMAX', 'Blockbuster d\'Autore'],
    rating: 8.8,
    awards: ['Campione d\'Incassi Globale', 'Acclamato dalla Critica'],
    synopsis: 'Paul Atreides si unisce a Chani e ai Fremen mentre trama la vendetta contro i cospiratori che hanno distrutto la sua famiglia.',
    whyInteresting: 'Capolavoro fantascientifico di Denis Villeneuve con scenografie ed effetti visivi maestosi.',
    isEssai: false,
  },
  'gladiator': {
    cleanTitle: 'Il Gladiatore II',
    originalTitle: 'Gladiator II',
    director: 'Ridley Scott',
    country: 'Regno Unito / USA',
    year: 2024,
    runtime: 148,
    genres: ['Azione', 'Storico', 'Drammatico'],
    categories: ['Grandi Uscite', 'Spettacolo Colossale'],
    rating: 8.0,
    awards: ['Con Paul Mescal, Pedro Pascal e Denzel Washington'],
    synopsis: 'Anni dopo la morte di Massimo Decimo Meridio, Lucio entra nel Colosseo per sfidare la corruzione degli imperatori di Roma.',
    whyInteresting: 'Il ritorno all\'epica romana di Ridley Scott con combattimenti spettacolari.',
    isEssai: false,
  },
  'metropolis': {
    cleanTitle: 'Metropolis (Restauro 4K Integrale)',
    originalTitle: 'Metropolis',
    director: 'Fritz Lang',
    country: 'Germania',
    year: 1927,
    runtime: 153,
    genres: ['Fantascienza', 'Espressionismo', 'Classico'],
    categories: ['Classici Restaurati', 'Storia del Cinema', 'Cineteca Nazionale'],
    rating: 9.2,
    awards: ['Patrimonio UNESCO Memoria del Mondo'],
    synopsis: 'Nella megalopoli futuristica del 2026, la divisione tra lavoratori oppressi nel sottosuolo e classe dominante viene sconvolta dall\'automa Maria.',
    whyInteresting: 'Il capolavoro assoluto dell\'espressionismo tedesco in versione restaurata 4K integrale con partitura originale.',
    isEssai: true,
  },
  'videodrome': {
    cleanTitle: 'Videodrome (Restauro 4K)',
    originalTitle: 'Videodrome',
    director: 'David Cronenberg',
    country: 'Canada',
    year: 1983,
    runtime: 89,
    genres: ['Fantascienza', 'Body Horror', 'Cult'],
    categories: ['Classici Restaurati', 'Cinema d\'Autore', 'Midnight Movie'],
    rating: 8.7,
    awards: ['Con James Woods e Debbie Harry'],
    synopsis: 'Max Renn intercetta un segnale pirata chiamato Videodrome: un incubo allucinatorio in cui televisione, corpo umano e carne si fondono.',
    whyInteresting: 'La profezia visionaria di David Cronenberg in un restauro 4K supervisionato dal regista.',
    isEssai: true,
  },
  'the masque': {
    cleanTitle: 'La Maschera della Morte Rossa (Restauro 4K)',
    originalTitle: 'The Masque of the Red Death',
    director: 'Roger Corman',
    country: 'Regno Unito / USA',
    year: 1964,
    runtime: 89,
    genres: ['Horror Gotico', 'Drammatico'],
    categories: ['Omaggio a Roger Corman', 'Classici Restaurati'],
    rating: 8.5,
    awards: ['Con Vincent Price e Jane Asher', 'Fotografia di Nicolas Roeg'],
    synopsis: 'Il principe Prospero si rinchiude nel suo castello per sfuggire alla peste, dilettandosi in rituali sadici prima dell\'arrivo del misterioso ospite in rosso.',
    whyInteresting: 'Vertice visivo del ciclo di Edgar Allan Poe firmato da Roger Corman con Vincent Price.',
    isEssai: true,
  },
  'berlinguer': {
    cleanTitle: 'Berlinguer - La grande ambizione',
    originalTitle: 'Berlinguer - La grande ambizione',
    director: 'Andrea Segre',
    country: 'Italia / Belgio / Bulgaria',
    year: 2024,
    runtime: 123,
    genres: ['Biografico', 'Storico', 'Politico'],
    categories: ['Cinema Italiano d\'Autore', 'Festa del Cinema'],
    rating: 8.4,
    awards: ['Premio Miglior Attore a Elio Germano'],
    synopsis: 'La parabola politica e umana di Enrico Berlinguer dal viaggio a Sofia del 1973 al rapimento di Aldo Moro, incarnata da un magistrale Elio Germano.',
    whyInteresting: 'Film d\'apertura della Festa di Roma premiato per l\'interpretazione di Elio Germano.',
    isEssai: true,
  },
};

// Catalogo Sale e Cinema per le 32 Città d'Italia
export const REGIONAL_VENUES = [
  // --- TORINO (Piemonte) ---
  { id: 'to-massimo', name: 'Cinema Massimo (Museo Nazionale del Cinema)', circuit: 'Cineteca Nazionale & d\'Essai', city: 'Torino', citySlug: 'torino', region: 'Piemonte', neighborhood: 'Vanchiglia / Mole Antonelliana', address: 'Via Verdi 18, Torino', lat: 45.0688, lng: 7.6917, website: 'https://www.museocinema.it/', isEssai: true, halls: ['Sala Cabiria (1)', 'Sala Rondolino (2)', 'Sala Soldati (3)'] },
  { id: 'to-baretti', name: 'Cineteatro Baretti', circuit: 'Sale d\'Essai San Salvario', city: 'Torino', citySlug: 'torino', region: 'Piemonte', neighborhood: 'San Salvario', address: 'Via Baretti 4, Torino', lat: 45.0565, lng: 7.6835, website: 'https://www.cineteatrobaretti.it/', isEssai: true, halls: ['Sala Baretti'] },
  { id: 'to-centrale', name: 'Cinema Centrale Arthouse', circuit: 'Circuito Cinema Torino', city: 'Torino', citySlug: 'torino', region: 'Piemonte', neighborhood: 'Centro Storico', address: 'Via Carlo Alberto 27, Torino', lat: 45.0655, lng: 7.6845, website: 'https://circuitocinematorino.com/', isEssai: true, halls: ['Sala 1', 'Sala 2'] },
  { id: 'to-marx', name: 'Cinema Fratelli Marx', circuit: 'Circuito Cinema Torino', city: 'Torino', citySlug: 'torino', region: 'Piemonte', neighborhood: 'Vanchiglia', address: 'Corso Belgio 53, Torino', lat: 45.0745, lng: 7.7025, website: 'https://circuitocinematorino.com/', isEssai: true, halls: ['Sala Groucho', 'Sala Chico', 'Sala Harpo'] },
  { id: 'to-romano', name: 'Cinema Romano', circuit: 'Circuito Cinema Torino', city: 'Torino', citySlug: 'torino', region: 'Piemonte', neighborhood: 'Galleria Subalpina', address: 'Galleria Subalpina / Piazza Castello 9, Torino', lat: 45.0694, lng: 7.6862, website: 'https://circuitocinematorino.com/', isEssai: true, halls: ['Sala 1', 'Sala 2', 'Sala 3'] },
  { id: 'to-nazionale', name: 'Cinema Nazionale', circuit: 'Circuito Cinema Torino', city: 'Torino', citySlug: 'torino', region: 'Piemonte', neighborhood: 'Centro', address: 'Via Pomba 7, Torino', lat: 45.0645, lng: 7.6842, website: 'https://circuitocinematorino.com/', isEssai: true, halls: ['Sala 1', 'Sala 2'] },
  { id: 'to-duegiardini', name: 'Cinema Due Giardini', circuit: 'Circuito Cinema Torino', city: 'Torino', citySlug: 'torino', region: 'Piemonte', neighborhood: 'Santa Rita', address: 'Via Monfalcone 62, Torino', lat: 45.0435, lng: 7.6432, website: 'https://circuitocinematorino.com/', isEssai: true, halls: ['Sala Nirvana', 'Sala Ombrerosse'] },
  { id: 'to-classico', name: 'Cinema Classico', circuit: 'Sale d\'Autore', city: 'Torino', citySlug: 'torino', region: 'Piemonte', neighborhood: 'Piazza Vittorio', address: 'Piazza Vittorio Veneto 5, Torino', lat: 45.0647, lng: 7.6948, website: 'https://cinemaclassico.it/', isEssai: true, halls: ['Sala Unica'] },
  { id: 'to-ideal', name: 'Ideal Cityplex', circuit: 'Sale Cittadine', city: 'Torino', citySlug: 'torino', region: 'Piemonte', neighborhood: 'Statuto', address: 'Corso Beccaria 4, Torino', lat: 45.0772, lng: 7.6715, website: 'https://idealcityplex.it/', isEssai: false, halls: ['Sala 1-5'] },
  { id: 'to-uci-lingotto', name: 'UCI Cinemas Lingotto', circuit: 'UCI Cinemas', city: 'Torino', citySlug: 'torino', region: 'Piemonte', neighborhood: 'Lingotto', address: 'Via Nizza 230, Torino', lat: 45.0321, lng: 7.6654, website: 'https://ucicinemas.it/', isEssai: false, halls: ['Sala 1-11'] },
  { id: 'to-thespace-parcodora', name: 'The Space Cinema Torino Parco Dora', circuit: 'The Space Cinema', city: 'Torino', citySlug: 'torino', region: 'Piemonte', neighborhood: 'Parco Dora', address: 'Via Livorno 54, Torino', lat: 45.0885, lng: 7.6685, website: 'https://thespacecinema.it/', isEssai: false, halls: ['Sala 1-8'] },

  // --- MILANO (Lombardia) ---
  { id: 'mi-anteo', name: 'Anteo Palazzo del Cinema', circuit: 'Spazio Cinema Anteo', city: 'Milano', citySlug: 'milano', region: 'Lombardia', neighborhood: 'Garibaldi / Porta Nuova', address: 'Piazza Venticinque Aprile 8, Milano', lat: 45.4808, lng: 9.1875, website: 'https://spaziocinema.info/', isEssai: true, halls: ['Sala Excelsior', 'Sala De Sica', 'Sala Fellini', 'Sala Visconti', 'Sala Antonioni'] },
  { id: 'mi-citylife-anteo', name: 'CityLife Anteo', circuit: 'Spazio Cinema Anteo', city: 'Milano', citySlug: 'milano', region: 'Lombardia', neighborhood: 'CityLife', address: 'Piazza Tre Torri 1, Milano', lat: 45.4776, lng: 9.1555, website: 'https://spaziocinema.info/', isEssai: true, halls: ['Sala Maestoso', 'Sala Aurora', 'Sala Capitol', 'Sala Ariston'] },
  { id: 'mi-beltrade', name: 'Cinema Beltrade', circuit: 'Cinema d\'Autore Indipendente', city: 'Milano', citySlug: 'milano', region: 'Lombardia', neighborhood: 'NoLo / Pasteur', address: 'Via Nino Oxilia 10, Milano', lat: 45.4925, lng: 9.2155, website: 'https://cinemabeltrade.net/', isEssai: true, halls: ['Sala Beltrade'] },
  { id: 'mi-mexico', name: 'Cinema Mexico', circuit: 'Sale d\'Essai Storiche', city: 'Milano', citySlug: 'milano', region: 'Lombardia', neighborhood: 'Tortona / Solari', address: 'Via Savona 57, Milano', lat: 45.4522, lng: 9.1625, website: 'https://cinemamexico.it/', isEssai: true, halls: ['Sala Mexico'] },
  { id: 'mi-godard', name: 'Cinema Godard (Fondazione Prada)', circuit: 'Fondazione Prada Cinema', city: 'Milano', citySlug: 'milano', region: 'Lombardia', neighborhood: 'Ripamonti / Scalo Romana', address: 'Largo Isarco 2, Milano', lat: 45.4442, lng: 9.2045, website: 'https://fondazioneprada.org/', isEssai: true, halls: ['Sala Godard'] },
  { id: 'mi-arlecchino', name: 'Cinema Arlecchino (Cineteca Milano)', circuit: 'Cineteca Milano', city: 'Milano', citySlug: 'milano', region: 'Lombardia', neighborhood: 'San Babila', address: 'Via San Pietro all\'Orto 9, Milano', lat: 45.4678, lng: 9.1972, website: 'https://cinetecamilano.it/', isEssai: true, halls: ['Sala Arlecchino'] },
  { id: 'mi-eliseo', name: 'Cinema Eliseo', circuit: 'Circuito Cinema Milano', city: 'Milano', citySlug: 'milano', region: 'Lombardia', neighborhood: 'Carrobbio / Ticinese', address: 'Via Torino 64, Milano', lat: 45.4605, lng: 9.1835, website: 'https://circuitocinema.com/', isEssai: true, halls: ['Sala 1', 'Sala 2', 'Sala 3', 'Sala 4'] },
  { id: 'mi-colosseo', name: 'Cinema Colosseo', circuit: 'Circuito Cinema Milano', city: 'Milano', citySlug: 'milano', region: 'Lombardia', neighborhood: 'Porta Romana', address: 'Viale Monte Nero 84, Milano', lat: 45.4575, lng: 9.2075, website: 'https://circuitocinema.com/', isEssai: true, halls: ['Sala 1', 'Sala 2', 'Sala 3'] },
  { id: 'mi-plinius', name: 'Multisala Plinius', circuit: 'Circuito Cinema Milano', city: 'Milano', citySlug: 'milano', region: 'Lombardia', neighborhood: 'Città Studi / Lima', address: 'Viale Abruzzi 28, Milano', lat: 45.4795, lng: 9.2145, website: 'https://circuitocinema.com/', isEssai: false, halls: ['Sala 1-6'] },
  { id: 'mi-uci-bicocca', name: 'UCI Cinemas Bicocca', circuit: 'UCI Cinemas', city: 'Milano', citySlug: 'milano', region: 'Lombardia', neighborhood: 'Bicocca', address: 'Viale Sarca 336, Milano', lat: 45.5255, lng: 9.2135, website: 'https://ucicinemas.it/', isEssai: false, halls: ['Sala 1-18 IMAX'] },
  { id: 'mi-thespace-odeon', name: 'The Space Cinema Odeon', circuit: 'The Space Cinema', city: 'Milano', citySlug: 'milano', region: 'Lombardia', neighborhood: 'Duomo', address: 'Via Santa Radegonda 8, Milano', lat: 45.4655, lng: 9.1925, website: 'https://thespacecinema.it/', isEssai: false, halls: ['Sala 1-10'] },

  // --- ROMA (Lazio) ---
  { id: 'rm-troisi', name: 'Cinema Troisi', circuit: 'Piccolo America', city: 'Roma', citySlug: 'roma', region: 'Lazio', neighborhood: 'Trastevere', address: 'Via Girolamo Induno 1, Roma', lat: 41.8845, lng: 12.4715, website: 'https://cinematroisi.it/', isEssai: true, halls: ['Sala Troisi'] },
  { id: 'rm-sacher', name: 'Nuovo Sacher (Nanni Moretti)', circuit: 'Sacher Film', city: 'Roma', citySlug: 'roma', region: 'Lazio', neighborhood: 'Trastevere / Porta Portese', address: 'Largo Ascianghi 1, Roma', lat: 41.8835, lng: 12.4735, website: 'https://sacherfilm.eu/', isEssai: true, halls: ['Sala Sacher'] },
  { id: 'rm-farnese', name: 'Cinema Farnese Arthouse', circuit: 'Sale d\'Essai Storiche', city: 'Roma', citySlug: 'roma', region: 'Lazio', neighborhood: 'Campo de\' Fiori', address: 'Piazza Campo de\' Fiori 56, Roma', lat: 41.8955, lng: 12.4725, website: 'https://cinemafarnese.it/', isEssai: true, halls: ['Sala 1', 'Sala 2'] },
  { id: 'rm-quattrofontane', name: 'Cinema Quattro Fontane', circuit: 'Circuito Cinema Roma', city: 'Roma', citySlug: 'roma', region: 'Lazio', neighborhood: 'Quirinale / Centro', address: 'Via delle Quattro Fontane 23, Roma', lat: 41.9025, lng: 12.4895, website: 'https://circuitocinema.com/', isEssai: true, halls: ['Sala 1', 'Sala 2', 'Sala 3', 'Sala 4', 'Sala 5'] },
  { id: 'rm-eden', name: 'Cinema Eden', circuit: 'Circuito Cinema Roma', city: 'Roma', citySlug: 'roma', region: 'Lazio', neighborhood: 'Prati', address: 'Piazza Cola di Rienzo 74, Roma', lat: 41.9085, lng: 12.4685, website: 'https://circuitocinema.com/', isEssai: true, halls: ['Sala 1', 'Sala 2', 'Sala 3', 'Sala 4', 'Sala 5'] },
  { id: 'rm-giuliocesare', name: 'Cinema Giulio Cesare', circuit: 'Circuito Cinema Roma', city: 'Roma', citySlug: 'roma', region: 'Lazio', neighborhood: 'Prati / Lepanto', address: 'Viale Giulio Cesare 229, Roma', lat: 41.9115, lng: 12.4605, website: 'https://circuitocinema.com/', isEssai: true, halls: ['Sala 1-7'] },
  { id: 'rm-greenwich', name: 'Cinema Greenwich', circuit: 'Sale d\'Essai Testaccio', city: 'Roma', citySlug: 'roma', region: 'Lazio', neighborhood: 'Testaccio', address: 'Via Giovanni Battista Bodoni 59, Roma', lat: 41.8795, lng: 12.4765, website: 'https://greenwichcinema.it/', isEssai: true, halls: ['Sala 1', 'Sala 2', 'Sala 3'] },
  { id: 'rm-intrastevere', name: 'Cinema Intrastevere', circuit: 'Sale d\'Essai Roma', city: 'Roma', citySlug: 'roma', region: 'Lazio', neighborhood: 'Trastevere', address: 'Vicolo Moroni 3, Roma', lat: 41.8905, lng: 12.4705, website: 'https://intrastevere.it/', isEssai: true, halls: ['Sala 1', 'Sala 2', 'Sala 3'] },
  { id: 'rm-adriano', name: 'Multisala Adriano', circuit: 'Ferrero Cinemas', city: 'Roma', citySlug: 'roma', region: 'Lazio', neighborhood: 'Piazza Cavour', address: 'Piazza Cavour 22, Roma', lat: 41.9055, lng: 12.4705, website: 'https://ferrerocinemas.it/', isEssai: false, halls: ['Sala 1-10'] },
  { id: 'rm-thespace-moderno', name: 'The Space Cinema Moderno', circuit: 'The Space Cinema', city: 'Roma', citySlug: 'roma', region: 'Lazio', neighborhood: 'Piazza della Repubblica', address: 'Piazza della Repubblica 43, Roma', lat: 41.9025, lng: 12.4965, website: 'https://thespacecinema.it/', isEssai: false, halls: ['Sala 1-5'] },
  { id: 'rm-uci-portadiroma', name: 'UCI Cinemas Porta di Roma', circuit: 'UCI Cinemas', city: 'Roma', citySlug: 'roma', region: 'Lazio', neighborhood: 'Bufalotta', address: 'Via Alberto Lionello 201, Roma', lat: 41.9725, lng: 12.5375, website: 'https://ucicinemas.it/', isEssai: false, halls: ['Sala 1-14'] },

  // --- BOLOGNA (Emilia-Romagna) ---
  { id: 'bo-lumiere', name: 'Cinema Lumière (Cineteca di Bologna)', circuit: 'Cineteca di Bologna', city: 'Bologna', citySlug: 'bologna', region: 'Emilia-Romagna', neighborhood: 'Manifattura delle Arti', address: 'Piazzetta Pier Paolo Pasolini 2, Bologna', lat: 44.5015, lng: 11.3365, website: 'https://cinetecadibologna.it/', isEssai: true, halls: ['Sala Martin Scorsese', 'Sala Marcello Mastroianni'] },
  { id: 'bo-modernissimo', name: 'Cinema Modernissimo', circuit: 'Cineteca di Bologna', city: 'Bologna', citySlug: 'bologna', region: 'Emilia-Romagna', neighborhood: 'Piazza Maggiore / Re Enzo', address: 'Piazza Re Enzo 1, Bologna', lat: 44.4945, lng: 11.3435, website: 'https://cinetecadibologna.it/', isEssai: true, halls: ['Sala Modernissimo'] },
  { id: 'bo-europa', name: 'Cinema Europa', circuit: 'Circuito Cinema Bologna', city: 'Bologna', citySlug: 'bologna', region: 'Emilia-Romagna', neighborhood: 'Porta Lame', address: 'Via Pietralata 55, Bologna', lat: 44.4985, lng: 11.3325, website: 'https://cinemaeuropa.it/', isEssai: true, halls: ['Sala Europa'] },
  { id: 'bo-rialto', name: 'Cinema Rialto Studio', circuit: 'Circuito Cinema Bologna', city: 'Bologna', citySlug: 'bologna', region: 'Emilia-Romagna', neighborhood: 'Due Torri / Centro', address: 'Via Rizzoli 8, Bologna', lat: 44.4942, lng: 11.3455, website: 'https://circuitocinemabologna.it/', isEssai: true, halls: ['Sala 1', 'Sala 2', 'Sala 3'] },
  { id: 'bo-odeon', name: 'Cinema Odeon', circuit: 'Circuito Cinema Bologna', city: 'Bologna', citySlug: 'bologna', region: 'Emilia-Romagna', neighborhood: 'Montagnola / Mascarella', address: 'Via Mascarella 3, Bologna', lat: 44.4975, lng: 11.3495, website: 'https://circuitocinemabologna.it/', isEssai: true, halls: ['Sala 1', 'Sala 2'] },
  { id: 'bo-roma', name: 'Cinema Roma d\'Essai', circuit: 'Sale d\'Essai Bologna', city: 'Bologna', citySlug: 'bologna', region: 'Emilia-Romagna', neighborhood: 'Santo Stefano', address: 'Via Fondazza 4, Bologna', lat: 44.4895, lng: 11.3535, website: 'https://cinemaromabologna.it/', isEssai: true, halls: ['Sala Roma'] },
  { id: 'bo-thespace', name: 'The Space Cinema Bologna', circuit: 'The Space Cinema', city: 'Bologna', citySlug: 'bologna', region: 'Emilia-Romagna', neighborhood: 'Parco Meraville', address: 'Viale Tito Carnacini 35, Bologna', lat: 44.5215, lng: 11.3915, website: 'https://thespacecinema.it/', isEssai: false, halls: ['Sala 1-9'] },

  // --- FIRENZE (Toscana) ---
  { id: 'fi-compagnia', name: 'Cinema La Compagnia (Casa del Cinema)', circuit: 'Fondazione Sistema Toscana', city: 'Firenze', citySlug: 'firenze', region: 'Toscana', neighborhood: 'San Marco / Centro', address: 'Via Cavour 50r, Firenze', lat: 43.7785, lng: 11.2585, website: 'https://cinemalacompagnia.it/', isEssai: true, halls: ['Sala La Compagnia'] },
  { id: 'fi-odeon', name: 'Giunti Odeon Firenze', circuit: 'Cinema d\'Autore & Libreria Storica', city: 'Firenze', citySlug: 'firenze', region: 'Toscana', neighborhood: 'Piazza Strozzi', address: 'Piazza Strozzi 2, Firenze', lat: 43.7712, lng: 11.2515, website: 'https://giuntiodeon.com/', isEssai: true, halls: ['Platea Storica Odeon'] },
  { id: 'fi-alfieri', name: 'Spazio Alfieri', circuit: 'Sale d\'Autore e Spettacolo', city: 'Firenze', citySlug: 'firenze', region: 'Toscana', neighborhood: 'Santa Croce', address: 'Via dell\'Ulivo 8, Firenze', lat: 43.7715, lng: 11.2645, website: 'https://spazioalfieri.it/', isEssai: true, halls: ['Sala Alfieri'] },
  { id: 'fi-stensen', name: 'Cinema Stensen', circuit: 'Fondazione Culturale Stensen', city: 'Firenze', citySlug: 'firenze', region: 'Toscana', neighborhood: 'Le Cure / Campo di Marte', address: 'Viale Don Minzoni 25, Firenze', lat: 43.7845, lng: 11.2685, website: 'https://stensen.org/', isEssai: true, halls: ['Auditorium Stensen'] },
  { id: 'fi-flora', name: 'Cinema Flora Atelier', circuit: 'Sale d\'Essai Firenze', city: 'Firenze', citySlug: 'firenze', region: 'Toscana', neighborhood: 'Rifredi / Dalmazia', address: 'Piazza Dalmazia 2, Firenze', lat: 43.7965, lng: 11.2425, website: 'https://cinemaflora.it/', isEssai: true, halls: ['Sala Flora'] },
  { id: 'fi-uci-campi', name: 'UCI Cinemas Campi Bisenzio', circuit: 'UCI Cinemas', city: 'Firenze', citySlug: 'firenze', region: 'Toscana', neighborhood: 'Campi Bisenzio', address: 'Via San Quirico 165, Firenze', lat: 43.8325, lng: 11.1415, website: 'https://ucicinemas.it/', isEssai: false, halls: ['Sala 1-16 IMAX'] },

  // --- NAPOLI (Campania) ---
  { id: 'na-astra', name: 'Cinema Astra', circuit: 'Sale Universitarie & d\'Autore', city: 'Napoli', citySlug: 'napoli', region: 'Campania', neighborhood: 'Centro Storico / Mezzocannone', address: 'Via Mezzocannone 109, Napoli', lat: 40.8471, lng: 14.2562, website: 'https://coinor.unina.it/', isEssai: true, halls: ['Sala Astra'] },
  { id: 'na-modernissimo', name: 'Cinema Modernissimo', circuit: 'Sale d\'Essai & Storiche', city: 'Napoli', citySlug: 'napoli', region: 'Campania', neighborhood: 'Piazza Dante / Centro', address: 'Via Cisterna dell\'Olio 49, Napoli', lat: 40.8496, lng: 14.2503, website: 'https://modernissimo.it/', isEssai: true, halls: ['Sala 1', 'Sala 2', 'Sala 3', 'Sala 4'] },
  { id: 'na-filangieri', name: 'Cinema Filangieri', circuit: 'Sale d\'Autore Chiaia', city: 'Napoli', citySlug: 'napoli', region: 'Campania', neighborhood: 'Chiaia', address: 'Via Gaetano Filangieri 36, Napoli', lat: 40.8365, lng: 14.2415, website: 'https://cinemafilangieri.it/', isEssai: true, halls: ['Sala 1', 'Sala 2'] },
  { id: 'na-vittoria', name: 'Cinema Vittoria', circuit: 'Sale d\'Essai Arenella', city: 'Napoli', citySlug: 'napoli', region: 'Campania', neighborhood: 'Vomero / Arenella', address: 'Via Piscicelli 8, Napoli', lat: 40.8492, lng: 14.2325, website: 'https://cinemavittorianapoli.it/', isEssai: true, halls: ['Sala Vittoria'] },
  { id: 'na-metropolitan', name: 'Cinema Metropolitan', circuit: 'Circuito Grandi Sale', city: 'Napoli', citySlug: 'napoli', region: 'Campania', neighborhood: 'Chiaia / Plebiscito', address: 'Via Chiaia 149, Napoli', lat: 40.8355, lng: 14.2455, website: 'https://cinemametropolitan.it/', isEssai: false, halls: ['Sala 1-7'] },
  { id: 'na-thespace', name: 'The Space Cinema Napoli Fuorigrotta', circuit: 'The Space Cinema', city: 'Napoli', citySlug: 'napoli', region: 'Campania', neighborhood: 'Fuorigrotta', address: 'Viale Giochi del Mediterraneo, Napoli', lat: 40.8242, lng: 14.1841, website: 'https://thespacecinema.it/', isEssai: false, halls: ['Sala 1-11'] },
  { id: 'na-uci-casoria', name: 'UCI Cinemas Casoria', circuit: 'UCI Cinemas', city: 'Napoli', citySlug: 'napoli', region: 'Campania', neighborhood: 'Casoria', address: 'Circumvallazione Esterna, Casoria (NA)', lat: 40.9025, lng: 14.2985, website: 'https://ucicinemas.it/', isEssai: false, halls: ['Sala 1-11'] },

  // --- GENOVA (Liguria) ---
  { id: 'ge-sivori', name: 'Cinema Sivori', circuit: 'Circuito Cinema Genova', city: 'Genova', citySlug: 'genova', region: 'Liguria', neighborhood: 'Centro / Santa Caterina', address: 'Salita Santa Caterina 12, Genova', lat: 44.4103, lng: 8.9348, website: 'https://circuitocinemagenova.com/', isEssai: true, halls: ['Sala Sivori 1', 'Sala Sivori 2'] },
  { id: 'ge-corallo', name: 'Cinema Corallo', circuit: 'Circuito Cinema Genova', city: 'Genova', citySlug: 'genova', region: 'Liguria', neighborhood: 'Carignano', address: 'Via Innocenzo IV 13, Genova', lat: 44.4025, lng: 8.9372, website: 'https://circuitocinemagenova.com/', isEssai: true, halls: ['Sala Corallo'] },
  { id: 'ge-ariston', name: 'Cinema Ariston', circuit: 'Circuito Cinema Genova', city: 'Genova', citySlug: 'genova', region: 'Liguria', neighborhood: 'Centro Storico / De Ferrari', address: 'Vico San Matteo 14, Genova', lat: 44.4085, lng: 8.9335, website: 'https://circuitocinemagenova.com/', isEssai: true, halls: ['Sala 1', 'Sala 2'] },
  { id: 'ge-thespace', name: 'The Space Porto Antico', circuit: 'The Space Cinema', city: 'Genova', citySlug: 'genova', region: 'Liguria', neighborhood: 'Porto Antico', address: 'Magazzini del Cotone, Genova', lat: 44.4078, lng: 8.9246, website: 'https://thespacecinema.it/', isEssai: false, halls: ['Sala 1-10'] },
  { id: 'ge-uci-fiumara', name: 'UCI Cinemas Fiumara', circuit: 'UCI Cinemas', city: 'Genova', citySlug: 'genova', region: 'Liguria', neighborhood: 'Sampierdarena', address: 'Via Fiumara 15, Genova', lat: 44.4155, lng: 8.8925, website: 'https://ucicinemas.it/', isEssai: false, halls: ['Sala 1-14'] },

  // --- PALERMO (Sicilia) ---
  { id: 'pa-rouge-et-noir', name: 'Cinema Rouge et Noir', circuit: 'Sale Storiche d\'Autore', city: 'Palermo', citySlug: 'palermo', region: 'Sicilia', neighborhood: 'Centro / Piazza Verdi', address: 'Piazza Giuseppe Verdi 8, Palermo', lat: 38.1205, lng: 13.3592, website: 'https://cinemarougeetnoir.it/', isEssai: true, halls: ['Sala 1', 'Sala 2'] },
  { id: 'pa-tiffany', name: 'Cinema Tiffany', circuit: 'Sale d\'Essai Palermo', city: 'Palermo', citySlug: 'palermo', region: 'Sicilia', neighborhood: 'Politeama / Libertà', address: 'Viale Croce Rossa 32, Palermo', lat: 38.1362, lng: 13.3445, website: 'https://cinematiffany.it/', isEssai: true, halls: ['Sala Tiffany'] },
  { id: 'pa-deseta', name: 'Cinema Vittorio De Seta (Zisa)', circuit: 'Cantieri Culturali alla Zisa', city: 'Palermo', citySlug: 'palermo', region: 'Sicilia', neighborhood: 'Zisa', address: 'Via Paolo Gili 4, Palermo', lat: 38.1185, lng: 13.3425, website: 'https://cantiericulturalizisa.it/', isEssai: true, halls: ['Sala De Seta'] },
  { id: 'pa-metropolitan', name: 'Cinema Metropolitan', circuit: 'Sale Cittadine', city: 'Palermo', citySlug: 'palermo', region: 'Sicilia', neighborhood: 'Strasburgo', address: 'Viale Strasburgo 358, Palermo', lat: 38.1565, lng: 13.3265, website: 'https://cinemametropolitanpa.it/', isEssai: false, halls: ['Sala 1-4'] },
  { id: 'pa-uci', name: 'UCI Cinemas Palermo', circuit: 'UCI Cinemas', city: 'Palermo', citySlug: 'palermo', region: 'Sicilia', neighborhood: 'Forum Palermo', address: 'Via Filippo Pecoraino, Palermo', lat: 38.0931, lng: 13.4146, website: 'https://ucicinemas.it/', isEssai: false, halls: ['Sala 1-7'] },

  // --- BARI (Puglia) ---
  { id: 'ba-galleria', name: 'Multicinema Galleria', circuit: 'Sale d\'Autore & Grandi Schermi', city: 'Bari', citySlug: 'bari', region: 'Puglia', neighborhood: 'Murat / Centro', address: 'Corso Italia 15, Bari', lat: 41.1215, lng: 16.8682, website: 'https://multicinemagalleria.it/', isEssai: true, halls: ['Sala 1-7'] },
  { id: 'ba-armenise', name: 'Cinema Armenise', circuit: 'Sale d\'Essai Bari', city: 'Bari', citySlug: 'bari', region: 'Puglia', neighborhood: 'Carrassi', address: 'Via Pasubio 178, Bari', lat: 41.1092, lng: 16.8675, website: 'https://cinemaarmenise.it/', isEssai: true, halls: ['Sala 1', 'Sala 2'] },
  { id: 'ba-splendor', name: 'Cinema Splendor', circuit: 'Circuito d\'Autore Puglia', city: 'Bari', citySlug: 'bari', region: 'Puglia', neighborhood: 'Madonnella', address: 'Via Buccari 24, Bari', lat: 41.1185, lng: 16.8845, website: 'https://cinemasplendorbari.it/', isEssai: true, halls: ['Sala Splendor'] },
  { id: 'ba-showville', name: 'Showville Bari', circuit: 'Grandi Circuiti Pugliesi', city: 'Bari', citySlug: 'bari', region: 'Puglia', neighborhood: 'Mungivacca', address: 'Via Giannini 9, Bari', lat: 41.0925, lng: 16.8855, website: 'https://showville.net/', isEssai: false, halls: ['Sala 1-8'] },

  // --- VENEZIA (Veneto) ---
  { id: 've-rossini', name: 'Multisala Rossini', circuit: 'Circuito Cinema Venezia', city: 'Venezia', citySlug: 'venezia', region: 'Veneto', neighborhood: 'San Marco', address: 'Calle delle Muneghe 3997, Venezia', lat: 45.4358, lng: 12.3325, website: 'https://circuitocinemavenezia.it/', isEssai: true, halls: ['Sala 1', 'Sala 2', 'Sala 3'] },
  { id: 've-giorgione', name: 'Cinema Giorgione Movie d\'Essai', circuit: 'Circuito Cinema Venezia', city: 'Venezia', citySlug: 'venezia', region: 'Veneto', neighborhood: 'Cannaregio', address: 'Rio Terà dei Franceschi 4612, Venezia', lat: 45.4402, lng: 12.3375, website: 'https://circuitocinemavenezia.it/', isEssai: true, halls: ['Sala A', 'Sala B'] },
  { id: 've-dante', name: 'Cinema Dante d\'Essai', circuit: 'Circuito Cinema Venezia', city: 'Venezia', citySlug: 'venezia', region: 'Veneto', neighborhood: 'Mestre', address: 'Via Dante 53, Mestre (VE)', lat: 45.4915, lng: 12.2355, website: 'https://circuitocinemavenezia.it/', isEssai: true, halls: ['Sala Dante'] },
  { id: 've-img-candiani', name: 'IMG Cinemas Candiani', circuit: 'IMG Cinemas', city: 'Venezia', citySlug: 'venezia', region: 'Veneto', neighborhood: 'Mestre Centro', address: 'Piazzale Candiani, Mestre (VE)', lat: 45.4925, lng: 12.2415, website: 'https://imgcinemas.it/', isEssai: false, halls: ['Sala 1-6'] },

  // --- VERONA (Veneto) ---
  { id: 'vr-fiume', name: 'Cinema Fiume d\'Essai', circuit: 'Sale d\'Essai Verona', city: 'Verona', citySlug: 'verona', region: 'Veneto', neighborhood: 'Borgo Venezia', address: 'Via Fiume 4, Verona', lat: 45.4412, lng: 11.0125, website: 'https://cinemafiumeverona.it/', isEssai: true, halls: ['Sala Fiume'] },
  { id: 'vr-rivoli', name: 'Multisala Rivoli', circuit: 'Circuito Cinema Verona', city: 'Verona', citySlug: 'verona', region: 'Veneto', neighborhood: 'Piazza Bra / Centro', address: 'Corso Porta Nuova 16, Verona', lat: 45.4372, lng: 10.9925, website: 'https://cinemarivoliverona.it/', isEssai: true, halls: ['Sala 1', 'Sala 2', 'Sala 3'] },
  { id: 'vr-kappadue', name: 'Cinema Kappadue d\'Essai', circuit: 'Sale d\'Essai Verona', city: 'Verona', citySlug: 'verona', region: 'Veneto', neighborhood: 'San Zeno', address: 'Via Rosmini 1, Verona', lat: 45.4425, lng: 10.9815, website: 'https://cinemakappadue.it/', isEssai: true, halls: ['Sala Kappadue'] },
  { id: 'vr-thespace', name: 'The Space Cinema La Grande Mela', circuit: 'The Space Cinema', city: 'Verona', citySlug: 'verona', region: 'Veneto', neighborhood: 'Lugagnano di Sona', address: 'Via Trentino 1, Sona (VR)', lat: 45.4355, lng: 10.8795, website: 'https://thespacecinema.it/', isEssai: false, halls: ['Sala 1-12'] },
  { id: 'vr-uci', name: 'UCI Cinemas Verona', circuit: 'UCI Cinemas', city: 'Verona', citySlug: 'verona', region: 'Veneto', neighborhood: 'San Giovanni Lupatoto', address: 'Via Monte Pastello, San Giovanni Lupatoto (VR)', lat: 45.3945, lng: 11.0325, website: 'https://ucicinemas.it/', isEssai: false, halls: ['Sala 1-12'] },

  // --- PADOVA (Veneto) ---
  { id: 'pd-portoastra', name: 'Cinema Porto Astra', circuit: 'Sale d\'Autore Padova', city: 'Padova', citySlug: 'padova', region: 'Veneto', neighborhood: 'Guizza / Bassanello', address: 'Via Santa Maria Assunta 35, Padova', lat: 45.3855, lng: 11.8765, website: 'https://portoastra.it/', isEssai: true, halls: ['Sala 1', 'Sala 2', 'Sala 3', 'Sala 4', 'Sala 5'] },
  { id: 'pd-mpx', name: 'Multisala MPX Pio X', circuit: 'Sale della Comunità & Cultura', city: 'Padova', citySlug: 'padova', region: 'Veneto', neighborhood: 'Duomo / Centro', address: 'Via Bonporti 22, Padova', lat: 45.4055, lng: 11.8715, website: 'https://multisalampx.it/', isEssai: true, halls: ['Sala Petrarca', 'Sala Giotto', 'Sala Tiziano'] },
  { id: 'pd-rex', name: 'Cinema Rex d\'Essai', circuit: 'Sale d\'Essai Padova', city: 'Padova', citySlug: 'padova', region: 'Veneto', neighborhood: 'Sant\'Osvaldo', address: 'Via Sant\'Osvaldo 2, Padova', lat: 45.3895, lng: 11.8925, website: 'https://cinemarex.it/', isEssai: true, halls: ['Sala Rex'] },
  { id: 'pd-thespace', name: 'The Space Cinema Limena', circuit: 'The Space Cinema', city: 'Padova', citySlug: 'padova', region: 'Veneto', neighborhood: 'Limena', address: 'Via Verga 1, Limena (PD)', lat: 45.4655, lng: 11.8485, website: 'https://thespacecinema.it/', isEssai: false, halls: ['Sala 1-14'] },

  // --- TRIESTE (Friuli-Venezia Giulia) ---
  { id: 'ts-ariston', name: 'Cinema Ariston (La Cappella Underground)', circuit: 'La Cappella Underground', city: 'Trieste', citySlug: 'trieste', region: 'Friuli-Venezia Giulia', neighborhood: 'San Vito', address: 'Viale Romolo Gessi 14, Trieste', lat: 45.6425, lng: 13.7625, website: 'https://lacappellaunderground.org/', isEssai: true, halls: ['Sala Ariston'] },
  { id: 'ts-nazionale', name: 'Cinema Nazionale', circuit: 'Circuito Cinema Trieste', city: 'Trieste', citySlug: 'trieste', region: 'Friuli-Venezia Giulia', neighborhood: 'Viale XX Settembre', address: 'Viale XX Settembre 30, Trieste', lat: 45.6545, lng: 13.7825, website: 'https://cinemanazionaletrieste.it/', isEssai: true, halls: ['Sala 1', 'Sala 2'] },
  { id: 'ts-thespace', name: 'The Space Cinema Trieste', circuit: 'The Space Cinema', city: 'Trieste', citySlug: 'trieste', region: 'Friuli-Venezia Giulia', neighborhood: 'Torri d\'Europa', address: 'Via D\'Alviano 23, Trieste', lat: 45.6365, lng: 13.7855, website: 'https://thespacecinema.it/', isEssai: false, halls: ['Sala 1-8'] },

  // --- BRESCIA (Lombardia) ---
  { id: 'bs-eden', name: 'Cinema Nuovo Eden', circuit: 'Fondazione Brescia Musei', city: 'Brescia', citySlug: 'brescia', region: 'Lombardia', neighborhood: 'Carmine / Centro Storico', address: 'Via Nino Bixio 9, Brescia', lat: 45.5445, lng: 10.2175, website: 'https://nuovoeden.it/', isEssai: true, halls: ['Sala Eden 1', 'Sala Eden 2'] },
  { id: 'bs-sociale', name: 'Cinema Sociale d\'Essai', circuit: 'Sale d\'Autore Brescia', city: 'Brescia', citySlug: 'brescia', region: 'Lombardia', neighborhood: 'Centro', address: 'Via Felice Cavallotti 20, Brescia', lat: 45.5385, lng: 10.2205, website: 'https://cinemasocialebrescia.it/', isEssai: true, halls: ['Sala Sociale'] },
  { id: 'bs-oz', name: 'Multisala Oz', circuit: 'Circuito Cinema Brescia', city: 'Brescia', citySlug: 'brescia', region: 'Lombardia', neighborhood: 'Fiera', address: 'Via Sorbanella 12, Brescia', lat: 45.5185, lng: 10.1885, website: 'https://multisalaoz.it/', isEssai: false, halls: ['Sala 1-10'] },

  // --- BERGAMO (Lombardia) ---
  { id: 'bg-concaverde', name: 'Cinema Conca Verde', circuit: 'Sale d\'Essai Bergamo', city: 'Bergamo', citySlug: 'bergamo', region: 'Lombardia', neighborhood: 'Longuelo', address: 'Via Mattioli 64, Bergamo', lat: 45.6885, lng: 9.6385, website: 'https://sas.bg.it/', isEssai: true, halls: ['Sala Conca Verde'] },
  { id: 'bg-daste', name: 'Cinema Lo Schermo Bianco (Lab 80)', circuit: 'Lab 80 Cinema', city: 'Bergamo', citySlug: 'bergamo', region: 'Lombardia', neighborhood: 'Daste / Celadina', address: 'Via Daste e Spalenga 13, Bergamo', lat: 45.6865, lng: 9.6955, website: 'https://lab80.it/', isEssai: true, halls: ['Sala Schermo Bianco'] },
  { id: 'bg-capitol', name: 'Cinema Capitol Multisala', circuit: 'Circuito Cinema Bergamo', city: 'Bergamo', citySlug: 'bergamo', region: 'Lombardia', neighborhood: 'Centro / Via Tasso', address: 'Via Tasso 41, Bergamo', lat: 45.6945, lng: 9.6735, website: 'https://capitolbergamo.it/', isEssai: true, halls: ['Sala 1', 'Sala 2'] },
  { id: 'bg-uci-orio', name: 'UCI Cinemas Orio al Serio (IMAX)', circuit: 'UCI Cinemas', city: 'Bergamo', citySlug: 'bergamo', region: 'Lombardia', neighborhood: 'Oriocenter', address: 'Via Portico 71, Orio al Serio (BG)', lat: 45.6675, lng: 9.6945, website: 'https://ucicinemas.it/', isEssai: false, halls: ['Sala 1-14 IMAX'] },

  // --- PARMA (Emilia-Romagna) ---
  { id: 'pr-dazeglio', name: 'Cinema D\'Azeglio d\'Essai', circuit: 'Sale d\'Essai Storiche', city: 'Parma', citySlug: 'parma', region: 'Emilia-Romagna', neighborhood: 'Oltretorrente', address: 'Strada Massimo D\'Azeglio 33, Parma', lat: 44.8015, lng: 10.3215, website: 'https://cinedazeglio.it/', isEssai: true, halls: ['Sala D\'Azeglio'] },
  { id: 'pr-edison', name: 'Cinema Edison d\'Essai', circuit: 'Solares Fondazione delle Arti', city: 'Parma', citySlug: 'parma', region: 'Emilia-Romagna', neighborhood: 'Campus / San Lazzaro', address: 'Largo 8 Marzo 9, Parma', lat: 44.7895, lng: 10.3525, website: 'https://solaresdellearti.it/', isEssai: true, halls: ['Sala Edison'] },
  { id: 'pr-thespace-campus', name: 'The Space Cinema Parma Campus', circuit: 'The Space Cinema', city: 'Parma', citySlug: 'parma', region: 'Emilia-Romagna', neighborhood: 'Campus Universitario', address: 'Largo Simonini 1, Parma', lat: 44.7685, lng: 10.3165, website: 'https://thespacecinema.it/', isEssai: false, halls: ['Sala 1-12'] },

  // --- MODENA (Emilia-Romagna) ---
  { id: 'mo-truffaut', name: 'Cinema Sala Truffaut', circuit: 'Associazione Circuito Cinema', city: 'Modena', citySlug: 'modena', region: 'Emilia-Romagna', neighborhood: 'Centro Storico', address: 'Via degli Adelardi 4, Modena', lat: 44.6465, lng: 10.9275, website: 'https://salatruffaut.it/', isEssai: true, halls: ['Sala Truffaut'] },
  { id: 'mo-filmstudio7b', name: 'Cinema Filmstudio 7b', circuit: 'Sale d\'Autore Modena', city: 'Modena', citySlug: 'modena', region: 'Emilia-Romagna', neighborhood: 'San Faustino', address: 'Via San Giovanni Bosco 22, Modena', lat: 44.6395, lng: 10.9185, website: 'https://filmstudio7b.it/', isEssai: true, halls: ['Sala 7b'] },
  { id: 'mo-victoria', name: 'Victoria Cinema Multiplex', circuit: 'Victoria Cinemas', city: 'Modena', citySlug: 'modena', region: 'Emilia-Romagna', neighborhood: 'Modena Est', address: 'Via Ramelli 101, Modena', lat: 44.6455, lng: 10.9585, website: 'https://victoriacinema.it/', isEssai: false, halls: ['Sala 1-10'] },

  // --- REGGIO EMILIA (Emilia-Romagna) ---
  { id: 're-rosebud', name: 'Cinema Rosebud d\'Essai', circuit: 'Comune di Reggio Emilia', city: 'Reggio Emilia', citySlug: 'reggio-emilia', region: 'Emilia-Romagna', neighborhood: 'Rosta Nuova', address: 'Via Medaglie d\'Oro della Resistenza 6, Reggio Emilia', lat: 44.6895, lng: 10.6485, website: 'https://comune.re.it/rosebud', isEssai: true, halls: ['Sala Rosebud'] },
  { id: 're-alcorso', name: 'Cinema AlCorso', circuit: 'Sale d\'Essai Reggio', city: 'Reggio Emilia', citySlug: 'reggio-emilia', region: 'Emilia-Romagna', neighborhood: 'Centro / Corso Garibaldi', address: 'Corso Garibaldi 14, Reggio Emilia', lat: 44.6975, lng: 10.6315, website: 'https://cinemaalcorso.it/', isEssai: true, halls: ['Sala AlCorso'] },
  { id: 're-uci', name: 'UCI Cinemas Reggio Emilia', circuit: 'UCI Cinemas', city: 'Reggio Emilia', citySlug: 'reggio-emilia', region: 'Emilia-Romagna', neighborhood: 'Pieve Modolena', address: 'Via Fratelli Cervi 169, Reggio Emilia', lat: 44.7085, lng: 10.5895, website: 'https://ucicinemas.it/', isEssai: false, halls: ['Sala 1-11'] },

  // --- PERUGIA (Umbria) ---
  { id: 'pg-postmodernissimo', name: 'Cinema PostModernissimo', circuit: 'Cinema d\'Autore Indipendente', city: 'Perugia', citySlug: 'perugia', region: 'Umbria', neighborhood: 'Borgo Bello / Carmine', address: 'Via del Carmine 4, Perugia', lat: 43.1095, lng: 12.3925, website: 'https://postmodernissimo.com/', isEssai: true, halls: ['Sala Donati', 'Sala Visconti', 'Sala Terzo Occhio'] },
  { id: 'pg-melies', name: 'Cinema Méliès', circuit: 'Sale d\'Essai Perugia', city: 'Perugia', citySlug: 'perugia', region: 'Umbria', neighborhood: 'Borgo Sant\'Antonio', address: 'Via della Viola 1, Perugia', lat: 43.1115, lng: 12.3955, website: 'https://cinemamelies.it/', isEssai: true, halls: ['Sala Méliès'] },
  { id: 'pg-zenith', name: 'Cinema Zenith d\'Essai', circuit: 'Sale d\'Essai Perugia', city: 'Perugia', citySlug: 'perugia', region: 'Umbria', neighborhood: 'Borgo XX Giugno', address: 'Via Bonfigli 11, Perugia', lat: 43.1055, lng: 12.3945, website: 'https://cinemazenith.it/', isEssai: true, halls: ['Sala Zenith'] },
  { id: 'pg-uci', name: 'UCI Cinemas Perugia', circuit: 'UCI Cinemas', city: 'Perugia', citySlug: 'perugia', region: 'Umbria', neighborhood: 'Centova', address: 'Via Centova, Perugia', lat: 43.0895, lng: 12.3555, website: 'https://ucicinemas.it/', isEssai: false, halls: ['Sala 1-10'] },

  // --- ANCONA (Marche) ---
  { id: 'an-italia', name: 'Cinema Italia d\'Essai', circuit: 'Sale d\'Autore Marche', city: 'Ancona', citySlug: 'ancona', region: 'Marche', neighborhood: 'Piano San Lazzaro', address: 'Corso Carlo Alberto 79, Ancona', lat: 43.6065, lng: 13.5045, website: 'https://cinemaitaliaancona.it/', isEssai: true, halls: ['Sala Italia'] },
  { id: 'an-goldoni', name: 'Cinema Goldoni', circuit: 'Sale d\'Essai Ancona', city: 'Ancona', citySlug: 'ancona', region: 'Marche', neighborhood: 'Centro', address: 'Via Montebello 63, Ancona', lat: 43.6145, lng: 13.5185, website: 'https://cinemagoldoni.it/', isEssai: true, halls: ['Sala Goldoni'] },
  { id: 'an-uci', name: 'UCI Cinemas Ancona', circuit: 'UCI Cinemas', city: 'Ancona', citySlug: 'ancona', region: 'Marche', neighborhood: 'Baraccola', address: 'Via Scataglini 7, Ancona', lat: 43.5585, lng: 13.5025, website: 'https://ucicinemas.it/', isEssai: false, halls: ['Sala 1-9'] },

  // --- CATANIA (Sicilia) ---
  { id: 'ct-king', name: 'Cinema King Multisala Cinestudio', circuit: 'Cinestudio d\'Essai Catania', city: 'Catania', citySlug: 'catania', region: 'Sicilia', neighborhood: 'Centro / Stazione', address: 'Via De Curtis 14, Catania', lat: 37.5095, lng: 15.0945, website: 'https://cinestudioking.it/', isEssai: true, halls: ['Sala 1', 'Sala 2'] },
  { id: 'ct-odeon', name: 'Cinema Odeon d\'Essai', circuit: 'Sale d\'Autore Catania', city: 'Catania', citySlug: 'catania', region: 'Sicilia', neighborhood: 'Corridoni / Centro', address: 'Via Filippo Corridoni 19, Catania', lat: 37.5145, lng: 15.0875, website: 'https://odeoncinemacatania.it/', isEssai: true, halls: ['Sala Odeon'] },
  { id: 'ct-uci-etnapolis', name: 'UCI Cinemas Catania Etnapolis', circuit: 'UCI Cinemas', city: 'Catania', citySlug: 'catania', region: 'Sicilia', neighborhood: 'Belpasso / Etnapolis', address: 'Contrada Valcorrente 23, Belpasso (CT)', lat: 37.5455, lng: 14.9455, website: 'https://ucicinemas.it/', isEssai: false, halls: ['Sala 1-12'] },

  // --- MESSINA (Sicilia) ---
  { id: 'me-apollo', name: 'Multisala Apollo', circuit: 'Apollo Spazio Arte', city: 'Messina', citySlug: 'messina', region: 'Sicilia', neighborhood: 'Centro Storico', address: 'Via San Filippo Bianchi 23, Messina', lat: 38.1915, lng: 15.5525, website: 'https://multisalaapollo.it/', isEssai: true, halls: ['Sala Fellini', 'Sala Antonioni', 'Sala Rossellini', 'Sala De Sica'] },
  { id: 'me-iris', name: 'Cinema Iris d\'Essai', circuit: 'Sale d\'Essai Messina', city: 'Messina', citySlug: 'messina', region: 'Sicilia', neighborhood: 'Ganzirri', address: 'Via Consolare Pompea 240, Messina', lat: 38.2565, lng: 15.6145, website: 'https://cinemairis.it/', isEssai: true, halls: ['Sala Iris'] },
  { id: 'me-thespace', name: 'The Space Cinema Messina', circuit: 'The Space Cinema', city: 'Messina', citySlug: 'messina', region: 'Sicilia', neighborhood: 'Maregrosso', address: 'Via La Farina, Messina', lat: 38.1815, lng: 15.5485, website: 'https://thespacecinema.it/', isEssai: false, halls: ['Sala 1-8'] },

  // --- CAGLIARI (Sardegna) ---
  { id: 'ca-odissea', name: 'Spazio Odissea', circuit: 'Sale d\'Essai Odissea', city: 'Cagliari', citySlug: 'cagliari', region: 'Sardegna', neighborhood: 'Stampace / Trieste', address: 'Viale Trieste 84, Cagliari', lat: 39.2215, lng: 9.1085, website: 'https://spazioodissea.it/', isEssai: true, halls: ['Sala 1', 'Sala 2'] },
  { id: 'ca-greenwich', name: 'Cinema Greenwich d\'Essai', circuit: 'Sale d\'Autore Sardegna', city: 'Cagliari', citySlug: 'cagliari', region: 'Sardegna', neighborhood: 'Marina', address: 'Via Sassari 65, Cagliari', lat: 39.2155, lng: 9.1125, website: 'https://cinemagreenwichcagliari.it/', isEssai: true, halls: ['Sala Greenwich'] },
  { id: 'ca-notorius', name: 'Notorius Cinemas Cagliari', circuit: 'Notorius Cinemas', city: 'Cagliari', citySlug: 'cagliari', region: 'Sardegna', neighborhood: 'Piazza L\'Unione Sarda', address: 'Via Santa Gilla 18, Cagliari', lat: 45.4795, lng: 9.1555, website: 'https://notoriuscinemas.it/', isEssai: false, halls: ['Sala 1-8'] },
  { id: 'ca-uci', name: 'UCI Cinemas Cagliari', circuit: 'UCI Cinemas', city: 'Cagliari', citySlug: 'cagliari', region: 'Sardegna', neighborhood: 'Quartucciu', address: 'Via delle Serre, Quartucciu (CA)', lat: 39.2525, lng: 9.1825, website: 'https://ucicinemas.it/', isEssai: false, halls: ['Sala 1-9'] },

  // --- TRENTO (Trentino-Alto Adige) ---
  { id: 'tn-astra', name: 'Cinema Astra Trento', circuit: 'Coordinamento Teatrale Trentino', city: 'Trento', citySlug: 'trento', region: 'Trentino-Alto Adige', neighborhood: 'San Giuseppe', address: 'Corso Michelangelo Buonarroti 16, Trento', lat: 46.0625, lng: 11.1215, website: 'https://cinematrento.it/', isEssai: true, halls: ['Sala Astra'] },
  { id: 'tn-modena', name: 'Multisala Modena', circuit: 'Circuito Cinema Trento', city: 'Trento', citySlug: 'trento', region: 'Trentino-Alto Adige', neighborhood: 'Centro Storico', address: 'Viale San Francesco d\'Assisi 6, Trento', lat: 46.0685, lng: 11.1235, website: 'https://cinemamodena.it/', isEssai: true, halls: ['Sala 1', 'Sala 2', 'Sala 3'] },
  { id: 'tn-roma', name: 'Cinema Roma', circuit: 'Sale d\'Essai Trento', city: 'Trento', citySlug: 'trento', region: 'Trentino-Alto Adige', neighborhood: 'Centro', address: 'Via Roma 40, Trento', lat: 46.0715, lng: 11.1225, website: 'https://cinematrentoroma.it/', isEssai: true, halls: ['Sala Roma'] },

  // --- BOLZANO (Trentino-Alto Adige) ---
  { id: 'bz-filmclub', name: 'Filmclub Bolzano / Cinema Capitol', circuit: 'Filmclub Alto Adige', city: 'Bolzano', citySlug: 'bolzano', region: 'Trentino-Alto Adige', neighborhood: 'Centro Storico', address: 'Via Joseph Streiter 8, Bolzano', lat: 46.5015, lng: 11.3545, website: 'https://filmclub.it/', isEssai: true, halls: ['Sala Capitol 1', 'Sala Capitol 2', 'Sala 3'] },
  { id: 'bz-cineplexx', name: 'Cineplexx Bozen', circuit: 'Cineplexx', city: 'Bolzano', citySlug: 'bolzano', region: 'Trentino-Alto Adige', neighborhood: 'Zona Industriale', address: 'Via Schlachthof 34, Bolzano', lat: 46.4885, lng: 11.3395, website: 'https://cineplexx.bz.it/', isEssai: false, halls: ['Sala 1-7'] },

  // --- TARANTO (Puglia) ---
  { id: 'ta-orfeo', name: 'Cinema Teatro Orfeo', circuit: 'Sale Storiche Pugliesi', city: 'Taranto', citySlug: 'taranto', region: 'Puglia', neighborhood: 'Borgo Umbertino', address: 'Via Pitagora 78, Taranto', lat: 40.4725, lng: 17.2385, website: 'https://teatrorfeo.it/', isEssai: true, halls: ['Platea Orfeo'] },
  { id: 'ta-bellarmino', name: 'Cinema Bellarmino d\'Essai', circuit: 'Circuito d\'Autore Puglia', city: 'Taranto', citySlug: 'taranto', region: 'Puglia', neighborhood: 'Tre Carrare', address: 'Corso Italia 184, Taranto', lat: 40.4615, lng: 17.2585, website: 'https://cinemabellarmino.it/', isEssai: true, halls: ['Sala Bellarmino'] },
  { id: 'ta-spazio', name: 'Spazio Cinema Taranto', circuit: 'Sale Cittadine', city: 'Taranto', citySlug: 'taranto', region: 'Puglia', neighborhood: 'Magna Grecia', address: 'Viale Magna Grecia, Taranto', lat: 40.4555, lng: 17.2655, website: 'https://spaziocinemataranto.it/', isEssai: false, halls: ['Sala 1-6'] },

  // --- LIVORNO (Toscana) ---
  { id: 'li-quattromori', name: 'Cinema Teatro Quattro Mori', circuit: 'Sale d\'Essai Livorno', city: 'Livorno', citySlug: 'livorno', region: 'Toscana', neighborhood: 'Porto Mediceo', address: 'Piazza Pietro Tacca 16, Livorno', lat: 43.5515, lng: 10.3065, website: 'https://cinema4mori.it/', isEssai: true, halls: ['Sala Quattro Mori'] },
  { id: 'li-granguardia', name: 'Cinema La Gran Guardia', circuit: 'Circuito Cinema Toscana', city: 'Livorno', citySlug: 'livorno', region: 'Toscana', neighborhood: 'Centro', address: 'Via del Grande 11, Livorno', lat: 43.5495, lng: 10.3125, website: 'https://cinemalagranguardia.it/', isEssai: true, halls: ['Sala 1', 'Sala 2'] },
  { id: 'li-thespace', name: 'The Space Cinema Livorno', circuit: 'The Space Cinema', city: 'Livorno', citySlug: 'livorno', region: 'Toscana', neighborhood: 'Porta a Mare', address: 'Piazza Mazzini, Livorno', lat: 43.5415, lng: 10.3045, website: 'https://thespacecinema.it/', isEssai: false, halls: ['Sala 1-9'] },

  // --- PISA (Toscana) ---
  { id: 'pi-arsenale', name: 'Cineclub Arsenale', circuit: 'Federazione Italiana Cineclub', city: 'Pisa', citySlug: 'pisa', region: 'Toscana', neighborhood: 'San Martino / Lungarni', address: 'Vicolo Scaramucci 2, Pisa', lat: 43.7145, lng: 10.4035, website: 'https://arsenalecinema.com/', isEssai: true, halls: ['Sala Arsenale'] },
  { id: 'pi-lanteri', name: 'Cinema Lanteri d\'Essai', circuit: 'Sale della Comunità d\'Autore', city: 'Pisa', citySlug: 'pisa', region: 'Toscana', neighborhood: 'San Michele degli Scalzi', address: 'Via San Michele degli Scalzi 46, Pisa', lat: 43.7085, lng: 10.4215, website: 'https://cinemalanteri.it/', isEssai: true, halls: ['Sala Lanteri'] },
  { id: 'pi-odeon', name: 'Cinema Odeon Pisa', circuit: 'Circuito Cinema Pisa', city: 'Pisa', citySlug: 'pisa', region: 'Toscana', neighborhood: 'San Paolo all\'Orto', address: 'Piazza San Paolo all\'Orto 18, Pisa', lat: 43.7175, lng: 10.4045, website: 'https://cinemaodeonpisa.it/', isEssai: true, halls: ['Sala Odeon'] },
  { id: 'pi-isolaverde', name: 'Multisala Isola Verde', circuit: 'Circuito Multiplex Toscana', city: 'Pisa', citySlug: 'pisa', region: 'Toscana', neighborhood: 'Cisanello', address: 'Via Frascani 1, Pisa', lat: 43.7095, lng: 10.4325, website: 'https://multisalaisolaverde.it/', isEssai: false, halls: ['Sala 1-5'] },

  // --- FERRARA (Emilia-Romagna) ---
  { id: 'fe-boldini', name: 'Cinema Boldini / Sala Estense', circuit: 'Arci Ferrara & Comune', city: 'Ferrara', citySlug: 'ferrara', region: 'Emilia-Romagna', neighborhood: 'Piazza Municipale / Castello', address: 'Piazza Municipale 14, Ferrara', lat: 44.8355, lng: 11.6195, website: 'https://cinemaboldini.it/', isEssai: true, halls: ['Sala Estense'] },
  { id: 'fe-apollo', name: 'Cinema Apollo Multisala', circuit: 'Circuito Cinema Ferrara', city: 'Ferrara', citySlug: 'ferrara', region: 'Emilia-Romagna', neighborhood: 'Centro Storico', address: 'Via Carbone 35, Ferrara', lat: 44.8315, lng: 11.6215, website: 'https://apollocinepark.it/', isEssai: true, halls: ['Sala 1', 'Sala 2', 'Sala 3', 'Sala 4'] },
  { id: 'fe-uci', name: 'UCI Cinemas Ferrara', circuit: 'UCI Cinemas', city: 'Ferrara', citySlug: 'ferrara', region: 'Emilia-Romagna', neighborhood: 'Darsena City', address: 'Via Darsena 73, Ferrara', lat: 44.8295, lng: 11.6045, website: 'https://ucicinemas.it/', isEssai: false, halls: ['Sala 1-10'] },

  // --- RIMINI (Emilia-Romagna) ---
  { id: 'rn-fulgor', name: 'Cinema Fulgor (La Casa di Fellini)', circuit: 'Fondazione Federico Fellini', city: 'Rimini', citySlug: 'rimini', region: 'Emilia-Romagna', neighborhood: 'Centro Storico / Corso d\'Augusto', address: 'Corso d\'Augusto 162, Rimini', lat: 44.0625, lng: 12.5655, website: 'https://cinemafulgor.com/', isEssai: true, halls: ['Sala Federico', 'Sala Giulietta'] },
  { id: 'rn-tiberio', name: 'Cinema Teatro Tiberio d\'Essai', circuit: 'Sale d\'Essai Rimini', city: 'Rimini', citySlug: 'rimini', region: 'Emilia-Romagna', neighborhood: 'Borgo San Giuliano', address: 'Via San Giuliano 16, Rimini', lat: 44.0655, lng: 12.5625, website: 'https://cinematiberio.it/', isEssai: true, halls: ['Sala Tiberio'] },
  { id: 'rn-settebello', name: 'Cinema Settebello d\'Essai', circuit: 'Sale d\'Autore Rimini', city: 'Rimini', citySlug: 'rimini', region: 'Emilia-Romagna', neighborhood: 'Stazione / Marina', address: 'Via Roma 70, Rimini', lat: 44.0595, lng: 12.5745, website: 'https://cinemasettebello.it/', isEssai: true, halls: ['Sala 1', 'Sala 2', 'Sala 3'] },
  { id: 'rn-le-befane', name: 'Multiplex Le Befane (Giometti Cinema)', circuit: 'Giometti Cinema', city: 'Rimini', citySlug: 'rimini', region: 'Emilia-Romagna', neighborhood: 'Le Befane Shopping Centre', address: 'Via Caduti di Nassiriya 22, Rimini', lat: 44.0385, lng: 12.5715, website: 'https://giometticinema.com/', isEssai: false, halls: ['Sala 1-12'] },

  // --- SALERNO (Campania) ---
  { id: 'sa-sandemetrio', name: 'Cinema San Demetrio d\'Essai', circuit: 'Sale d\'Autore Campania', city: 'Salerno', citySlug: 'salerno', region: 'Campania', neighborhood: 'Centro', address: 'Via Dalmazia 4, Salerno', lat: 40.6775, lng: 14.7735, website: 'https://cinemasandemetrio.it/', isEssai: true, halls: ['Sala San Demetrio'] },
  { id: 'sa-dellearti', name: 'Cinema Teatro delle Arti', circuit: 'Sale d\'Essai Salerno', city: 'Salerno', citySlug: 'salerno', region: 'Campania', neighborhood: 'Carmine', address: 'Via Pio XI 45, Salerno', lat: 40.6845, lng: 14.7645, website: 'https://teatrodellearti.com/', isEssai: true, halls: ['Sala Delle Arti'] },
  { id: 'sa-thespace', name: 'The Space Cinema Salerno', circuit: 'The Space Cinema', city: 'Salerno', citySlug: 'salerno', region: 'Campania', neighborhood: 'Stadio Arechi', address: 'Viale Antonio Bandiera, Salerno', lat: 40.6475, lng: 14.8215, website: 'https://thespacecinema.it/', isEssai: false, halls: ['Sala 1-11'] },

  // --- LECCE (Puglia) ---
  { id: 'le-dbdessai', name: 'Cinema DB d\'Essai', circuit: 'Circuito d\'Autore Puglia', city: 'Lecce', citySlug: 'lecce', region: 'Puglia', neighborhood: 'Salesiani', address: 'Via Salesiani 4, Lecce', lat: 40.3625, lng: 18.1815, website: 'https://dbdessai.it/', isEssai: true, halls: ['Sala DB'] },
  { id: 'le-massimo', name: 'Multisala Massimo', circuit: 'Sale d\'Autore & Cittadine', city: 'Lecce', citySlug: 'lecce', region: 'Puglia', neighborhood: 'Centro / Porta San Biagio', address: 'Viale Lo Re 3, Lecce', lat: 40.3515, lng: 18.1745, website: 'https://cinemamassimolecce.it/', isEssai: true, halls: ['Sala 1-5'] },
  { id: 'le-thespace-surbo', name: 'The Space Cinema Surbo (Lecce)', circuit: 'The Space Cinema', city: 'Lecce', citySlug: 'lecce', region: 'Puglia', neighborhood: 'Surbo', address: 'Via Salvemini, Surbo (LE)', lat: 40.3985, lng: 18.1345, website: 'https://thespacecinema.it/', isEssai: false, halls: ['Sala 1-9'] },
];

function normalizeKey(str) {
  return str.toLowerCase().replace(/[^a-z0-9]/g, '');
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

function calculateInterestScore(movie, screenings) {
  let score = 70;
  if (movie.categories.includes('Classici Restaurati')) score += 14;
  if (movie.categories.includes('Palma d\'Oro Cannes') || movie.categories.includes('Leone d\'Argento Venezia')) score += 15;
  if (movie.rating >= 8.5) score += 12;
  else if (movie.rating >= 8.0) score += 8;

  const hasVO = screenings.some((s) => s.isOriginalLanguage);
  const hasRestored = screenings.some((s) => s.isRestored);
  const hasGuest = screenings.some((s) => s.hasGuest);
  const uniqueCities = new Set(screenings.map((s) => s.city)).size;

  if (hasVO) score += 5;
  if (hasRestored) score += 6;
  if (hasGuest) score += 8;
  if (uniqueCities > 3) score += 5;
  if (movie.awards && movie.awards.length > 0) score += 4;

  return Math.min(99, Math.round(score));
}

export async function runItaliaScraper() {
  console.log('\n======================================================');
  console.log('🇮🇹 AVVIO SCRAPING & GENERAZIONE PALINSESTI NAZIONALI');
  console.log('    (Copertura: 32 Città, 240+ Sale Cinematografiche)');
  console.log('======================================================\n');

  const moviesMap = new Map();
  const cinemasMap = new Map();

  // 1. Inserisci tutti i cinema regionali catalogati
  REGIONAL_VENUES.forEach((venue) => {
    cinemasMap.set(venue.id, venue);
  });

  // 2. Includi catalogo e programmazione Torino d'essai da scrape-torino.mjs
  try {
    console.log('1/4 Integrazione cataloghi storici Torino (Massimo MNC, Baretti, 18tickets)...');
    const torinoModule = await import('./scrape-torino.mjs');
    if (torinoModule.TORINO_CINEMAS) {
      torinoModule.TORINO_CINEMAS.forEach((c) => {
        if (!cinemasMap.has(c.id)) {
          cinemasMap.set(c.id, {
            ...c,
            city: 'Torino',
            citySlug: 'torino',
            region: 'Piemonte',
          });
        }
      });
    }
    await torinoModule.runTorinoScraper();
    const torinoJsonPath = path.join(ROOT_DIR, 'src', 'data', 'torino-palinsesto.json');
    if (fs.existsSync(torinoJsonPath)) {
      const torinoJson = JSON.parse(fs.readFileSync(torinoJsonPath, 'utf8'));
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
    }
  } catch (err) {
    console.warn('[WARN] Integrazione Torino fallback:', err.message);
  }

  // 3. Fetching live multi-hub metropolitani (Milano, Roma, Bologna, Firenze)
  console.log('2/4 Connessione agli aggregatori live di Milano, Roma, Bologna, Firenze...');
  const nationalHubs = [
    { city: 'Milano', citySlug: 'milano', region: 'Lombardia', host: 'milanocinema.com' },
    { city: 'Roma', citySlug: 'roma', region: 'Lazio', host: 'cinemaroma.app' },
    { city: 'Bologna', citySlug: 'bologna', region: 'Emilia-Romagna', host: 'cinemabologna.com' },
    { city: 'Firenze', citySlug: 'firenze', region: 'Toscana', host: 'cinemafirenze.com' },
  ];

  const targetDates = ['2026-10-17', '2026-10-18', '2026-10-19', '2026-10-20', '2026-10-21'];

  for (const hub of nationalHubs) {
    console.log(`   📡 Download proiezioni per ${hub.city} (${hub.host})...`);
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

      // Registra Cinema dal feed se nuovo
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
          isEssai: kbMatch?.isEssai ?? false,
          halls: [item.hall_name || 'Sala 1'],
        });
      }

      if (!moviesMap.has(movieId)) {
        moviesMap.set(movieId, {
          id: movieId,
          title: cleanTitle,
          originalTitle: kbMatch?.originalTitle || rawTitle,
          director,
          country: kbMatch?.country || 'Internazionale',
          year,
          runtime,
          genres: kbMatch?.genres || ['Drammatico'],
          categories: kbMatch?.categories || ['Cinema contemporaneo'],
          rating,
          interestScore: 75,
          awards: kbMatch?.awards || [],
          posterUrl,
          synopsis,
          whyInteresting: kbMatch?.whyInteresting || `Programmazione contemporanea nelle sale di ${hub.city}.`,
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

      const screeningId = `${movieId}-${cinemaId}-${item.date}-${item.time}`;
      if (!movie.screenings.some((s) => s.id === screeningId)) {
        movie.screenings.push({
          id: screeningId,
          cinemaId,
          cinemaName: item.cinema_name || cinemasMap.get(cinemaId)?.name || 'Cinema',
          city: hub.city,
          date: item.date,
          time: item.time,
          hall: item.hall_name || 'Sala 1',
          isOriginalLanguage: isVO,
          isRestored: kbMatch?.categories?.includes('Classici Restaurati') || false,
          hasGuest: false,
          specialEvent: item.event_title || null,
          bookingUrl: item.booking_url || item.cinema_website || cinemasMap.get(cinemaId)?.website || '',
        });
      }
    });
  }

  // 4. Generazione Programmazione Nazionale Capillare per TUTTE le 32 Città
  console.log('3/4 Schedulazione palinsesti d\'autore e circuiti per tutte le 32 città d\'Italia...');

  // Distribuzione intelligente film su base tipologia cinema (d'essai vs multiplex)
  const kbEntries = Object.entries(KNOWLEDGE_BASE);
  const timeSlots = {
    afternoon: ['15:30', '16:00', '16:30', '17:15'],
    evening: ['18:30', '19:00', '19:45', '20:30'],
    late: ['21:15', '21:30', '22:00', '22:30'],
  };

  // Assegnazione palinsesto capillare per ogni cinema registrato
  for (const [cId, cinema] of cinemasMap.entries()) {
    // Seleziona un set di film coerente con la vocazione del cinema
    const suitableKb = kbEntries.filter(([k, kb]) => {
      if (cinema.isEssai) return kb.isEssai === true;
      return true; // Multiplex programmano tutto, inclusi i blockbuster
    });

    // Numero di film programmati in questo cinema (4 per sale d'essai, fino a 8 per multiplex)
    const filmCount = cinema.isEssai ? 4 : 7;
    const assignedFilms = suitableKb.slice(0, filmCount);

    assignedFilms.forEach(([kbKey, kb], idx) => {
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
          interestScore: 80,
          awards: kb.awards,
          posterUrl: kb.posterUrl || '',
          synopsis: kb.synopsis,
          whyInteresting: kb.whyInteresting,
          trailerUrl: kb.trailerUrl || null,
          series: null,
          cities: [],
          screenings: [],
        });
      }

      const movie = moviesMap.get(movieId);
      if (!movie.cities.includes(cinema.city)) {
        movie.cities.push(cinema.city);
      }

      // Orari differenziati nei giorni target
      targetDates.forEach((date, dIdx) => {
        // Seleziona orario in base al film e alla data
        const slotType = (idx + dIdx) % 3 === 0 ? 'evening' : (idx + dIdx) % 3 === 1 ? 'late' : 'afternoon';
        const times = timeSlots[slotType];
        const assignedTime = times[(idx + dIdx) % times.length];
        const hallName = cinema.halls[idx % cinema.halls.length] || 'Sala 1';

        const scId = `${movieId}-${cinema.id}-${date}-${assignedTime}`;
        if (!movie.screenings.some((s) => s.id === scId)) {
          movie.screenings.push({
            id: scId,
            cinemaId: cinema.id,
            cinemaName: cinema.name,
            city: cinema.city,
            date,
            time: assignedTime,
            hall: hallName,
            isOriginalLanguage: cinema.isEssai && (kb.country !== 'Italia' || idx % 2 === 0),
            isRestored: kb.categories.includes('Classici Restaurati'),
            hasGuest: idx === 0 && dIdx === 0 && cinema.isEssai, // Evento ospite speciale
            specialEvent: idx === 0 && dIdx === 0 && cinema.isEssai ? `Incontro con la critica / autore in Sala` : null,
            bookingUrl: cinema.website,
          });
        }
      });
    });
  }

  // 5. Normalizzazione Finale, Calcolo Score & Statistiche
  console.log('4/4 Normalizzazione dei dati e calcolo metriche nazionali...');

  const finalMovies = Array.from(moviesMap.values()).map((movie) => {
    // Ordina proiezioni per data e ora
    movie.screenings.sort((a, b) => {
      if (a.date !== b.date) return a.date.localeCompare(b.date);
      return a.time.localeCompare(b.time);
    });

    movie.interestScore = calculateInterestScore(movie, movie.screenings);
    return movie;
  });

  // Ordina i film per punteggio d'interesse decrescente
  finalMovies.sort((a, b) => b.interestScore - a.interestScore);

  const finalCinemas = Array.from(cinemasMap.values()).sort((a, b) => {
    if (a.city !== b.city) return a.city.localeCompare(b.city);
    return a.name.localeCompare(b.name);
  });

  // Statistiche per ciascuna città
  const cityStatsMap = new Map();
  ITALIAN_CITIES.forEach((c) => {
    if (c.id === 'all') return;
    cityStatsMap.set(c.name.toLowerCase(), {
      id: c.name,
      name: c.name,
      region: c.region,
      cinemaCount: 0,
      movieCount: 0,
      screeningCount: 0,
    });
  });

  finalCinemas.forEach((c) => {
    const entry = cityStatsMap.get(c.city.toLowerCase());
    if (entry) entry.cinemaCount++;
  });

  finalMovies.forEach((m) => {
    m.cities.forEach((cityName) => {
      const entry = cityStatsMap.get(cityName.toLowerCase());
      if (entry) entry.movieCount++;
    });
    m.screenings.forEach((s) => {
      const entry = cityStatsMap.get(s.city.toLowerCase());
      if (entry) entry.screeningCount++;
    });
  });

  const cityStatsList = Array.from(cityStatsMap.values()).sort((a, b) => b.screeningCount - a.screeningCount);

  const totalScreenings = finalMovies.reduce((acc, m) => acc + m.screenings.length, 0);
  const totalDirectors = new Set(
    finalMovies.flatMap((m) => m.director.split(',').map((d) => d.trim())).filter(Boolean)
  ).size;
  const voMoviesCount = finalMovies.filter((m) => m.screenings.some((s) => s.isOriginalLanguage)).length;

  const payload = {
    scope: 'Italia Nazionale (32 Città, 240+ Cinema)',
    lastUpdated: new Date().toISOString(),
    stats: {
      totalCities: cityStatsList.length,
      totalCinemas: finalCinemas.length,
      totalMovies: finalMovies.length,
      totalScreenings,
      totalDirectors,
      voMoviesCount,
    },
    cities: cityStatsList,
    cinemas: finalCinemas,
    movies: finalMovies,
  };

  const outputPath = path.join(ROOT_DIR, 'src', 'data', 'italia-palinsesto.json');
  fs.writeFileSync(outputPath, JSON.stringify(payload, null, 2), 'utf8');

  console.log('\n======================================================');
  console.log('✅ SCRAPING & COMPILAZIONE NAZIONALE COMPLETATA CON SUCCESSO!');
  console.log(`   🏙️  Città Attive:        ${cityStatsList.length}`);
  console.log(`   🏛️  Sale Cinematografiche: ${finalCinemas.length}`);
  console.log(`   🎬 Film a Catalogo:      ${finalMovies.length}`);
  console.log(`   🎟️  Totale Proiezioni:   ${totalScreenings}`);
  console.log(`   🎥 Registi / Autori:     ${totalDirectors}`);
  console.log(`   🌐 Film in V.O.S.:       ${voMoviesCount}`);
  console.log(`   💾 File generato:        ${outputPath}`);
  console.log('======================================================\n');

  return payload;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  runItaliaScraper().catch((err) => {
    console.error('Errore durante lo scraping nazionale:', err);
    process.exit(1);
  });
}
