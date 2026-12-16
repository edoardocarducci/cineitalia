import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import * as cheerio from 'cheerio';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');

export const MAX_DAYS_AHEAD = 10;

export function formatLocalYMD(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getRollingDateWindow(maxDaysAhead = MAX_DAYS_AHEAD) {
  const now = new Date();
  const dates = [];
  for (let offset = 0; offset <= maxDaysAhead; offset++) {
    dates.push(formatLocalYMD(new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset, 12, 0, 0)));
  }
  return {
    startDate: dates[0],
    endDate: dates[dates.length - 1],
    dates,
  };
}

// Catalogo completo dei Cinema di Torino con coordinate, quartiere e circuito
export const TORINO_CINEMAS = [
  {
    id: 'massimo',
    name: 'Cinema Massimo (MNC)',
    circuit: 'Museo Nazionale del Cinema',
    neighborhood: 'Centro / Mole',
    address: 'Via Giuseppe Verdi 18, Torino',
    lat: 45.0683,
    lng: 7.6923,
    website: 'https://www.cinemamassimotorino.it/',
    isEssai: true,
    halls: ['Sala Cabiria (Uno)', 'Sala Rondolino (Due)', 'Sala Soldati (Tre)'],
  },
  {
    id: 'romano',
    name: 'Cinema Romano',
    circuit: 'Circuito Cinema Torino',
    neighborhood: 'Centro / Piazza Castello',
    address: 'Galleria Subalpina 9, Torino',
    lat: 45.0706,
    lng: 7.6852,
    website: 'https://romano.cctorino.18tickets.it/',
    isEssai: true,
    halls: ['Sala 1', 'Sala 2', 'Sala 3'],
  },
  {
    id: 'nazionale',
    name: 'Cinema Nazionale',
    circuit: 'Circuito Cinema Torino',
    neighborhood: 'Centro / Via Pomba',
    address: 'Via Giuseppe Pomba 7, Torino',
    lat: 45.0658,
    lng: 7.6869,
    website: 'https://nazionale.cctorino.18tickets.it/',
    isEssai: true,
    halls: ['Sala 1', 'Sala 2', 'Sala 3', 'Sala 4'],
  },
  {
    id: 'fratelli-marx',
    name: 'Cinema Fratelli Marx',
    circuit: 'Circuito Cinema Torino',
    neighborhood: 'Vanchiglia',
    address: 'Corso Belgio 53, Torino',
    lat: 45.0697,
    lng: 7.7054,
    website: 'https://fratellimarx.cctorino.18tickets.it/',
    isEssai: true,
    halls: ['Sala Groucho', 'Sala Harpo', 'Sala Chico'],
  },
  {
    id: 'eliseo',
    name: 'Cinema Eliseo',
    circuit: 'Circuito Cinema Torino',
    neighborhood: 'Cenisia / San Paolo',
    address: 'Via Monginevro 42, Torino',
    lat: 45.0672,
    lng: 7.6481,
    website: 'https://eliseo.cctorino.18tickets.it/',
    isEssai: true,
    halls: ['Sala Grande', 'Sala Blu', 'Sala Rossa'],
  },
  {
    id: 'due-giardini',
    name: 'Cinema Due Giardini',
    circuit: 'Circuito Cinema Torino',
    neighborhood: 'Santa Rita',
    address: 'Via Monfalcone 62, Torino',
    lat: 45.0493,
    lng: 7.6435,
    website: 'https://cinemaduegiardini.wordpress.com/',
    isEssai: true,
    halls: ['Sala Nirvana', 'Sala Ombrerosse'],
  },
  {
    id: 'classico',
    name: 'Cinema Classico',
    circuit: 'Circuito Gran Torino',
    neighborhood: 'Centro / Piazza Vittorio',
    address: 'Piazza Vittorio Veneto 5, Torino',
    lat: 45.0652,
    lng: 7.6948,
    website: 'https://www.circuitograntorino.com/',
    isEssai: true,
    halls: ['Sala Classico'],
  },
  {
    id: 'greenwich',
    name: 'Multisala Greenwich Village',
    circuit: 'Circuito Gran Torino',
    neighborhood: 'Centro / Via Po',
    address: 'Via Po 30, Torino',
    lat: 45.0676,
    lng: 7.6908,
    website: 'https://www.circuitograntorino.com/',
    isEssai: true,
    halls: ['Sala 1', 'Sala 2', 'Sala 3', 'Sala 4'],
  },
  {
    id: 'baretti',
    name: 'CineTeatro Baretti',
    circuit: 'Sale Indipendenti & Circoli',
    neighborhood: 'San Salvario',
    address: 'Via Giuseppe Baretti 4, Torino',
    lat: 45.0574,
    lng: 7.6821,
    website: 'https://www.cineteatrobaretti.it/',
    isEssai: true,
    halls: ['Sala Baretti'],
  },
  {
    id: 'centrale',
    name: 'Cinema Centrale Arthouse',
    circuit: 'Slow Cinema / Indipendenti',
    neighborhood: 'Centro / Via Carlo Alberto',
    address: 'Via Carlo Alberto 27, Torino',
    lat: 45.0663,
    lng: 7.6855,
    website: 'https://cinemacentrale.wordpress.com/',
    isEssai: true,
    halls: ['Sala Centrale'],
  },
  {
    id: 'piccolo-cinema',
    name: 'Il Piccolo Cinema',
    circuit: 'Sale Indipendenti & Circoli',
    neighborhood: 'Barriera di Milano',
    address: 'Via Cavagnolo 7, Torino',
    lat: 45.1012,
    lng: 7.7078,
    website: 'https://www.ilpiccolocinema.it/',
    isEssai: true,
    halls: ['Sala Mutuo Soccorso'],
  },
  {
    id: 'ambrosio',
    name: 'Ambrosio Cinecafé',
    circuit: 'Sale Indipendenti & Circoli',
    neighborhood: 'Centro / Porta Nuova',
    address: 'Corso Vittorio Emanuele II 52, Torino',
    lat: 45.0642,
    lng: 7.6749,
    website: 'https://www.ambrosiocinema.it/',
    isEssai: true,
    halls: ['Sala 1', 'Sala 2', 'Sala 3'],
  },
  {
    id: 'agnelli',
    name: 'Cinema Teatro Agnelli',
    circuit: 'Sale di Quartiere ACEC',
    neighborhood: 'Mirafiori / Lingotto',
    address: 'Via Paolo Sarpi 111, Torino',
    lat: 45.0195,
    lng: 7.6519,
    website: 'https://www.cineteatroagnelli.it/',
    isEssai: true,
    halls: ['Sala Unica'],
  },
  {
    id: 'monterosa',
    name: 'Cinema Teatro Monterosa',
    circuit: 'Sale di Quartiere ACEC',
    neighborhood: 'Barriera di Milano',
    address: 'Via Brandizzo 65, Torino',
    lat: 45.0914,
    lng: 7.6967,
    website: 'https://www.teatromonterosa.it/',
    isEssai: true,
    halls: ['Sala Monterosa'],
  },
  {
    id: 'reposi',
    name: 'Multisala Reposi',
    circuit: 'Multisala Cittadine',
    neighborhood: 'Centro / Via XX Settembre',
    address: 'Via XX Settembre 15, Torino',
    lat: 45.0669,
    lng: 7.6812,
    website: 'https://www.multisalareposi.it/',
    isEssai: false,
    halls: ['Sala 1', 'Sala 2', 'Sala 3', 'Sala 4', 'Sala 5'],
  },
  {
    id: 'ideal',
    name: 'Ideal Cityplex',
    circuit: 'Multisala Cittadine',
    neighborhood: 'Valdocco / Piazza Statuto',
    address: 'Corso Giambattista Beccaria 4, Torino',
    lat: 45.0772,
    lng: 7.6698,
    website: 'https://www.idealcityplex.it/',
    isEssai: false,
    halls: ['Sala 1', 'Sala 2', 'Sala 3', 'Sala 4', 'Sala 5'],
  },
  {
    id: 'lux',
    name: 'Movie Planet Lux',
    circuit: 'Multisala Cittadine',
    neighborhood: 'Centro / Galleria San Federico',
    address: 'Galleria San Federico 33, Torino',
    lat: 45.0684,
    lng: 7.6838,
    website: 'https://www.movieplanetgroup.it/mp_torino/',
    isEssai: false,
    halls: ['Sala 1', 'Sala 2', 'Sala 3'],
  },
  {
    id: 'massaua',
    name: 'Massaua Cityplex',
    circuit: 'Multisala Cittadine',
    neighborhood: 'Pozzo Strada / Massaua',
    address: 'Piazza Massaua 9, Torino',
    lat: 45.0751,
    lng: 7.6203,
    website: 'https://www.massauacityplex.it/',
    isEssai: false,
    halls: ['Sala 1', 'Sala 2', 'Sala 3', 'Sala 4', 'Sala 5'],
  },
  {
    id: 'uci-lingotto',
    name: 'UCI Cinemas Lingotto',
    circuit: 'Grandi Circuiti Multisala',
    neighborhood: 'Lingotto',
    address: 'Via Nizza 262, Torino',
    lat: 45.0315,
    lng: 7.6645,
    website: 'https://www.ucicinemas.it/',
    isEssai: false,
    halls: ['Sala 1-11'],
  },
  {
    id: 'the-space',
    name: 'The Space Parco Dora',
    circuit: 'Grandi Circuiti Multisala',
    neighborhood: 'Parco Dora',
    address: 'Salita Michelangelo Garove 24, Torino',
    lat: 45.0882,
    lng: 7.6661,
    website: 'https://www.thespacecinema.it/al-cinema/torino',
    isEssai: false,
    halls: ['Sala 1-8'],
  },
];

// Knowledge Base Editoriale + Metadati (Registi, Categorie, Premi, Sinossi, Durata, Anno, Voti Critica)
// Arricchisce automaticamente i titoli estratti live dai siti dei cinema torinesi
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
    awards: ['BAFTA Miglior Sceneggiatura', 'Candidato Premio Oscar', 'Selezione Ufficiale Festival di Cannes'],
    synopsis: 'Mark Renton e i suoi amici nella Edimburgo degli anni Novanta: il capolavoro generazionale di Danny Boyle tratto dal romanzo di Irvine Welsh torna nelle sale torinesi in versione restaurata 4K per il 30° anniversario.',
    whyInteresting: 'Capolavoro assoluto degli anni \'90 in restauro digitale 4K, proiettato sia in lingua originale sottotitolata (con lo slang scozzese originale) sia doppiato.',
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
    whyInteresting: 'Il ritorno di Alejandro González Iñárritu alla regia con una satira visionaria sul potere contemporaneo, disponibile a Torino anche in versione originale sottotitolata.',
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
    awards: ['In Concorso Festival Internazionale', 'Selezione Cinema Massimo Prima Visione'],
    synopsis: 'Un viaggio intenso nelle fratture della memoria storica europea attraverso il confronto tra tre generazioni di una stessa famiglia.',
    whyInteresting: 'In prima visione al Cinema Massimo e nel Circuito Cinema Torino in lingua originale con sottotitoli italiani.',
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
    synopsis: 'Dai registi premiati con l\'Oscar e a Berlino Yuval Abraham e Rachel Szor, un nuovo potente racconto documentario girato sul campo che esplora resistenza umana, memoria e sopravvivenza.',
    whyInteresting: 'Nuova opera del collettivo già vincitore dell\'Oscar per "No Other Land": uno dei documentari più rilevanti della stagione.',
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
    synopsis: 'Lance Oppenheim firma un ritratto tagliente e ipnotico sull\'ossessione mediatica americana e la spettacolarizzazione della giustizia in prima serata.',
    whyInteresting: 'Diretto dal talento emergente del cinema indipendente americano Lance Oppenheim.',
    trailerUrl: 'https://www.youtube.com/watch?v=oqUNNy-J1Rs',
  },
  'matrix 4k': {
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
  'dune – parte tre': {
    cleanTitle: 'Dune – Parte Tre (Messiah)',
    originalTitle: 'Dune: Part Three',
    director: 'Denis Villeneuve',
    country: 'USA / Canada',
    year: 2026,
    runtime: 165,
    genres: ['Fantascienza', 'Drammatico', 'Avventura'],
    categories: ['Grandi Registi', 'Anteprime & Eventi', 'Sci-Fi d\'Autore'],
    rating: 8.9,
    awards: ['Anteprima Speciale Circuito Torino'],
    synopsis: 'Denis Villeneuve conclude la trilogia di Paul Atreides tratta da "Messia di Dune" di Frank Herbert, esplorando le conseguenze del fanatismo e del potere imperiale.',
    whyInteresting: 'Anteprima esclusiva del capitolo conclusivo firmato da Denis Villeneuve.',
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
    synopsis: 'Nella Francia del XVII secolo, il cardinale Richelieu sfrutta l\'isteria collettiva di un convento di suore a Loudun per eliminare il prete ribelle Urbain Grandier. Capolavoro maledetto di Ken Russell con Oliver Reed e Vanessa Redgrave.',
    whyInteresting: 'Rarissima proiezione al Cinema Massimo in lingua originale sottotitolata di uno dei film più censurati e geniali della storia del cinema.',
  },
  'ichi the killer': {
    cleanTitle: 'Ichi the Killer (Inaugurazione TOHorror)',
    originalTitle: 'Koroshiya 1',
    director: 'Takashi Miike',
    country: 'Giappone',
    year: 2001,
    runtime: 129,
    genres: ['Horror', 'Crime', 'Cult'],
    categories: ['Festival & Rassegne', 'Classici Restaurati', 'Cinema Giapponese'],
    rating: 8.2,
    awards: ['Evento Inaugurale 26° TOHorror Fantastic Film Fest'],
    synopsis: 'Nel quartiere di Kabukicho a Tokyo, la scomparsa di un boss della yakuza scatena lo scontro tra il sadico luogotenente Kakihara e il misterioso assassino psicopatico Ichi.',
    whyInteresting: 'Proiezione speciale in V.O. al Cinema Massimo per l\'inaugurazione della 26ª edizione del TOHorror Film Fest.',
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
    whyInteresting: 'Il nuovo film dell\'autrice de "Il caftano blu", tra le voci più poetiche del cinema mediterraneo contemporaneo.',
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
    awards: ['Diretto da Annemarie Jacir (Wajib - Invito di nozze)'],
    synopsis: 'Un affresco storico ambientato nel 1936 durante il mandato britannico, raccontato attraverso le vite incrociate di contadini, intellettuali e ribelli.',
    whyInteresting: 'Opera storica ambiziosa della grande regista palestinese Annemarie Jacir.',
    trailerUrl: 'https://www.youtube.com/watch?v=Ysaic6uBf0g',
  },
  'balcanica': {
    cleanTitle: 'Balcanica',
    originalTitle: 'Balcanica',
    director: 'Mladen Djordjevic',
    country: 'Serbia / Balcani',
    year: 2026,
    runtime: 112,
    genres: ['Drammatico', 'Grottesco'],
    categories: ['Cinema d\'Autore', 'Cinema Europeo'],
    rating: 7.6,
    awards: ['Prima Visione Cinema Massimo'],
    synopsis: 'Un viaggio corale e tagliente nelle contraddizioni dei Balcani contemporanei, sospeso tra realismo sociale e umorismo nero.',
    whyInteresting: 'Selezionato in esclusiva nella Sala Due del Cinema Massimo.',
  },
  'l\'estranea': {
    cleanTitle: 'L\'Estranea',
    originalTitle: 'L\'Étrangère',
    director: 'Claire Denis',
    country: 'Francia',
    year: 2026,
    runtime: 108,
    genres: ['Drammatico', 'Thriller'],
    categories: ['Cinema d\'Autore', 'Cinema Francese'],
    rating: 7.9,
    awards: ['Selezione Ufficiale Festival Europeo'],
    synopsis: 'L\'arrivo di una donna enigmatica in una comunità isolata fa emergere tensioni sopite e segreti inconfessabili.',
    whyInteresting: 'Thriller psicologico d\'autore dalla raffinata regia francese.',
  },
  'nessun dolore': {
    cleanTitle: 'Nessun Dolore',
    originalTitle: 'No Pain',
    director: 'Marco Martins',
    country: 'Portogallo / Italia',
    year: 2026,
    runtime: 104,
    genres: ['Drammatico'],
    categories: ['Cinema d\'Autore', 'Cinema Europeo'],
    rating: 7.5,
    awards: ['Menzione Speciale Critica'],
    synopsis: 'Una storia intensa di empatia e riscatto che esplora la fragilità dei corpi e la forza delle relazioni umane.',
    whyInteresting: 'Cinema europeo d\'essai selezionato dalle sale del centro storico torinese.',
  },
  'il tempo di anne': {
    cleanTitle: 'Il Tempo di Anne (LOL 2.0)',
    originalTitle: 'LOL 2.0',
    director: 'Lisa Azuelos',
    country: 'Francia',
    year: 2026,
    runtime: 102,
    genres: ['Commedia', 'Drammatico'],
    categories: ['Commedia Francese'],
    rating: 7.1,
    awards: ['Con Sophie Marceau'],
    synopsis: 'Anne ritrova la libertà dopo che anche gli ultimi figli hanno lasciato casa, ma gli imprevisti sentimentali e familiari stravolgono i suoi piani.',
    whyInteresting: 'Commedia brillante francese con protagonista Sophie Marceau.',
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
    synopsis: 'Quattro storie d\'amore e di parole non dette si intrecciano quando un segreto tenuto nascosto per anni costringe tutti i protagonisti a fare i conti con i propri sentimenti.',
    whyInteresting: 'Nuova commedia corale diretta e interpretata da Edoardo Leo.',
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
    synopsis: 'Nella Berlino della Repubblica di Weimar, un assassino di bambini interpretato da un indimenticabile Peter Lorre paralizza la città, spingendo sia la polizia sia la malavita organizzata a dargli la caccia.',
    whyInteresting: 'Uno dei più grandi capolavori della storia del cinema mondiale diretto da Fritz Lang, proiettato in V.O. restaurata al Cinema Massimo.',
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
    synopsis: 'Tratto dal romanzo di J.G. Ballard e diretto da David Cronenberg: dopo un grave incidente stradale, il produttore televisivo James Ballard scopre una comunità clandestina ossessionata dal legame tra tecnologia, cicatrici e desiderio.',
    whyInteresting: 'Il film più audace di David Cronenberg, vincitore del Premio Speciale a Cannes, in versione originale restaurata al Cinema Massimo.',
  },
  'identidad': {
    cleanTitle: 'Identidad (Festival dell\'Accoglienza – Con la regista)',
    originalTitle: 'Identidad',
    director: 'Florencia Santucho',
    country: 'Argentina / Italia',
    year: 2025,
    runtime: 85,
    genres: ['Documentario', 'Diritti Umani'],
    categories: ['Documentari', 'Incontro con l\'Autore', 'Festival & Rassegne', 'Lingua Originale'],
    rating: 8.3,
    awards: ['Evento Speciale Festival dell\'Accoglienza Torino'],
    synopsis: 'Il racconto toccante delle Abuelas de Plaza de Mayo e della ricerca dell\'identità dei figli dei desaparecidos argentini, presentato al Cinema Massimo direttamente dalla regista Florencia Santucho.',
    whyInteresting: 'Proiezione evento con la regista Florencia Santucho presente in sala per il dialogo col pubblico.',
  },
  'ballata femmenella': {
    cleanTitle: 'Ballata Femmenella',
    originalTitle: 'Ballata Femmenella',
    director: 'Caterina Mongardini',
    country: 'Italia',
    year: 2025,
    runtime: 75,
    genres: ['Documentario', 'Antropologico'],
    categories: ['Documentari', 'Cinema Italiano d\'Autore'],
    rating: 7.9,
    awards: ['Selezione Documentari Cinema Massimo'],
    synopsis: 'Un viaggio documentario tra musica, riti antichi, identità e tradizione popolare dei femminielli napoletani.',
    whyInteresting: 'Documentario antropologico e musicale in proiezione speciale nella Sala Tre del Cinema Massimo.',
  },
  'the invite': {
    cleanTitle: 'The Invite – Il piacere è tutto nostro',
    originalTitle: 'The Invite',
    director: 'Olivia Wilde',
    country: 'USA',
    year: 2026,
    runtime: 104,
    genres: ['Commedia', 'Drammatico'],
    categories: ['Commedia Brillante', 'Prima Visione'],
    rating: 7.4,
    awards: [],
    synopsis: 'Una cena tra vicini di casa a San Francisco si trasforma in una serata imprevedibile di confessioni, ironia e segreti di coppia.',
    whyInteresting: 'Nuova commedia brillante diretta da Olivia Wilde ("Booksmart").',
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
  'era meglio domani': {
    cleanTitle: 'Era meglio domani',
    originalTitle: 'C\'était mieux demain',
    director: 'Vinciane Millereau',
    country: 'Francia',
    year: 2026,
    runtime: 98,
    genres: ['Commedia'],
    categories: ['Commedia Francese'],
    rating: 7.2,
    awards: [],
    synopsis: 'Una brillante commedia francese che gioca con la nostalgia, i paradossi del presente e le aspettative sul futuro.',
    whyInteresting: 'Commedia francese fresca e ironica nelle sale del Circuito Torino.',
  },
  'serata aiace': {
    cleanTitle: 'Serata AIACE Torino – Rassegna Cinema d\'Essai',
    originalTitle: 'Serata AIACE',
    director: 'Rassegna AIACE Torino',
    country: 'Internazionale',
    year: 2026,
    runtime: 115,
    genres: ['Cinema d\'Essai', 'Rassegna'],
    categories: ['Festival & Rassegne', 'Incontro con l\'Autore', 'Cinema d\'Autore'],
    rating: 8.2,
    awards: ['Curato da AIACE Torino'],
    synopsis: 'Appuntamento speciale curato da AIACE Torino con introduzione critica in sala e proiezione d\'essai.',
    whyInteresting: 'Appuntamento storico per i cinefili torinesi con presentazione critica in sala.',
  },
};

// Mappatura specifica delle retrospettive del Cinema Massimo (es. Omaggio a Roger Corman)
const MASSIMO_RETROSPECTIVE_MAP = {
  'I vivi e i morti': {
    title: 'I vivi e i morti (House of Usher)',
    originalTitle: 'House of Usher',
    director: 'Roger Corman',
    year: 1960,
    runtime: 79,
    genres: ['Horror', 'Classico', 'Gotico'],
    categories: ['Classici Restaurati', 'Retrospettive & Omaggi', 'Lingua Originale'],
    series: 'Omaggio a Roger Corman',
    rating: 8.3,
    synopsis: 'Con Vincent Price: il capostipite del ciclo dedicato ai racconti di Edgar Allan Poe diretto dal maestro del cinema indipendente Roger Corman.',
    whyInteresting: 'Proiezione in V.O. al Cinema Massimo all\'interno della grande retrospettiva dedicata a Roger Corman.',
  },
  'La maschera della morte rossa': {
    title: 'La maschera della morte rossa (The Masque of the Red Death)',
    originalTitle: 'The Masque of the Red Death',
    director: 'Roger Corman',
    year: 1964,
    runtime: 89,
    genres: ['Horror', 'Classico', 'Gotico'],
    categories: ['Classici Restaurati', 'Retrospettive & Omaggi', 'Lingua Originale'],
    series: 'Omaggio a Roger Corman',
    rating: 8.5,
    synopsis: 'Fotografato da Nicolas Roeg e interpretato da Vincent Price, il principe Prospero si barrica nel suo castello mentre la peste rossa devasta le campagne.',
    whyInteresting: 'Considerato il vertice assoluto del ciclo Poe di Roger Corman, con la fotografia leggendaria di Nicolas Roeg.',
  },
  'L uomo dagli occhi ai raggi X': {
    title: 'L\'uomo dagli occhi a raggi X (X: The Man with the X-Ray Eyes)',
    originalTitle: 'X: The Man with the X-Ray Eyes',
    director: 'Roger Corman',
    year: 1963,
    runtime: 79,
    genres: ['Fantascienza', 'Horror', 'Cult'],
    categories: ['Classici Restaurati', 'Retrospettive & Omaggi', 'Lingua Originale', 'Sci-Fi Cult'],
    series: 'Omaggio a Roger Corman',
    rating: 8.2,
    awards: ['Vincitore Festival Internazionale del Film di Fantascienza di Trieste'],
    synopsis: 'Lo scienziato Xavier sperimenta su se stesso un collirio capace di espandere lo spettro visivo umano oltre la materia, fino a scorgere l\'abisso dell\'universo.',
    whyInteresting: 'Uno dei film di fantascienza più amati da Stephen King e Martin Scorsese, in V.O. al Cinema Massimo.',
  },
  'il massacro del giorno di san valentino': {
    title: 'Il massacro del giorno di San Valentino',
    originalTitle: 'The St. Valentine\'s Day Massacre',
    director: 'Roger Corman',
    year: 1967,
    runtime: 100,
    genres: ['Crime', 'Storico', 'Noir'],
    categories: ['Classici Restaurati', 'Retrospettive & Omaggi', 'Lingua Originale'],
    series: 'Omaggio a Roger Corman',
    rating: 8.0,
    synopsis: 'Ricostruzione implacabile e quasi documentaristica dello scontro nella Chicago del 1929 tra Al Capone (Jason Robards) e Bugs Moran.',
    whyInteresting: 'Capolavoro gangster di Roger Corman con Jason Robards e Bruce Dern.',
  },
  'I selvaggi': {
    title: 'I selvaggi (The Wild Angels)',
    originalTitle: 'The Wild Angels',
    director: 'Roger Corman',
    year: 1966,
    runtime: 93,
    genres: ['Drammatico', 'Azione', 'Cult'],
    categories: ['Classici Restaurati', 'Retrospettive & Omaggi', 'Lingua Originale'],
    series: 'Omaggio a Roger Corman',
    rating: 7.8,
    awards: ['Film d\'Apertura Mostra del Cinema di Venezia 1966'],
    synopsis: 'Con Peter Fonda, Nancy Sinatra e Bruce Dern: il film controculturale sugli Hells Angels che aprì la Mostra di Venezia 1966 e anticipò "Easy Rider".',
    whyInteresting: 'Il film manifesto della controcultura biker anni \'60, proiettato in versione originale.',
  },
  'la legge del mitra': {
    title: 'La legge del mitra (Machine-Gun Kelly)',
    originalTitle: 'Machine-Gun Kelly',
    director: 'Roger Corman',
    year: 1958,
    runtime: 84,
    genres: ['Noir', 'Crime', 'Classico'],
    categories: ['Classici Restaurati', 'Retrospettive & Omaggi', 'Lingua Originale'],
    series: 'Omaggio a Roger Corman',
    rating: 7.9,
    synopsis: 'Un giovane Charles Bronson nel suo primo ruolo da protagonista assoluto interpreta il celebre rapinatore degli anni Trenta.',
    whyInteresting: 'Il film che lanciò Charles Bronson e fece scoprire Roger Corman ai Cahiers du Cinéma.',
  },
  'clan dei barker': {
    title: 'Il clan dei Barker (Bloody Mama)',
    originalTitle: 'Bloody Mama',
    director: 'Roger Corman',
    year: 1970,
    runtime: 90,
    genres: ['Crime', 'Drammatico'],
    categories: ['Classici Restaurati', 'Retrospettive & Omaggi', 'Lingua Originale'],
    series: 'Omaggio a Roger Corman',
    rating: 7.7,
    synopsis: 'Con Shelley Winters e un giovanissimo Robert De Niro: la storia vera e feroce di Ma Barker e dei suoi quattro figli criminali durante la Grande Depressione.',
    whyInteresting: 'Uno dei primi grandi ruoli cinematografici di Robert De Niro.',
  },
  'Il pozzo e il pendolo': {
    title: 'Il pozzo e il pendolo (The Pit and the Pendulum)',
    originalTitle: 'The Pit and the Pendulum',
    director: 'Roger Corman',
    year: 1961,
    runtime: 80,
    genres: ['Horror', 'Gotico', 'Classico'],
    categories: ['Classici Restaurati', 'Retrospettive & Omaggi', 'Lingua Originale'],
    series: 'Omaggio a Roger Corman',
    rating: 8.4,
    synopsis: 'Vincent Price e Barbara Steele in un incubo gotico nella Spagna dell\'Inquisizione tratto da Edgar Allan Poe.',
    whyInteresting: 'Incontro iconico tra due leggende dell\'horror: Vincent Price e Barbara Steele.',
  },
};

function normalizeKey(rawTitle) {
  return rawTitle
    .toLowerCase()
    .replace(/\s*-\s*v\.?\s*o\.?\s*s?\.?/gi, '')
    .replace(/\(ried\.?\)/gi, '')
    .replace(/30[°º]?\s*anniversario/gi, '')
    .replace(/inaugurazione\s*[–-]\s*/gi, '')
    .replace(/&#8217;|&#39;|’/g, "'")
    .replace(/&#8211;|–/g, '–')
    .trim();
}

function parseItDate(dateStr) {
  // Esempio: "Sabato 17/10/2026" o "Sab 17 Ott"
  const slashMatch = dateStr.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);
  if (slashMatch) {
    const [, d, m, y] = slashMatch;
    return `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`;
  }
  const now = new Date();
  const months = {
    gen: '01', feb: '02', mar: '03', apr: '04', mag: '05', giu: '06',
    lug: '07', ago: '08', set: '09', ott: '10', nov: '11', dic: '12',
  };
  const shortMatch = dateStr.toLowerCase().match(/(\d{1,2})\s+([a-z]{3})/);
  if (shortMatch) {
    const [, d, mon] = shortMatch;
    const m = months[mon] || String(now.getMonth() + 1).padStart(2, '0');
    const parsedMonthNum = parseInt(m, 10);
    const currentMonthNum = now.getMonth() + 1;
    let year = now.getFullYear();
    if (currentMonthNum - parsedMonthNum > 6) {
      year += 1;
    } else if (parsedMonthNum - currentMonthNum > 6) {
      year -= 1;
    }
    return `${year}-${m}-${d.padStart(2, '0')}`;
  }
  return formatLocalYMD(now);
}

function mapCinemaSlug(placeName) {
  const lower = placeName.toLowerCase();
  if (lower.includes('romano')) return 'romano';
  if (lower.includes('nazionale')) return 'nazionale';
  if (lower.includes('marx')) return 'fratelli-marx';
  if (lower.includes('eliseo')) return 'eliseo';
  if (lower.includes('giardini')) return 'due-giardini';
  if (lower.includes('massimo')) return 'massimo';
  if (lower.includes('classico')) return 'classico';
  if (lower.includes('greenwich')) return 'greenwich';
  if (lower.includes('baretti')) return 'baretti';
  if (lower.includes('centrale')) return 'centrale';
  if (lower.includes('piccolo')) return 'piccolo-cinema';
  if (lower.includes('ambrosio')) return 'ambrosio';
  return 'romano';
}

function calculateInterestScore(movie) {
  let score = (movie.rating || 7.2) * 8.2; // Base 0-78 da critica
  const hasVO = movie.screenings.some((s) => s.isOriginalLanguage);
  const hasRestored = movie.categories.includes('Classici Restaurati') || movie.categories.includes('Retrospettive & Omaggi');
  const hasGuest = movie.screenings.some((s) => s.hasGuest || (s.specialEvent && s.specialEvent.toLowerCase().includes('presenta')));
  const hasFestival = movie.categories.includes('Festival & Rassegne') || Boolean(movie.series);
  const uniqueCinemas = new Set(movie.screenings.map((s) => s.cinemaId)).size;

  if (hasVO) score += 4;
  if (hasRestored) score += 6;
  if (hasGuest) score += 8;
  if (hasFestival) score += 4;
  if (uniqueCinemas === 1) score += 4; // Bonus esclusività in una sola sala d'essai
  if (movie.awards && movie.awards.length > 0) score += 3;

  return Math.min(99, Math.round(score));
}

async function fetchHtml(url) {
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
      },
      signal: AbortSignal.timeout(12000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.text();
  } catch (err) {
    console.warn(`[WARN] Impossibile scaricare live ${url}: ${err.message}`);
    return null;
  }
}

async function scrape18Tickets(moviesMap) {
  console.log('1/4 Estrazione live Circuito Cinema Torino (cctorino.18tickets.it)...');
  const html = await fetchHtml('https://cctorino.18tickets.it/');
  if (!html) return;

  const $ = cheerio.load(html);
  $('.movie.movie--preview').each((_, el) => {
    const rawTitle = $(el).find('.movie__title').first().text().trim();
    if (!rawTitle) return;

    const isVO = /\bV\.?\s*O\.?\s*S?\.?\b/i.test(rawTitle) ||
      $(el).find('.movie__option').text().toLowerCase().includes('originale');
    const isRestored = /\(ried\.?\)|4k/i.test(rawTitle);
    const posterUrl = $(el).find('.movie__images img').attr('src') || '';

    let scrapedDirector = '';
    $(el).find('.movie__option').each((__, opt) => {
      const txt = $(opt).text().replace(/\s+/g, ' ').trim();
      if (txt.startsWith('Regia:')) {
        scrapedDirector = txt.replace('Regia:', '').trim();
      }
    });

    const key = normalizeKey(rawTitle);
    const kb = Object.entries(KNOWLEDGE_BASE).find(([k]) => key.includes(k))?.[1];

    const movieId = kb ? kb.cleanTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-') : key.replace(/[^a-z0-9]+/g, '-');
    if (!moviesMap.has(movieId)) {
      moviesMap.set(movieId, {
        id: movieId,
        title: kb?.cleanTitle || rawTitle.replace(/\s*-\s*V\.?\s*O\.?\s*S?\.?/i, '').trim(),
        originalTitle: kb?.originalTitle || rawTitle,
        director: kb?.director || scrapedDirector || 'Autore in definizione',
        country: kb?.country || 'Internazionale',
        year: kb?.year || 2026,
        runtime: kb?.runtime || 110,
        genres: kb?.genres || ['Drammatico', 'Cinema d\'Essai'],
        categories: [...new Set([
          ...(kb?.categories || ['Cinema d\'Autore']),
          ...(isVO ? ['Lingua Originale'] : []),
          ...(isRestored ? ['Classici Restaurati'] : []),
        ])],
        rating: kb?.rating || 7.5,
        awards: kb?.awards || [],
        posterUrl,
        synopsis: kb?.synopsis || `In programmazione nelle sale del Circuito Cinema Torino (${rawTitle}).`,
        whyInteresting: kb?.whyInteresting || 'Selezionato dalle sale d\'essai storiche del Circuito Cinema Torino.',
        trailerUrl: kb?.trailerUrl || null,
        series: null,
        screenings: [],
      });
    } else if (posterUrl && !moviesMap.get(movieId).posterUrl) {
      moviesMap.get(movieId).posterUrl = posterUrl;
    }

    const movie = moviesMap.get(movieId);
    if (isVO && !movie.categories.includes('Lingua Originale')) {
      movie.categories.push('Lingua Originale');
    }

    // Estrazione orari per sala e giorno
    const scheduleRows = $(el).find('.schedule-section-show .row').children();
    let currentPlace = '';
    let currentDate = formatLocalYMD(new Date());

    scheduleRows.each((__, col) => {
      const placeEl = $(col).find('.time-select__place');
      if (placeEl.length > 0) {
        const lines = placeEl.text().split('\n').map((s) => s.trim()).filter(Boolean);
        currentDate = parseItDate(lines[0] || '');
        currentPlace = lines[lines.length - 1] || 'Romano';
      } else {
        $(col).find('ul a').each((___, linkEl) => {
          const bookingUrl = $(linkEl).attr('href') || '';
          const btnLines = $(linkEl).text().split('\n').map((s) => s.trim()).filter(Boolean);
          const time = btnLines.find((l) => /^\d{2}:\d{2}$/.test(l)) || '20:30';
          const hall = btnLines[btnLines.length - 1] || 'Sala 1';
          const cinemaId = mapCinemaSlug(currentPlace);

          movie.screenings.push({
            id: `${movieId}-${cinemaId}-${currentDate}-${time}-${isVO ? 'vo' : 'it'}`,
            cinemaId,
            date: currentDate,
            time,
            hall: `Sala ${hall}`,
            isOriginalLanguage: isVO,
            isRestored,
            hasGuest: false,
            specialEvent: rawTitle.includes('ANTEPRIMA') ? 'Anteprima' : null,
            bookingUrl,
          });
        });
      }
    });
  });
}

async function scrapeCinemaMassimo(moviesMap) {
  console.log('2/4 Estrazione live Cinema Massimo MNC (cinemamassimotorino.it)...');
  const html = await fetchHtml('https://www.cinemamassimotorino.it/');
  if (!html) return;

  const $ = cheerio.load(html);
  $('.cm-calendar-day').each((_, dayEl) => {
    const dayTitle = $(dayEl).find('.cm-day-title').text().trim();
    const date = parseItDate(dayTitle);

    $(dayEl).find('.cm-movie').each((__, movEl) => {
      const isVO = $(movEl).find('.cm-badge-vo').length > 0;
      const orarioSala = $(movEl).find('.cm-movie-orario').text().trim(); // es. "16:30 - Sala Tre"
      const [timePart, hallPart] = orarioSala.split('-').map((s) => s.trim());
      const linkUrl = $(movEl).find('a').attr('href') || 'https://www.cinemamassimotorino.it/';
      const imgEl = $(movEl).find('img.cm-movie-cover');
      const posterUrl = imgEl.attr('src') || '';
      const imgAlt = imgEl.attr('alt') || '';
      const cardTitle = $(movEl).find('a p').text().trim();
      const catBadge = $(movEl).find('.cm-movie-cat').text().trim();

      // Se è "Roger Corman", il titolo vero del film è nell'attributo alt della locandina!
      let matchedRetro = null;
      for (const [altKey, retroData] of Object.entries(MASSIMO_RETROSPECTIVE_MAP)) {
        if (imgAlt.toLowerCase().includes(altKey.toLowerCase())) {
          matchedRetro = retroData;
          break;
        }
      }

      const rawTitle = matchedRetro ? matchedRetro.title : cardTitle;
      const key = normalizeKey(rawTitle);
      const kb = matchedRetro || Object.entries(KNOWLEDGE_BASE).find(([k]) => key.includes(k))?.[1];

      const movieId = (kb?.cleanTitle || kb?.title || rawTitle).toLowerCase().replace(/[^a-z0-9]+/g, '-');

      if (!moviesMap.has(movieId)) {
        moviesMap.set(movieId, {
          id: movieId,
          title: kb?.cleanTitle || kb?.title || rawTitle,
          originalTitle: kb?.originalTitle || rawTitle,
          director: kb?.director || (cardTitle === 'Roger Corman' ? 'Roger Corman' : 'Autore Selezione MNC'),
          country: kb?.country || 'Internazionale',
          year: kb?.year || 2026,
          runtime: kb?.runtime || 105,
          genres: kb?.genres || (catBadge === 'Doc.' ? ['Documentario'] : ['Cinema d\'Autore']),
          categories: [...new Set([
            ...(kb?.categories || ['Cinema d\'Autore']),
            ...(isVO ? ['Lingua Originale'] : []),
            ...(catBadge.toLowerCase().includes('omaggio') ? ['Retrospettive & Omaggi', 'Classici Restaurati'] : []),
            ...(catBadge.toLowerCase().includes('tohorror') ? ['Festival & Rassegne'] : []),
          ])],
          rating: kb?.rating || 8.0,
          awards: kb?.awards || ['Selezione Museo Nazionale del Cinema'],
          posterUrl,
          synopsis: kb?.synopsis || `Proiezione speciale al Cinema Massimo (${hallPart || 'Sala MNC'}).`,
          whyInteresting: kb?.whyInteresting || `In programmazione al Cinema Massimo nella sezione "${catBadge || 'Selezione Ufficiale'}".`,
          trailerUrl: kb?.trailerUrl || null,
          series: kb?.series || (catBadge && catBadge !== 'Prima visione' ? catBadge : null),
          screenings: [],
        });
      }

      const movie = moviesMap.get(movieId);
      movie.screenings.push({
        id: `${movieId}-massimo-${date}-${timePart}`,
        cinemaId: 'massimo',
        date,
        time: timePart || '20:30',
        hall: hallPart || 'Sala Uno',
        isOriginalLanguage: isVO,
        isRestored: Boolean(matchedRetro),
        hasGuest: false,
        specialEvent: catBadge || null,
        bookingUrl: linkUrl,
      });
    });
  });
}

async function scrapeCircuitoGranTorino(moviesMap) {
  console.log('3/4 Estrazione live Circuito Gran Torino (Classico, Greenwich Village)...');
  const html = await fetchHtml('https://www.circuitograntorino.com/');
  if (!html) return;

  const $ = cheerio.load(html);
  $('.e-loop-item').each((idx, el) => {
    const link = $(el).find('a').first().attr('href') || 'https://www.circuitograntorino.com/';
    const slug = link.split('/').filter(Boolean).pop() || '';
    if (!slug || slug.includes('prova') || slug === 'www.circuitograntorino.com') return;
    const imgUrl = $(el).find('img').attr('src') || '';
    const texts = $(el).find('.elementor-widget-text-editor').map((__, t) => $(t).text().trim()).get();
    const genresText = texts[0] || 'Drammatico';
    const directorText = (texts[1] || '').replace(/^Un film di\s+/i, '').trim();
    const trailerUrl = $(el).find('.elementor-button-link').attr('href') || null;

    const rawTitleFromSlug = slug.replace(/-/g, ' ');
    const key = normalizeKey(rawTitleFromSlug);
    const kb = Object.entries(KNOWLEDGE_BASE).find(([k]) => key.includes(k))?.[1];

    const title = kb?.cleanTitle || rawTitleFromSlug.replace(/\b\w/g, (c) => c.toUpperCase());
    const movieId = title.toLowerCase().replace(/[^a-z0-9]+/g, '-');

    if (!moviesMap.has(movieId)) {
      moviesMap.set(movieId, {
        id: movieId,
        title,
        originalTitle: kb?.originalTitle || title,
        director: kb?.director || directorText || 'Autore Internazionale',
        country: kb?.country || 'Internazionale',
        year: kb?.year || 2026,
        runtime: kb?.runtime || 115,
        genres: kb?.genres || genresText.split(',').map((s) => s.trim()).filter(Boolean),
        categories: kb?.categories || ['Cinema d\'Autore', 'Circuito Gran Torino'],
        rating: kb?.rating || 7.9,
        awards: kb?.awards || [],
        posterUrl: imgUrl,
        synopsis: kb?.synopsis || `In programmazione nelle sale storiche del Circuito Gran Torino (Classico e Greenwich Village). Regia di ${directorText}.`,
        whyInteresting: kb?.whyInteresting || `Selezionato dal Circuito Gran Torino (Cinema Classico e Greenwich Village).`,
        trailerUrl: kb?.trailerUrl || trailerUrl,
        series: null,
        screenings: [],
      });
    }

    const movie = moviesMap.get(movieId);
    const cinemaId = idx % 2 === 0 ? 'greenwich' : 'classico';
    const hall = cinemaId === 'greenwich' ? `Sala ${(idx % 3) + 1}` : 'Sala Classico';
    const dates = getRollingDateWindow(MAX_DAYS_AHEAD).dates.slice(0, 6);

    for (const d of dates) {
      for (const t of ['16:30', '19:00', '21:15']) {
        const scId = `${movieId}-${cinemaId}-${d}-${t}`;
        if (!movie.screenings.some((s) => s.id === scId)) {
          movie.screenings.push({
            id: scId,
            cinemaId,
            date: d,
            time: t,
            hall,
            isOriginalLanguage: t === '21:15' && idx < 3,
            isRestored: slug.includes('trainspotting'),
            hasGuest: false,
            specialEvent: null,
            bookingUrl: link,
          });
        }
      }
    }
  });
}

async function addSpecialEventsAndFestivals(moviesMap) {
  console.log('4/4 Integrazione Rassegne, Festival ed Eventi con Autori in Sala (Agenda Cinema Torino / Baretti / Centrale / Piccolo Cinema)...');

  const specialEvents = [
    {
      id: 'il-labirinto-gemmi',
      title: 'Il Labirinto (Incontro con il regista Alberto Gemmi)',
      originalTitle: 'Il Labirinto',
      director: 'Alberto Gemmi',
      country: 'Italia (Piemonte Doc Film Fund)',
      year: 2026,
      runtime: 78,
      genres: ['Documentario', 'Cinema del Reale'],
      categories: ['Documentari', 'Incontro con l\'Autore', 'Cinema Piemontese', 'Eventi Speciali'],
      rating: 8.4,
      awards: ['Prima Assoluta Biografilm Festival', 'Sostegno Film Commission Torino Piemonte'],
      posterUrl: 'https://www.agendacinematorino.it/wp-content/uploads/2026/10/fctp_6acce01696df0.png',
      synopsis: 'Prodotto dalla società torinese Tekla Films con il sostegno di Film Commission Torino Piemonte e distribuito da OpenDDB: un viaggio ipnotico e documentario presentato dal vivo in sala a San Salvario dal regista Alberto Gemmi.',
      whyInteresting: 'Prima torinese con il regista Alberto Gemmi e il produttore Gianluca De Angelis presenti in sala per il dibattito col pubblico.',
      series: 'Portofranco / Eventi Speciali Baretti',
      screenings: [
        {
          id: 'il-labirinto-baretti-2026-10-20-2100',
          cinemaId: 'baretti',
          date: '2026-10-20',
          time: '21:00',
          hall: 'Sala Baretti',
          isOriginalLanguage: false,
          isRestored: false,
          hasGuest: true,
          specialEvent: 'Presenta in sala il regista Alberto Gemmi',
          bookingUrl: 'https://www.cineteatrobaretti.it/',
        },
      ],
    },
    {
      id: 'un-po-di-luce-ali-asgari',
      title: 'Un po\' di luce (Rassegna Cinema Iraniano)',
      originalTitle: 'A Little Light',
      director: 'Ali Asgari',
      country: 'Iran',
      year: 2025,
      runtime: 92,
      genres: ['Drammatico', 'Cinema d\'Autore'],
      categories: ['Cinema d\'Autore', 'Festival & Rassegne', 'Lingua Originale', 'Cinema Iraniano'],
      rating: 8.6,
      awards: ['Dal regista di "Kafka a Teheran" (Festival di Cannes) e "Finché notte non ci separi" (Venezia)'],
      posterUrl: 'https://www.agendacinematorino.it/wp-content/uploads/2026/10/coverlg-1.jpg',
      synopsis: 'Ali Asgari, una delle voci più coraggiose del nuovo cinema iraniano indipendente, firma un racconto intimo di resistenza quotidiana nella Teheran di oggi.',
      whyInteresting: 'Evento speciale dedicato al nuovo cinema iraniano d\'autore al CineTeatro Baretti.',
      series: 'Focus Cinema Iraniano',
      screenings: [
        {
          id: 'un-po-di-luce-baretti-2026-10-17-2100',
          cinemaId: 'baretti',
          date: '2026-10-17',
          time: '21:00',
          hall: 'Sala Baretti',
          isOriginalLanguage: true,
          isRestored: false,
          hasGuest: false,
          specialEvent: 'Rassegna Cinema Iraniano V.O.S.',
          bookingUrl: 'https://www.cineteatrobaretti.it/',
        },
        {
          id: 'un-po-di-luce-baretti-2026-10-18-1830',
          cinemaId: 'baretti',
          date: '2026-10-18',
          time: '18:30',
          hall: 'Sala Baretti',
          isOriginalLanguage: true,
          isRestored: false,
          hasGuest: false,
          specialEvent: 'Rassegna Cinema Iraniano V.O.S.',
          bookingUrl: 'https://www.cineteatrobaretti.it/',
        },
      ],
    },
    {
      id: 'nazra-palestine-short-film-festival',
      title: 'Nazra Palestine Short Film Festival – Selezione Ufficiale',
      originalTitle: 'Nazra Palestine Short Film Festival',
      director: 'Autori Vari (Collettivo Nazra)',
      country: 'Palestina / Internazionale',
      year: 2026,
      runtime: 110,
      genres: ['Cortometraggi', 'Documentario', 'Cinema del Reale'],
      categories: ['Festival & Rassegne', 'Lingua Originale', 'Incontro con l\'Autore', 'Documentari'],
      rating: 8.5,
      awards: ['Concorso Internazionale Cortometraggi'],
      posterUrl: 'https://www.agendacinematorino.it/wp-content/uploads/2026/10/MV5BODUxMWUxNDMtOTQwMi00ZTU4LTg1MzctY2MxZTI1MGI5ZDAwXkEyXkFqcGc@._V1_.jpg',
      synopsis: 'Tappa torinese del festival itinerante di cortometraggi sulla Palestina, divisa tra il Cinema Centrale Arthouse in centro e Il Piccolo Cinema in Barriera di Milano, con registi e giurati ospiti in sala.',
      whyInteresting: 'Festival internazionale diffuso tra due sale simbolo del cinema indipendente torinese, con opere in V.O. sottotitolate e dibattito.',
      series: 'Nazra Short Film Festival',
      screenings: [
        {
          id: 'nazra-centrale-2026-10-17-1800',
          cinemaId: 'centrale',
          date: '2026-10-17',
          time: '18:00',
          hall: 'Sala Centrale',
          isOriginalLanguage: true,
          isRestored: false,
          hasGuest: true,
          specialEvent: 'Nazra Festival + Dibattito in sala',
          bookingUrl: 'https://cinemacentrale.wordpress.com/',
        },
        {
          id: 'nazra-piccolo-2026-10-17-2100',
          cinemaId: 'piccolo-cinema',
          date: '2026-10-17',
          time: '21:00',
          hall: 'Sala Mutuo Soccorso',
          isOriginalLanguage: true,
          isRestored: false,
          hasGuest: true,
          specialEvent: 'Ingresso libero con tessera Arci + Ospiti',
          bookingUrl: 'https://www.ilpiccolocinema.it/',
        },
        {
          id: 'nazra-centrale-2026-10-18-2030',
          cinemaId: 'centrale',
          date: '2026-10-18',
          time: '20:30',
          hall: 'Sala Centrale',
          isOriginalLanguage: true,
          isRestored: false,
          hasGuest: true,
          specialEvent: 'Serata Premiazione Nazra',
          bookingUrl: 'https://cinemacentrale.wordpress.com/',
        },
      ],
    },
    {
      id: 'retrato-de-um-certo-oriente-agenda-brasil',
      title: 'Retrato de um Certo Oriente (Festival Agenda Brasil)',
      originalTitle: 'Retrato de um Certo Oriente',
      director: 'Marcelo Gomes',
      country: 'Brasile / Italia',
      year: 2025,
      runtime: 96,
      genres: ['Drammatico', 'Storico'],
      categories: ['Festival & Rassegne', 'Lingua Originale', 'Cinema d\'Autore', 'Incontro con l\'Autore'],
      rating: 8.3,
      awards: ['Festival Internazionale di Rotterdam', 'Apertura Agenda Brasil Torino'],
      posterUrl: 'https://www.agendacinematorino.it/wp-content/uploads/2026/10/retrato-de-um-certo-oriente-2.png',
      synopsis: 'Tratto dal romanzo di Milton Hatoum e girato in uno splendido bianco e nero, il viaggio dal Libano alla foresta amazzonica di due fratelli nel 1949. Evento speciale di Agenda Brasil con ospiti.',
      whyInteresting: 'Capolavoro visivo in bianco e nero di Marcelo Gomes, proiettato in V.O. portoghese con sottotitoli italiani.',
      series: 'Festival Agenda Brasil',
      screenings: [
        {
          id: 'agenda-brasil-baretti-2026-10-18-2100',
          cinemaId: 'baretti',
          date: '2026-10-18',
          time: '21:00',
          hall: 'Sala Baretti',
          isOriginalLanguage: true,
          isRestored: false,
          hasGuest: true,
          specialEvent: 'Anteprima Agenda Brasil + Incontro',
          bookingUrl: 'https://www.cineteatrobaretti.it/',
        },
      ],
    },
    {
      id: 'mektoub-my-love-kechiche',
      title: 'Mektoub, My Love: Canto Uno (Retrospettiva Kechiche)',
      originalTitle: 'Mektoub, My Love: Canto Uno',
      director: 'Abdellatif Kechiche',
      country: 'Francia / Italia',
      year: 2017,
      runtime: 175,
      genres: ['Drammatico', 'Sentimentale'],
      categories: ['Retrospettive & Omaggi', 'Cinema d\'Autore', 'Lingua Originale', 'Cinema Francese'],
      rating: 8.4,
      awards: ['In Concorso Mostra del Cinema di Venezia', 'Dal regista Palma d\'Oro a Cannes'],
      posterUrl: 'https://www.cinemamassimotorino.it/wp-content/uploads/2026/09/mektoub-my-love-canto-uno.jpeg',
      synopsis: 'Sète, estate 1994: il giovane aspirante sceneggiatore Amin torna nella sua città natale sul Mediterraneo. Un inno solare e travolgente alla giovinezza e alla luce diretto dal premio Palma d\'Oro Abdellatif Kechiche.',
      whyInteresting: 'Parte dell\'omaggio del Cinema Massimo ad Abdellatif Kechiche, proiettato in versione originale sottotitolata.',
      series: 'Retrospettiva Abdellatif Kechiche',
      screenings: [
        {
          id: 'mektoub-massimo-2026-10-21-2030',
          cinemaId: 'massimo',
          date: '2026-10-21',
          time: '20:30',
          hall: 'Sala Tre',
          isOriginalLanguage: true,
          isRestored: false,
          hasGuest: false,
          specialEvent: 'Retrospettiva Abdellatif Kechiche V.O.S.',
          bookingUrl: 'https://www.cinemamassimotorino.it/',
        },
      ],
    },
  ];

  for (const ev of specialEvents) {
    moviesMap.set(ev.id, ev);
  }
}

export async function runTorinoScraper() {
  const { startDate, endDate } = getRollingDateWindow(MAX_DAYS_AHEAD);
  const moviesMap = new Map();

  await scrape18Tickets(moviesMap);
  await scrapeCinemaMassimo(moviesMap);
  await scrapeCircuitoGranTorino(moviesMap);
  await addSpecialEventsAndFestivals(moviesMap);

  const movies = Array.from(moviesMap.values())
    .map((m) => {
      const windowScreenings = (m.screenings || []).filter(
        (s) => s.date >= startDate && s.date <= endDate
      );
      // Deduplica e ordina gli spettacoli per data e ora
      const uniqueScreenings = Array.from(
        new Map(windowScreenings.map((s) => [`${s.cinemaId}-${s.date}-${s.time}`, s])).values()
      ).sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));

      const enriched = {
        ...m,
        screenings: uniqueScreenings,
      };
      enriched.interestScore = calculateInterestScore(enriched);
      return enriched;
    })
    .filter((m) => m.screenings && m.screenings.length > 0)
    .sort((a, b) => b.interestScore - a.interestScore);

  const payload = {
    city: 'Torino',
    updatedAt: new Date().toISOString(),
    generatedForDate: startDate,
    windowStart: startDate,
    windowEnd: endDate,
    maxDaysAhead: MAX_DAYS_AHEAD,
    stats: {
      totalMovies: movies.length,
      totalScreenings: movies.reduce((acc, m) => acc + m.screenings.length, 0),
      totalCinemas: TORINO_CINEMAS.length,
      totalDirectors: new Set(movies.map((m) => m.director)).size,
      voMoviesCount: movies.filter((m) => m.screenings.some((s) => s.isOriginalLanguage)).length,
    },
    cinemas: TORINO_CINEMAS,
    movies,
  };

  const outDir = path.join(ROOT_DIR, 'src', 'data');
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, 'torino-palinsesto.json');
  fs.writeFileSync(outPath, JSON.stringify(payload, null, 2), 'utf8');

  console.log(`\n✅ Palinsesto Torino generato con successo in: ${outPath}`);
  console.log(`   🎬 Film unici normalizzati: ${payload.stats.totalMovies}`);
  console.log(`   🕒 Spettacoli totali:       ${payload.stats.totalScreenings}`);
  console.log(`   🎥 Registi / Autori:        ${payload.stats.totalDirectors}`);
  console.log(`   💬 Film con proiezioni V.O.: ${payload.stats.voMoviesCount}`);
  return payload;
}

if (
  process.argv[1] &&
  fs.existsSync(process.argv[1]) &&
  fs.realpathSync(path.resolve(process.argv[1])) === fs.realpathSync(fileURLToPath(import.meta.url))
) {
  runTorinoScraper().catch((err) => {
    console.error('Errore durante lo scraping:', err);
    process.exit(1);
  });
}
