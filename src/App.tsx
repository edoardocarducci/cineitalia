import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  Film,
  UserCheck,
  MapPin,
  Calendar,
  Search,
  Heart,
  ExternalLink,
  Play,
  SlidersHorizontal,
  X,
  Bookmark,
  ChevronRight,
  RefreshCw,
  Building2,
  ChevronDown,
} from 'lucide-react';
import rawData from './data/italia-palinsesto.json';
import type { PalinsestoData, Movie, Cinema, Screening, RegionInfo, CityInfo } from './types';

const initialData = rawData as unknown as PalinsestoData;

type ActiveTab = 'discover' | 'authors' | 'cinemas' | 'saved';
type TimeSlotFilter = 'all' | 'afternoon' | 'evening' | 'late';

const DATE_LABELS: Record<string, string> = {
  '2026-10-17': 'Oggi • Sab 17 Ott',
  '2026-10-18': 'Domani • Dom 18 Ott',
  '2026-10-19': 'Lun 19 Ott',
  '2026-10-20': 'Mar 20 Ott',
  '2026-10-21': 'Mer 21 Ott',
  '2026-10-22': 'Gio 22 Ott',
  '2026-10-23': 'Ven 23 Ott',
  '2026-10-24': 'Sab 24 Ott',
  '2026-10-25': 'Dom 25 Ott',
  '2026-10-26': 'Lun 26 Ott',
  '2026-10-27': 'Mar 27 Ott',
  '2026-10-28': 'Mer 28 Ott',
};

const DAYS_SHORT = ['Dom', 'Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab'];
const MONTHS_SHORT = ['Gen', 'Feb', 'Mar', 'Apr', 'Mag', 'Giu', 'Lug', 'Ago', 'Set', 'Ott', 'Nov', 'Dic'];

function formatDateLabel(dateStr: string): string {
  if (DATE_LABELS[dateStr]) return DATE_LABELS[dateStr];
  const parts = dateStr.split('-').map(Number);
  if (parts.length === 3 && !isNaN(parts[0])) {
    const dt = new Date(parts[0], parts[1] - 1, parts[2], 12, 0, 0);
    if (!isNaN(dt.getTime())) {
      return `${DAYS_SHORT[dt.getDay()]} ${dt.getDate()} ${MONTHS_SHORT[dt.getMonth()]}`;
    }
  }
  return dateStr;
}

export function App() {
  const [data, setData] = useState<PalinsestoData>(initialData);
  const [activeTab, setActiveTab] = useState<ActiveTab>('discover');

  // Filtri Geografici: Gerarchia Regione -> Città
  const [selectedRegion, setSelectedRegion] = useState<string>('all');
  const [selectedCity, setSelectedCity] = useState<string>('all');
  const [cityQuickSearch, setCityQuickSearch] = useState<string>('');
  const [showAllNationalCities, setShowAllNationalCities] = useState<boolean>(false);

  // Ricerca specifica e filtro tipologia per cinema nel tab Sale
  const [cinemaSearchQuery, setCinemaSearchQuery] = useState('');
  const [cinemaTypeFilter, setCinemaTypeFilter] = useState<'all' | 'essai' | 'multisala'>('all');

  // Filtri principali
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDate, setSelectedDate] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedDirector, setSelectedDirector] = useState<string>('all');
  const [selectedCinema, setSelectedCinema] = useState<string>('all');
  const [selectedNeighborhood, setSelectedNeighborhood] = useState<string>('all');
  const [onlyVO, setOnlyVO] = useState<boolean>(false);
  const [onlyInteresting, setOnlyInteresting] = useState<boolean>(false);
  const [onlyRestored, setOnlyRestored] = useState<boolean>(false);
  const [onlyGuestEvents, setOnlyGuestEvents] = useState<boolean>(false);
  const [timeSlot, setTimeSlot] = useState<TimeSlotFilter>('all');
  const [sortBy, setSortBy] = useState<'interest' | 'rating' | 'showtimes' | 'year'>('interest');

  // Modale dettaglio film e modalità Mobile (?mobile=1 o /mobile)
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [isMobileMode, setIsMobileMode] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return (
      window.location.search.includes('mobile=1') ||
      window.location.pathname.toLowerCase().startsWith('/mobile')
    );
  });

  // Preferiti salvati in localStorage (Film e Autori seguiti)
  const [savedMovieIds, setSavedMovieIds] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('cineitalia_saved_movies') || '[]');
    } catch {
      return [];
    }
  });
  const [followedDirectors, setFollowedDirectors] = useState<string[]>(() => {
    try {
      return JSON.parse(
        localStorage.getItem('cineitalia_followed_directors') ||
          '["Roger Corman", "Danny Boyle", "Alejandro González Iñárritu", "Fritz Lang", "David Cronenberg", "Ken Russell"]'
      );
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('cineitalia_saved_movies', JSON.stringify(savedMovieIds));
  }, [savedMovieIds]);

  useEffect(() => {
    localStorage.setItem('cineitalia_followed_directors', JSON.stringify(followedDirectors));
  }, [followedDirectors]);

  const cinemaMap = useMemo(() => {
    const map = new Map<string, Cinema>();
    data.cinemas.forEach((c) => map.set(c.id, c));
    return map;
  }, [data.cinemas]);

  // Regioni attive
  const availableRegions = useMemo(() => {
    return data.regions || [];
  }, [data.regions]);

  // Città disponibili per la regione selezionata (filtrate gerarchicamente)
  const availableCitiesForRegion = useMemo(() => {
    if (!data.cities) return [];
    if (selectedRegion === 'all') return data.cities;
    return data.cities.filter(
      (c) => c.region.toLowerCase() === selectedRegion.toLowerCase()
    );
  }, [data.cities, selectedRegion]);

  // Cinema disponibili per la regione e città selezionata
  const availableCinemas = useMemo(() => {
    return data.cinemas.filter((c) => {
      const matchRegion = selectedRegion === 'all' || c.region.toLowerCase() === selectedRegion.toLowerCase();
      const matchCity = selectedCity === 'all' || c.city.toLowerCase() === selectedCity.toLowerCase() || c.citySlug === selectedCity.toLowerCase();
      return matchRegion && matchCity;
    });
  }, [data.cinemas, selectedRegion, selectedCity]);

  // Date disponibili
  const availableDates = useMemo(() => {
    const dates = new Set<string>();
    data.movies.forEach((m) =>
      m.screenings.forEach((s) => {
        const cinema = cinemaMap.get(s.cinemaId);
        const matchRegion = selectedRegion === 'all' || (s.region || cinema?.region || '').toLowerCase() === selectedRegion.toLowerCase();
        const matchCity = selectedCity === 'all' || s.city.toLowerCase() === selectedCity.toLowerCase();
        if (matchRegion && matchCity) {
          dates.add(s.date);
        }
      })
    );
    return Array.from(dates).sort();
  }, [data.movies, selectedRegion, selectedCity, cinemaMap]);

  // Categorie disponibili
  const availableCategories = useMemo(() => {
    const counts = new Map<string, number>();
    data.movies.forEach((m) => {
      const matchGeo = m.screenings.some((s) => {
        const cinema = cinemaMap.get(s.cinemaId);
        const matchRegion = selectedRegion === 'all' || (s.region || cinema?.region || '').toLowerCase() === selectedRegion.toLowerCase();
        const matchCity = selectedCity === 'all' || s.city.toLowerCase() === selectedCity.toLowerCase();
        return matchRegion && matchCity;
      });
      if (matchGeo) {
        [...m.categories, ...m.genres].forEach((cat) => {
          counts.set(cat, (counts.get(cat) || 0) + 1);
        });
      }
    });
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([name, count]) => ({ name, count }));
  }, [data.movies, selectedRegion, selectedCity, cinemaMap]);

  // Registi / Autori disponibili
  const availableDirectors = useMemo(() => {
    const map = new Map<string, { name: string; movies: Movie[]; topScore: number }>();
    data.movies.forEach((m) => {
      const matchGeo = m.screenings.some((s) => {
        const cinema = cinemaMap.get(s.cinemaId);
        const matchRegion = selectedRegion === 'all' || (s.region || cinema?.region || '').toLowerCase() === selectedRegion.toLowerCase();
        const matchCity = selectedCity === 'all' || s.city.toLowerCase() === selectedCity.toLowerCase();
        return matchRegion && matchCity;
      });
      if (matchGeo) {
        const directors = m.director.split(',').map((d) => d.trim()).filter(Boolean);
        directors.forEach((d) => {
          if (!map.has(d)) {
            map.set(d, { name: d, movies: [], topScore: 0 });
          }
          const entry = map.get(d)!;
          entry.movies.push(m);
          if (m.interestScore > entry.topScore) entry.topScore = m.interestScore;
        });
      }
    });
    return Array.from(map.values()).sort((a, b) => b.topScore - a.topScore || b.movies.length - a.movies.length);
  }, [data.movies, selectedRegion, selectedCity, cinemaMap]);

  // Quartieri / Zone della città selezionata
  const availableNeighborhoods = useMemo(() => {
    return Array.from(new Set(availableCinemas.map((c) => c.neighborhood))).filter(Boolean);
  }, [availableCinemas]);

  // Verifica fascia oraria
  const matchesTimeSlot = (time: string, slot: TimeSlotFilter) => {
    if (slot === 'all') return true;
    const hour = parseInt(time.split(':')[0] || '20', 10);
    if (slot === 'afternoon') return hour < 18;
    if (slot === 'evening') return hour >= 18 && hour < 21;
    if (slot === 'late') return hour >= 21;
    return true;
  };

  // Filtraggio combinato
  const filteredMovies = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();

    return data.movies
      .map((movie) => {
        // Filtra gli spettacoli
        const matchingScreenings = movie.screenings.filter((s) => {
          if (selectedRegion !== 'all') {
            const cinema = cinemaMap.get(s.cinemaId);
            const screeningRegion = s.region || cinema?.region || '';
            if (screeningRegion.toLowerCase() !== selectedRegion.toLowerCase()) return false;
          }
          if (selectedCity !== 'all' && s.city.toLowerCase() !== selectedCity.toLowerCase()) return false;
          if (selectedDate !== 'all' && s.date !== selectedDate) return false;
          if (selectedCinema !== 'all' && s.cinemaId !== selectedCinema) return false;
          if (selectedNeighborhood !== 'all') {
            const c = cinemaMap.get(s.cinemaId);
            if (!c || c.neighborhood !== selectedNeighborhood) return false;
          }
          if (onlyVO && !s.isOriginalLanguage) return false;
          if (onlyGuestEvents && !s.hasGuest && !s.specialEvent) return false;
          if (!matchesTimeSlot(s.time, timeSlot)) return false;
          return true;
        });

        return {
          ...movie,
          filteredScreenings: matchingScreenings,
        };
      })
      .filter((movie) => {
        if (movie.filteredScreenings.length === 0) return false;

        if (onlyInteresting && movie.interestScore < 85) return false;
        if (
          onlyRestored &&
          !movie.categories.includes('Classici Restaurati') &&
          !movie.categories.includes('Retrospettive & Omaggi')
        ) {
          return false;
        }

        if (
          selectedCategory !== 'all' &&
          !movie.categories.includes(selectedCategory) &&
          !movie.genres.includes(selectedCategory)
        ) {
          return false;
        }

        if (
          selectedDirector !== 'all' &&
          !movie.director.toLowerCase().includes(selectedDirector.toLowerCase())
        ) {
          return false;
        }

        if (q) {
          const hay = `${movie.title} ${movie.originalTitle} ${movie.director} ${movie.cities.join(' ')} ${movie.genres.join(' ')} ${movie.categories.join(' ')} ${movie.series || ''} ${movie.synopsis}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'interest') return b.interestScore - a.interestScore;
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'showtimes') return b.filteredScreenings.length - a.filteredScreenings.length;
        if (sortBy === 'year') return a.year - b.year;
        return 0;
      });
  }, [
    data.movies,
    searchQuery,
    selectedRegion,
    selectedCity,
    selectedDate,
    selectedCategory,
    selectedDirector,
    selectedCinema,
    selectedNeighborhood,
    onlyVO,
    onlyInteresting,
    onlyRestored,
    onlyGuestEvents,
    timeSlot,
    sortBy,
    cinemaMap,
  ]);

  // Seleziona una città sincronizzando automaticamente la sua regione se necessario
  const handleSelectCity = (cityName: string) => {
    if (cityName === 'all') {
      setSelectedCity('all');
      setSelectedCinema('all');
      setSelectedNeighborhood('all');
      return;
    }
    const cityObj = data.cities?.find((c) => c.name.toLowerCase() === cityName.toLowerCase());
    if (cityObj && selectedRegion !== 'all' && cityObj.region.toLowerCase() !== selectedRegion.toLowerCase()) {
      setSelectedRegion(cityObj.region);
    }
    setSelectedCity(cityObj ? cityObj.name : cityName);
    setSelectedCinema('all');
    setSelectedNeighborhood('all');
  };

  // Città visibili nel pannello geografico (senza mai tagliare a destra)
  const displayedCitiesInGeoBar = useMemo(() => {
    const q = cityQuickSearch.toLowerCase().trim();
    if (q) {
      return availableCitiesForRegion.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          (c.province && c.province.toLowerCase().includes(q)) ||
          c.region.toLowerCase().includes(q)
      );
    }
    // Se è selezionata una Regione specifica, mostra TUTTE le città di quella regione (sono 2-17, stanno benissimo in flex-wrap)
    if (selectedRegion !== 'all') {
      return availableCitiesForRegion;
    }
    // Se è selezionata "Tutta Italia", mostra i 20 Capoluoghi di Regione (o tutti i 139 comuni se espanso)
    if (showAllNationalCities) {
      return availableCitiesForRegion;
    }
    const capitals = availableCitiesForRegion.filter((c) => c.isRegionalCapital);
    // Se l'utente ha selezionato una città non capoluogo di regione, includila comunque
    if (
      selectedCity !== 'all' &&
      !capitals.some((c) => c.name.toLowerCase() === selectedCity.toLowerCase())
    ) {
      const activeNonCapital = availableCitiesForRegion.find(
        (c) => c.name.toLowerCase() === selectedCity.toLowerCase()
      );
      if (activeNonCapital) return [activeNonCapital, ...capitals];
    }
    return capitals;
  }, [availableCitiesForRegion, cityQuickSearch, selectedRegion, showAllNationalCities, selectedCity]);

  const toggleSavedMovie = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setSavedMovieIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const toggleFollowDirector = (director: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setFollowedDirectors((prev) =>
      prev.includes(director) ? prev.filter((d) => d !== director) : [...prev, director]
    );
  };

  const resetAllFilters = () => {
    setSearchQuery('');
    setSelectedRegion('all');
    setSelectedCity('all');
    setCityQuickSearch('');
    setSelectedDate('all');
    setSelectedCategory('all');
    setSelectedDirector('all');
    setSelectedCinema('all');
    setSelectedNeighborhood('all');
    setOnlyVO(false);
    setOnlyInteresting(false);
    setOnlyRestored(false);
    setOnlyGuestEvents(false);
    setTimeSlot('all');
  };

  const activeFiltersCount = [
    selectedRegion !== 'all',
    selectedCity !== 'all',
    selectedDate !== 'all',
    selectedCategory !== 'all',
    selectedDirector !== 'all',
    selectedCinema !== 'all',
    selectedNeighborhood !== 'all',
    onlyVO,
    onlyInteresting,
    onlyRestored,
    onlyGuestEvents,
    timeSlot !== 'all',
    searchQuery.trim().length > 0,
  ].filter(Boolean).length;

  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleLiveRefresh = async () => {
    setIsRefreshing(true);
    try {
      const res = await fetch('/api/refresh', { method: 'POST' });
      if (res.ok) {
        const updated = (await res.json()) as PalinsestoData;
        setData(updated);
      }
    } catch {
      // Ignora errori offline
    } finally {
      setIsRefreshing(false);
    }
  };

  // Il dialogo mantiene il focus, si chiude con Escape e ripristina il controllo di origine.
  const dialogRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!selectedMovie) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const dialog = dialogRef.current;
    dialog?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { event.preventDefault(); setSelectedMovie(null); return; }
      if (event.key !== 'Tab' || !dialog) return;
      const items = Array.from(dialog.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'));
      if (items.length === 0) { event.preventDefault(); dialog.focus(); return; }
      const first = items[0], last = items[items.length - 1];
      if (event.shiftKey && (document.activeElement === first || document.activeElement === dialog)) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => { document.removeEventListener('keydown', onKeyDown); previousFocus?.focus(); };
  }, [selectedMovie]);

  // Film in Evidenza (contestualizzati alla regione/città se selezionata)
  const spotlightMovies = useMemo(() => {
    const source = filteredMovies.length >= 3 ? filteredMovies : data.movies;
    return source.filter((m) => m.interestScore >= 88).slice(0, 3);
  }, [filteredMovies, data.movies]);


  return (
    <div className={'app-shell' + (isMobileMode ? ' is-framed' : '')}>
      <header className="site-header">
        <div className="masthead page-width">
          <button
            type="button"
            className="wordmark"
            onClick={() => { setActiveTab('discover'); resetAllFilters(); }}
            aria-label="CineItalia, torna al palinsesto"
          >
            <span>CINE<span className="wordmark-accent">ITALIA</span></span>
            <small>Il programma dei cinema</small>
          </button>
          <div className="header-actions">
            <span className="header-edition">Film · Autori · Sale</span>
            <button type="button" className="text-action" onClick={handleLiveRefresh} disabled={isRefreshing} title="Riesegui lo scraping live dai cinema di tutta Italia">
              <RefreshCw size={15} className={isRefreshing ? 'animate-spin' : ''} aria-hidden="true" />
              {isRefreshing ? 'Aggiornamento…' : 'Aggiorna'}
            </button>
            <button type="button" className="text-action view-toggle" aria-pressed={isMobileMode} onClick={() => setIsMobileMode(!isMobileMode)} title="Passa tra versione PC e versione telefono">
              {isMobileMode ? 'Vista estesa' : 'Vista telefono'}
            </button>
          </div>
        </div>
        <div className="navigation-band">
          <div className="nav-inner page-width">
            <nav className="primary-nav" aria-label="Sezioni principali">
              <button type="button" aria-current={activeTab === 'discover' ? 'page' : undefined} onClick={() => setActiveTab('discover')}>Palinsesto</button>
              <button type="button" aria-current={activeTab === 'authors' ? 'page' : undefined} onClick={() => setActiveTab('authors')}>Autori <span>{availableDirectors.length}</span></button>
              <button type="button" aria-current={activeTab === 'cinemas' ? 'page' : undefined} onClick={() => setActiveTab('cinemas')}>Sale <span>{availableCinemas.length}</span></button>
              <button type="button" aria-current={activeTab === 'saved' ? 'page' : undefined} onClick={() => setActiveTab('saved')}>Agenda <span>{savedMovieIds.length}</span></button>
            </nav>
            <label className="search-field header-search">
              <Search size={17} aria-hidden="true" />
              <span className="sr-only">Cerca film, autori o città</span>
              <input type="search" value={searchQuery} onChange={(e) => { setSearchQuery(e.target.value); if (activeTab !== 'discover') setActiveTab('discover'); }} placeholder="Cerca film, autori, città…" />
              {searchQuery && <button type="button" onClick={() => setSearchQuery('')} aria-label="Cancella ricerca"><X size={16} /></button>}
            </label>
          </div>
        </div>
      </header>

      <main className="page-width site-main">
        <div className="programme-intro">
          <div>
            <p className="eyebrow">CineItalia / Programmazione</p>
            <h1>{activeTab === 'discover' ? 'Il cinema, in sala.' : activeTab === 'authors' ? 'Gli autori in sala.' : activeTab === 'cinemas' ? 'Le sale cinematografiche.' : 'La tua agenda.'}</h1>
            {activeTab === 'discover' && <a className="programme-jump inline-link" href="#programme-title">Vai ai film e agli orari <span aria-hidden="true">↓</span></a>}
          </div>
          <p className="intro-side">{data.movies.length} film · {data.cinemas.length} sale · {data.cities.length} città<br />Proiezioni, rassegne e appuntamenti raccolti per territorio.</p>
        </div>

        {activeTab !== 'saved' && (
          <section className="geography-section" aria-label="Seleziona il territorio">
            <div className="geo-main">
              <div className="geo-label"><MapPin size={18} aria-hidden="true" /><span>Dove andare al cinema</span></div>
              <label className="field">
                <span>Regione</span>
                <select value={selectedRegion} onChange={(e) => {
                  setSelectedRegion(e.target.value); setSelectedCity('all'); setCityQuickSearch(''); setSelectedCinema('all'); setSelectedNeighborhood('all');
                }}>
                  <option value="all">Tutta Italia · {data.cinemas.length} sale</option>
                  {availableRegions.map((reg) => <option value={reg.name} key={reg.id}>{reg.name} · {reg.cinemaCount} sale</option>)}
                </select>
              </label>
              <label className="field">
                <span>Città</span>
                <select value={selectedCity} onChange={(e) => handleSelectCity(e.target.value)}>
                  <option value="all">Tutte le città · {availableCitiesForRegion.length}</option>
                  {availableCitiesForRegion.map((city) => <option key={city.name} value={city.name}>{city.name}{city.province ? ' (' + city.province + ')' : ''} · {city.cinemaCount} sale</option>)}
                </select>
              </label>
              {(selectedRegion !== 'all' || selectedCity !== 'all') && (
                <button type="button" className="reset-link geo-reset" onClick={() => {
                  setSelectedRegion('all'); setSelectedCity('all'); setCityQuickSearch(''); setSelectedCinema('all'); setSelectedNeighborhood('all');
                }}>Tutta Italia <X size={14} aria-hidden="true" /></button>
              )}
            </div>
            <details className="geo-disclosure">
              <summary>Esplora capoluoghi, comuni e province <ChevronDown size={16} aria-hidden="true" /></summary>
              <div className="geo-browser">
                <div className="geo-browser-top">
                  <label className="search-field geo-search">
                    <Search size={16} aria-hidden="true" />
                    <span className="sr-only">Filtra città o provincia</span>
                    <input type="search" value={cityQuickSearch} onChange={(e) => setCityQuickSearch(e.target.value)} placeholder="Filtra città o provincia…" />
                    {cityQuickSearch && <button type="button" onClick={() => setCityQuickSearch('')} aria-label="Cancella ricerca città"><X size={15} /></button>}
                  </label>
                  {selectedRegion === 'all' && !cityQuickSearch && (
                    <button type="button" className="text-action" aria-pressed={showAllNationalCities} onClick={() => setShowAllNationalCities(!showAllNationalCities)}>
                      {showAllNationalCities ? 'Solo capoluoghi' : 'Mostra tutti i comuni (' + availableCitiesForRegion.length + ')'}
                    </button>
                  )}
                </div>
                <div className="city-index">
                  <button type="button" className={selectedCity === 'all' ? 'is-selected' : ''} aria-pressed={selectedCity === 'all'} onClick={() => handleSelectCity('all')}>{selectedRegion === 'all' ? 'Tutti i comuni' : 'Tutte in ' + selectedRegion}</button>
                  {displayedCitiesInGeoBar.map((city) => (
                    <button type="button" key={city.name} className={selectedCity.toLowerCase() === city.name.toLowerCase() ? 'is-selected' : ''} aria-pressed={selectedCity.toLowerCase() === city.name.toLowerCase()} title={city.name + ' (' + city.region + ') · ' + city.cinemaCount + ' sale, ' + city.screeningCount + ' spettacoli'} onClick={() => handleSelectCity(city.name)}>
                      {city.name} <small>{city.province || city.cinemaCount}</small>
                    </button>
                  ))}
                </div>
                <p className="subtle-note">{availableRegions.length} regioni · {availableCitiesForRegion.length} comuni disponibili nell'area selezionata.</p>
              </div>
            </details>
          </section>
        )}

        {activeTab === 'discover' && (
          <>
            <section className="date-section" aria-labelledby="dates-title">
              <div className="section-inline-heading">
                <h2 id="dates-title"><Calendar size={17} aria-hidden="true" /> Scegli il giorno</h2>
                <span>{filteredMovies.length} film in programmazione</span>
              </div>
              <p className="scroll-hint date-scroll-hint" aria-hidden="true">Scorri per scegliere il giorno <span>→</span></p>
              <div className="date-options" role="group" aria-label="Giorno di programmazione" tabIndex={0}>
                <button type="button" className={selectedDate === 'all' ? 'is-selected' : ''} aria-pressed={selectedDate === 'all'} onClick={() => setSelectedDate('all')}>Tutti i giorni</button>
                {availableDates.map((date) => (
                  <button type="button" key={date} className={selectedDate === date ? 'is-selected' : ''} aria-pressed={selectedDate === date} onClick={() => setSelectedDate(date)}>{formatDateLabel(date)}</button>
                ))}
              </div>
              <details className="filter-disclosure">
                <summary>
                  <span><SlidersHorizontal size={16} aria-hidden="true" /> Filtri e ordinamento {activeFiltersCount > 0 && <strong>{activeFiltersCount} attivi</strong>}</span>
                  <span className="summary-hint">Orario, versione, autore, genere, sala <ChevronDown size={16} aria-hidden="true" /></span>
                </summary>
                <div className="filter-content">
                  <div className="filter-group">
                    <p className="field-heading">Fascia oraria</p>
                    <div className="filter-choices" role="group" aria-label="Fascia oraria">
                      <button type="button" aria-pressed={timeSlot === 'all'} onClick={() => setTimeSlot('all')}>Tutte le ore</button>
                      <button type="button" aria-pressed={timeSlot === 'afternoon'} onClick={() => setTimeSlot('afternoon')}>Pomeriggio · prima delle 18</button>
                      <button type="button" aria-pressed={timeSlot === 'evening'} onClick={() => setTimeSlot('evening')}>Sera · 18–21</button>
                      <button type="button" aria-pressed={timeSlot === 'late'} onClick={() => setTimeSlot('late')}>Seconda serata · dopo le 21</button>
                    </div>
                  </div>
                  <div className="filter-group">
                    <p className="field-heading">Mostra soltanto</p>
                    <div className="filter-choices" role="group" aria-label="Filtri rapidi">
                      <button type="button" aria-pressed={onlyInteresting} onClick={() => setOnlyInteresting(!onlyInteresting)}>Interesse 85+</button>
                      <button type="button" aria-pressed={onlyVO} onClick={() => setOnlyVO(!onlyVO)}>Versione originale (V.O.S.)</button>
                      <button type="button" aria-pressed={onlyRestored} onClick={() => setOnlyRestored(!onlyRestored)}>Restauri e retrospettive</button>
                      <button type="button" aria-pressed={onlyGuestEvents} onClick={() => setOnlyGuestEvents(!onlyGuestEvents)}>Rassegne e ospiti</button>
                    </div>
                  </div>
                  <div className="advanced-fields">
                    <label className="field"><span>Autore / regista</span><select value={selectedDirector} onChange={(e) => setSelectedDirector(e.target.value)}>
                      <option value="all">Tutti gli autori ({availableDirectors.length})</option>
                      {availableDirectors.map((d) => <option key={d.name} value={d.name}>{d.name} ({d.movies.length} film)</option>)}
                    </select></label>
                    <label className="field"><span>Categoria / genere</span><select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
                      <option value="all">Tutte le categorie ({availableCategories.length})</option>
                      {availableCategories.map((c) => <option key={c.name} value={c.name}>{c.name} ({c.count})</option>)}
                    </select></label>
                    <label className="field"><span>Sala cinematografica</span><select value={selectedCinema} onChange={(e) => setSelectedCinema(e.target.value)}>
                      <option value="all">Tutte le sale ({availableCinemas.length})</option>
                      {availableCinemas.map((c) => <option key={c.id} value={c.id}>{c.name} ({c.city})</option>)}
                    </select></label>
                    <label className="field"><span>Ordina per</span><select value={sortBy} onChange={(e) => setSortBy(e.target.value as typeof sortBy)}>
                      <option value="interest">Interesse</option>
                      <option value="rating">Voto della critica</option>
                      <option value="year">Anno di uscita</option>
                      <option value="showtimes">Numero di proiezioni</option>
                    </select></label>
                  </div>
                  <div className="filter-footer"><p>{filteredMovies.length} film trovati{selectedCity !== 'all' ? ' a ' + selectedCity : selectedRegion !== 'all' ? ' in ' + selectedRegion : ' in Italia'}</p><button type="button" className="reset-link" onClick={resetAllFilters}>Azzera tutti i filtri ({activeFiltersCount}) <X size={14} aria-hidden="true" /></button></div>
                </div>
              </details>
              {activeFiltersCount > 0 && (
                <div className="active-filter-line">
                  <span>{activeFiltersCount} {activeFiltersCount === 1 ? 'filtro attivo' : 'filtri attivi'}</span>
                  {selectedRegion !== 'all' && <span>Regione: {selectedRegion}</span>}
                  {selectedCity !== 'all' && <span>Città: {selectedCity}</span>}
                  {selectedDate !== 'all' && <span>Data: {formatDateLabel(selectedDate)}</span>}
                  {selectedDirector !== 'all' && <span>Autore: {selectedDirector}</span>}
                  {selectedCategory !== 'all' && <span>Categoria: {selectedCategory}</span>}
                  {selectedCinema !== 'all' && <span>Sala: {cinemaMap.get(selectedCinema)?.name || selectedCinema}</span>}
                  {timeSlot !== 'all' && <span>Orario: {timeSlot === 'afternoon' ? 'Pomeriggio' : timeSlot === 'evening' ? 'Sera' : 'Seconda serata'}</span>}
                  {onlyInteresting && <span>Interesse 85+</span>}
                  {onlyVO && <span>Versione originale (V.O.S.)</span>}
                  {onlyRestored && <span>Restauri e retrospettive</span>}
                  {onlyGuestEvents && <span>Rassegne e ospiti</span>}
                  {searchQuery.trim() && <span>Ricerca: {searchQuery.trim()}</span>}
                  <button type="button" className="reset-link" onClick={resetAllFilters}>Azzera <X size={13} aria-hidden="true" /></button>
                </div>
              )}
            </section>

            {spotlightMovies.length > 0 && !searchQuery && selectedDirector === 'all' && selectedCategory === 'all' && (
              <section className="spotlight-section" aria-labelledby="spotlight-title">
                <div className="section-heading compact"><div><p className="eyebrow">Dal programma</p><h2 id="spotlight-title">In evidenza</h2></div><p>Tre titoli dal palinsesto{selectedCity !== 'all' ? ' di ' + selectedCity : selectedRegion !== 'all' ? ' di ' + selectedRegion : ' nazionale'}</p></div>
                <p className="scroll-hint spotlight-scroll-hint" aria-hidden="true">Scorri per scoprire tutti i titoli <span>→</span></p>
                <div className="spotlight-grid" role="region" aria-label="Film in evidenza, scorri orizzontalmente" tabIndex={0}>
                  {spotlightMovies.slice(0, 3).map((m, index) => {
                    const firstScreening = m.screenings[0];
                    const cinema = firstScreening ? cinemaMap.get(firstScreening.cinemaId) : null;
                    return (
                      <article className="spotlight-item" key={m.id}>
                        <button type="button" className="spotlight-poster poster-link" onClick={() => setSelectedMovie(m)} aria-label={'Dettagli di ' + m.title}>
                          {m.posterUrl && <img src={m.posterUrl} alt={'Locandina di ' + m.title} loading="lazy" onError={(event) => { event.currentTarget.hidden = true; }} />}
                          <span className={'poster-empty' + (m.posterUrl ? ' poster-fallback' : '')}><Film size={26} aria-hidden="true" /> Locandina non disponibile</span>
                        </button>
                        <div className="spotlight-info">
                          <p className="eyebrow">0{index + 1} / {m.series || 'In programmazione'}</p>
                          <h3><button type="button" onClick={() => setSelectedMovie(m)}>{m.title}</button></h3>
                          <p className="byline">{m.director} · {m.year}</p>
                          <p className="spotlight-description">{m.whyInteresting}</p>
                          <p className="availability-note">{m.cities.join(', ')}{cinema ? ' · ' + cinema.name : ''}</p>
                          <button type="button" className="inline-link" onClick={() => setSelectedMovie(m)}>Orari e dettagli <ChevronRight size={15} aria-hidden="true" /></button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            )}

            <section className="programme-results" aria-labelledby="programme-title">
              <div className="section-heading"><div><p className="eyebrow">Programma / Film</p><h2 id="programme-title">Tutti i film <span className="heading-count">{filteredMovies.length}</span></h2></div><p>{selectedDate === 'all' ? 'Tutte le date' : formatDateLabel(selectedDate)} · {selectedCity !== 'all' ? selectedCity : selectedRegion !== 'all' ? selectedRegion : 'Italia'}</p></div>
              {filteredMovies.length === 0 ? (
                <div className="empty-state"><h3>Nessun film trovato</h3><p>Modifica l'area, il giorno oppure i filtri per consultare le altre proiezioni.</p><button type="button" className="ink-button" onClick={resetAllFilters}>Mostra tutti i film in Italia</button></div>
              ) : (
                <div className="movie-list">
                  {filteredMovies.map((movie) => {
                    const isSaved = savedMovieIds.includes(movie.id);
                    const isDirectorFollowed = followedDirectors.some((d) => movie.director.toLowerCase().includes(d.toLowerCase()));
                    const screeningsByCinema = new Map<string, Screening[]>();
                    movie.filteredScreenings.forEach((s) => { const list = screeningsByCinema.get(s.cinemaId) || []; list.push(s); screeningsByCinema.set(s.cinemaId, list); });
                    return (
                      <article className="movie-entry" key={movie.id}>
                        <button type="button" className="movie-poster poster-link" onClick={() => setSelectedMovie(movie)} aria-label={'Dettagli di ' + movie.title}>
                          {movie.posterUrl && <img src={movie.posterUrl} loading="lazy" alt={'Locandina di ' + movie.title} onError={(event) => { event.currentTarget.hidden = true; }} />}
                          <span className={'poster-empty' + (movie.posterUrl ? ' poster-fallback' : '')}><Film size={27} aria-hidden="true" /> Locandina non disponibile</span>
                        </button>
                        <div className="movie-description">
                          <div className="movie-topline"><span className="eyebrow">{movie.series || (movie.categories.slice(0, 1)[0] || 'Film')}</span><button type="button" className={'save-control' + (isSaved ? ' is-saved' : '')} aria-label={isSaved ? 'Rimuovi ' + movie.title + " dall'agenda" : 'Salva ' + movie.title + " nell'agenda"} aria-pressed={isSaved} title="Salva nella tua agenda" onClick={(e) => toggleSavedMovie(movie.id, e)}><Heart size={18} fill={isSaved ? 'currentColor' : 'none'} aria-hidden="true" /></button></div>
                          <h3><button type="button" className="title-link" onClick={() => setSelectedMovie(movie)}>{movie.title}</button></h3>
                          <div className="movie-credit">
                            <button type="button" className="inline-link" onClick={(e) => { e.stopPropagation(); setSelectedDirector(movie.director.split(',')[0].trim()); }}>{movie.director}</button>
                            <span>{movie.year} · {movie.runtime} min</span>
                            {isDirectorFollowed && <span className="follow-note">Autore seguito</span>}
                          </div>
                          <p className="movie-synopsis">{movie.whyInteresting || movie.synopsis}</p>
                          <div className="movie-tags">
                            {movie.screenings.some((s) => s.isOriginalLanguage) && <span>V.O.S.</span>}
                            {movie.categories.slice(0, 2).map((cat) => <button type="button" key={cat} onClick={(e) => { e.stopPropagation(); setSelectedCategory(cat); }}>{cat}</button>)}
                            <span className="score-note">Interesse {movie.interestScore}/100</span>
                          </div>
                          <div className="city-links"><span>In sala:</span>{movie.cities.slice(0, 4).map((city) => <button type="button" key={city} onClick={(e) => { e.stopPropagation(); handleSelectCity(city); }}>{city}</button>)}{movie.cities.length > 4 && <span>+{movie.cities.length - 4} altre città</span>}</div>
                        </div>
                        <div className="screening-column">
                          <div className="screening-heading"><strong>Proiezioni</strong><span>{screeningsByCinema.size} {screeningsByCinema.size === 1 ? 'sala' : 'sale'}</span></div>
                          {Array.from(screeningsByCinema.entries()).slice(0, 3).map(([cinemaId, shows]) => {
                            const cinema = cinemaMap.get(cinemaId);
                            const cityName = shows[0]?.city || cinema?.city;
                            return (
                              <div className="screening-group" key={cinemaId}>
                                <p className="screening-cinema">{cinema?.name || cinemaId}<small>{cityName}</small></p>
                                <div className="showtime-links">
                                  {shows.slice(0, 4).map((s) => (
                                    <a key={s.id} href={s.bookingUrl} target="_blank" rel="noopener noreferrer" title={formatDateLabel(s.date) + ' - ' + s.hall + ' (' + s.city + ')'} className="showtime-link">
                                      {selectedDate === 'all' && <small>{s.date.slice(8, 10)}/{s.date.slice(5, 7)}</small>}
                                      <strong>{s.time}</strong>{s.isOriginalLanguage && <em>V.O.</em>}
                                    </a>
                                  ))}
                                  {shows.length > 4 && <span className="showtime-extra">+{shows.length - 4} altri</span>}
                                </div>
                              </div>
                            );
                          })}
                          <button type="button" className="inline-link all-showtimes" onClick={() => setSelectedMovie(movie)}>Tutti gli spettacoli <ChevronRight size={15} aria-hidden="true" /></button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          </>
        )}

        {activeTab === 'authors' && (
          <section className="directory-section">
            <div className="section-heading"><div><p className="eyebrow">Indice / Autori</p><h2>Registi in programmazione <span className="heading-count">{availableDirectors.length}</span></h2></div><p>Segui un autore o scopri i suoi film in sala.</p></div>
            <div className="directory-grid">
              {availableDirectors.map((dir) => {
                const isFollowed = followedDirectors.includes(dir.name);
                return (
                  <article className="directory-item" key={dir.name}>
                    <div className="directory-top"><div><p className="eyebrow">Autore · {dir.movies.length} {dir.movies.length === 1 ? 'film' : 'film'}</p><h3>{dir.name}</h3></div><button type="button" className="follow-button" aria-pressed={isFollowed} onClick={() => toggleFollowDirector(dir.name)}>{isFollowed ? 'Seguito ✓' : '+ Segui'}</button></div>
                    <div className="directory-films">{dir.movies.map((m) => <div key={m.id} className="directory-film"><button type="button" onClick={() => setSelectedMovie(m)}>{m.title}</button><span>{m.cities.join(', ')} · {m.screenings.length} orari</span></div>)}</div>
                    <button type="button" className="inline-link directory-footer" onClick={() => { setSelectedDirector(dir.name); setActiveTab('discover'); }}>Vedi il programma di {dir.name} <ChevronRight size={15} aria-hidden="true" /></button>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {activeTab === 'cinemas' && (
          <section className="directory-section">
            <div className="section-heading"><div><p className="eyebrow">Indice / Sale</p><h2>Cinema e sale <span className="heading-count">{availableCinemas.length}</span></h2></div><p>{selectedCity !== 'all' ? 'Sale attive a ' + selectedCity : selectedRegion !== 'all' ? 'Sale attive in ' + selectedRegion : data.cinemas.length + ' sale in ' + data.cities.length + ' comuni'}</p></div>
            <div className="cinema-controls">
              <div className="filter-choices" role="group" aria-label="Tipologia di sala">
                <button type="button" aria-pressed={cinemaTypeFilter === 'all'} onClick={() => setCinemaTypeFilter('all')}>Tutte ({availableCinemas.length})</button>
                <button type="button" aria-pressed={cinemaTypeFilter === 'essai'} onClick={() => setCinemaTypeFilter('essai')}>D'essai / cultura ({availableCinemas.filter((c) => c.isEssai).length})</button>
                <button type="button" aria-pressed={cinemaTypeFilter === 'multisala'} onClick={() => setCinemaTypeFilter('multisala')}>Multisala ({availableCinemas.filter((c) => !c.isEssai).length})</button>
              </div>
              <label className="search-field cinema-search"><Search size={16} aria-hidden="true" /><span className="sr-only">Cerca sale per nome, indirizzo o circuito</span><input type="search" value={cinemaSearchQuery} onChange={(e) => setCinemaSearchQuery(e.target.value)} placeholder="Nome, indirizzo, circuito…" />{cinemaSearchQuery && <button type="button" aria-label="Cancella ricerca sala" onClick={() => setCinemaSearchQuery('')}><X size={15} /></button>}</label>
            </div>
            <div className="directory-grid cinemas-grid">
              {availableCinemas.filter((cinema) => {
                if (cinemaTypeFilter === 'essai' && !cinema.isEssai) return false;
                if (cinemaTypeFilter === 'multisala' && cinema.isEssai) return false;
                if (!cinemaSearchQuery.trim()) return true;
                const q = cinemaSearchQuery.toLowerCase().trim();
                const hay = (cinema.name + ' ' + cinema.city + ' ' + (cinema.province || '') + ' ' + cinema.region + ' ' + cinema.neighborhood + ' ' + cinema.circuit + ' ' + cinema.address).toLowerCase();
                return hay.includes(q);
              }).map((cinema) => {
                const moviesInCinema = data.movies.filter((m) => m.screenings.some((s) => s.cinemaId === cinema.id));
                return (
                  <article className="directory-item cinema-entry" key={cinema.id}>
                    <p className="eyebrow">{cinema.isEssai ? "Cinema d'essai / cultura" : 'Multisala'}{cinema.isRegionalCapital ? ' · Capoluogo regionale' : cinema.isProvincialCapital ? ' · Capoluogo provinciale' : ''}</p>
                    <h3>{cinema.name}</h3>
                    <p className="cinema-location">{cinema.city}{cinema.province ? ' (' + cinema.province + ')' : ''} · {cinema.region}</p>
                    <p className="cinema-address">{cinema.address}<br />{cinema.neighborhood} · {cinema.circuit}</p>
                    {moviesInCinema.length > 0 && <div className="cinema-lineup"><p className="field-heading">In programma · {moviesInCinema.length} film</p>{moviesInCinema.slice(0, 4).map((m) => <button type="button" key={m.id} onClick={() => setSelectedMovie(m)}>{m.title}</button>)}</div>}
                    <div className="cinema-footer">
                      <button type="button" className="inline-link" onClick={() => { handleSelectCity(cinema.city); setSelectedCinema(cinema.id); setActiveTab('discover'); }}>Vedi programmazione <ChevronRight size={15} aria-hidden="true" /></button>
                      {cinema.website && <a href={cinema.website} target="_blank" rel="noopener noreferrer" aria-label={'Sito web di ' + cinema.name} title="Sito del cinema"><ExternalLink size={17} /></a>}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {activeTab === 'saved' && (
          <section className="agenda-section">
            <div className="section-heading"><div><p className="eyebrow">Raccolta personale / Agenda</p><h2>Da vedere e da seguire</h2></div><p>I film che hai salvato e gli autori che segui.</p></div>
            <section className="agenda-group" aria-labelledby="saved-title">
              <div className="section-inline-heading"><h3 id="saved-title">Film salvati <span className="heading-count">{savedMovieIds.length}</span></h3></div>
              {savedMovieIds.length === 0 ? <div className="empty-state"><p>Non hai ancora salvato film. Usa il cuore accanto a un titolo per aggiungerlo qui.</p></div> : <div className="agenda-list">{data.movies.filter((m) => savedMovieIds.includes(m.id)).map((m) => (
                <article className="agenda-item" key={m.id}>
                  <button type="button" className="agenda-poster poster-link" onClick={() => setSelectedMovie(m)} aria-label={'Dettagli di ' + m.title}>
                    {m.posterUrl && <img loading="lazy" src={m.posterUrl} alt={'Locandina di ' + m.title} onError={(event) => { event.currentTarget.hidden = true; }} />}
                    <span className={'poster-empty' + (m.posterUrl ? ' poster-fallback' : '')}><Film size={19} aria-hidden="true" /> Locandina non disponibile</span>
                  </button>
                  <div><h4><button type="button" onClick={() => setSelectedMovie(m)}>{m.title}</button></h4><p>{m.director}</p><small>{m.cities.join(', ')} · {m.screenings.length} proiezioni</small></div>
                  <button type="button" className="save-control is-saved" aria-label={'Rimuovi ' + m.title + " dall'agenda"} onClick={(e) => toggleSavedMovie(m.id, e)}><X size={18} /></button>
                </article>
              ))}</div>}
            </section>
            <section className="agenda-group" aria-labelledby="followed-title">
              <div className="section-inline-heading"><h3 id="followed-title">Autori seguiti <span className="heading-count">{followedDirectors.length}</span></h3></div>
              <div className="followed-list">{followedDirectors.map((d) => <span key={d}>{d}<button type="button" aria-label={'Non seguire più ' + d} onClick={() => toggleFollowDirector(d)}><X size={14} /></button></span>)}</div>
              <div className="directory-grid followed-movies">{data.movies.filter((m) => followedDirectors.some((d) => m.director.toLowerCase().includes(d.toLowerCase()))).map((m) => (
                <article className="directory-item" key={m.id}><p className="eyebrow">Autore seguito · {m.director}</p><h3><button type="button" onClick={() => setSelectedMovie(m)}>{m.title}</button></h3><p className="movie-synopsis">{m.whyInteresting}</p><p className="availability-note">In sala a {m.cities.join(', ')}</p></article>
              ))}</div>
            </section>
          </section>
        )}
      </main>

      {selectedMovie && (
        <div className="modal-scrim" onMouseDown={(e) => { if (e.target === e.currentTarget) setSelectedMovie(null); }}>
          <div ref={dialogRef} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="detail-title" className="film-dialog">
            <div className="dialog-topbar"><span className="eyebrow">Scheda film / Programmazione</span><button type="button" className="dialog-close" onClick={() => setSelectedMovie(null)} aria-label="Chiudi i dettagli del film"><X size={23} /></button></div>
            <div className="dialog-content">
              <div className="dialog-film-intro">
                <div className="dialog-poster poster-link" aria-label={'Locandina di ' + selectedMovie.title}>
                  {selectedMovie.posterUrl && <img src={selectedMovie.posterUrl} alt={'Locandina di ' + selectedMovie.title} onError={(event) => { event.currentTarget.hidden = true; }} />}
                  <span className={'poster-empty' + (selectedMovie.posterUrl ? ' poster-fallback' : '')}><Film size={21} aria-hidden="true" /> Locandina non disponibile</span>
                </div>
                <div>
                  <p className="eyebrow">{selectedMovie.series || 'In programmazione'}</p>
                  <h2 id="detail-title">{selectedMovie.title}</h2>
                  <p className="movie-credit-line">{selectedMovie.director} · {selectedMovie.year} · {selectedMovie.runtime} min</p>
                  <p className="dialog-original">Titolo originale: {selectedMovie.originalTitle} · {selectedMovie.country}</p>
                  <div className="dialog-metrics"><span>Interesse {selectedMovie.interestScore}/100</span><span>Critica {selectedMovie.rating}/10</span></div>
                  <button type="button" className="inline-link" aria-pressed={followedDirectors.includes(selectedMovie.director)} onClick={() => toggleFollowDirector(selectedMovie.director)}>{followedDirectors.includes(selectedMovie.director) ? 'Autore seguito ✓' : '+ Segui questo autore'}</button>
                </div>
              </div>
              <div className="dialog-body">
                <p className="field-heading">Perché vederlo</p><p>{selectedMovie.whyInteresting}</p>
                <p className="dialog-synopsis">{selectedMovie.synopsis}</p>
                {selectedMovie.awards.length > 0 && <div className="dialog-awards">{selectedMovie.awards.map((award) => <span key={award}>{award}</span>)}</div>}
                <div className="dialog-cities"><span>Disponibile a</span>{selectedMovie.cities.map((city) => <button type="button" key={city} onClick={() => { handleSelectCity(city); setSelectedMovie(null); }}>{city}</button>)}</div>
                {selectedMovie.trailerUrl && <a className="outline-link" href={selectedMovie.trailerUrl} target="_blank" rel="noopener noreferrer"><Play size={16} aria-hidden="true" /> Guarda il trailer ufficiale <ExternalLink size={15} aria-hidden="true" /></a>}
                <div className="dialog-schedule">
                  <div className="section-heading compact"><div><p className="eyebrow">Calendario / Prenotazioni</p><h3>Tutti gli spettacoli <span className="heading-count">{selectedMovie.screenings.length}</span></h3></div></div>
                  {Array.from(new Set(selectedMovie.screenings.map((s) => s.city))).map((city) => {
                    const cityScreenings = selectedMovie.screenings.filter((s) => s.city === city);
                    return <section key={city} className="dialog-city-group"><h4>{city} <span>{cityScreenings.length} {cityScreenings.length === 1 ? 'proiezione' : 'proiezioni'}</span></h4>{cityScreenings.map((s) => {
                      const cinema = cinemaMap.get(s.cinemaId);
                      return <div className="dialog-show" key={s.id}>
                        <div><strong>{formatDateLabel(s.date)} · {s.time}</strong><p>{cinema?.name || s.cinemaName || s.cinemaId} · {s.hall}</p>{(s.isOriginalLanguage || s.specialEvent) && <small>{s.isOriginalLanguage ? 'V.O.S. ' : ''}{s.specialEvent}</small>}</div>
                        <a href={s.bookingUrl} target="_blank" rel="noopener noreferrer" className="ticket-link">Biglietti <ExternalLink size={14} aria-hidden="true" /></a>
                      </div>;
                    })}</section>;
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <nav className="bottom-nav" aria-label="Navigazione mobile">
        <button type="button" aria-current={activeTab === 'discover' ? 'page' : undefined} onClick={() => setActiveTab('discover')}><Film size={19} aria-hidden="true" /><span>Film</span></button>
        <button type="button" aria-current={activeTab === 'authors' ? 'page' : undefined} onClick={() => setActiveTab('authors')}><UserCheck size={19} aria-hidden="true" /><span>Autori</span></button>
        <button type="button" aria-current={activeTab === 'cinemas' ? 'page' : undefined} onClick={() => setActiveTab('cinemas')}><Building2 size={19} aria-hidden="true" /><span>Sale</span></button>
        <button type="button" aria-current={activeTab === 'saved' ? 'page' : undefined} onClick={() => setActiveTab('saved')}><Bookmark size={19} aria-hidden="true" /><span>Agenda <span className="nav-count">{savedMovieIds.length}</span></span></button>
      </nav>
    </div>
  );
}

export default App;
