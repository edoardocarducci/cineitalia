import React, { useState, useMemo, useEffect } from 'react';
import {
  Film,
  Sparkles,
  UserCheck,
  MapPin,
  Calendar,
  Clock,
  Subtitles,
  Award,
  Search,
  Heart,
  ExternalLink,
  Play,
  SlidersHorizontal,
  X,
  Compass,
  Bookmark,
  ChevronRight,
  Mic,
  RefreshCw,
  Building2,
  Globe,
  Sun,
  Sunset,
  Moon,
  Crown,
  Landmark,
  ChevronDown,
  Check,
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

  // Film in Evidenza (contestualizzati alla regione/città se selezionata)
  const spotlightMovies = useMemo(() => {
    const source = filteredMovies.length >= 3 ? filteredMovies : data.movies;
    return source.filter((m) => m.interestScore >= 88).slice(0, 3);
  }, [filteredMovies, data.movies]);

  return (
    <div
      className={`min-h-screen bg-[#09090d] text-zinc-100 pb-24 ${
        isMobileMode ? 'max-w-[460px] mx-auto border-x border-zinc-800/90 shadow-2xl' : ''
      }`}
    >
      {/* Top Header & Navigation (Snello, Fisso in alto, senza elementi tagliati) */}
      <header className="sticky top-0 z-30 backdrop-blur-xl bg-[#09090d]/90 border-b border-zinc-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center justify-between gap-3">
            <div
              onClick={() => {
                setActiveTab('discover');
                resetAllFilters();
              }}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 via-rose-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-amber-500/20 group-hover:scale-105 transition flex-shrink-0">
                <Film className="w-5 h-5 text-zinc-950 stroke-[2.5]" />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-white">
                    CineItalia
                  </h1>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleLiveRefresh();
                    }}
                    disabled={isRefreshing}
                    title="Riesegui lo scraping live dai cinema di tutta Italia"
                    className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-500/15 hover:bg-amber-500/25 text-amber-400 border border-amber-500/30 flex items-center gap-1.5 transition"
                  >
                    <RefreshCw className={`w-3 h-3 ${isRefreshing ? 'animate-spin' : ''}`} />
                    {isRefreshing ? 'Aggiornamento...' : 'Live Italia'}
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsMobileMode(!isMobileMode);
                    }}
                    title="Passa tra la versione PC (Desktop) e la versione Telefono (App Mobile)"
                    className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border transition flex items-center gap-1 ${
                      isMobileMode
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                        : 'bg-zinc-900 text-zinc-300 border-zinc-700 hover:border-amber-500/50'
                    }`}
                  >
                    <span>{isMobileMode ? '📱 App Telefono' : '💻 Vista PC'}</span>
                  </button>
                </div>
                <p className="text-xs text-zinc-400 hidden sm:block">
                  Cinema d&apos;autore, rassegne, restauri 4K e film in V.O.S. in tutte le 20 regioni
                </p>
              </div>
            </div>

            {/* Mobile Stats Pill */}
            <div className="flex lg:hidden items-center gap-1.5 text-xs text-zinc-400 bg-zinc-900/90 px-2.5 py-1.5 rounded-lg border border-zinc-800 flex-shrink-0">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{filteredMovies.length} film</span>
            </div>
          </div>

          {/* Search Bar & Navigation Tabs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 flex-1 lg:max-w-3xl lg:justify-end">
            <div className="relative flex-1 min-w-[220px]">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (activeTab !== 'discover') setActiveTab('discover');
                }}
                placeholder="Cerca film, regista (es. Corman, Lang), città, sala..."
                className="w-full pl-10 pr-9 py-2 bg-zinc-900/90 border border-zinc-800 focus:border-amber-500/70 rounded-xl text-xs sm:text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none transition"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Navigation Tabs (visibili su tutti gli schermi, ben compatti) */}
            <nav className="flex items-center bg-zinc-900/90 p-1 rounded-xl border border-zinc-800 flex-shrink-0 justify-between sm:justify-start">
              <button
                onClick={() => setActiveTab('discover')}
                className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-medium transition flex items-center gap-1.5 ${
                  activeTab === 'discover'
                    ? 'bg-amber-500 text-zinc-950 font-semibold'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Compass className="w-3.5 h-3.5" />
                <span>Palinsesto</span>
              </button>
              <button
                onClick={() => setActiveTab('authors')}
                className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-medium transition flex items-center gap-1.5 ${
                  activeTab === 'authors'
                    ? 'bg-amber-500 text-zinc-950 font-semibold'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <UserCheck className="w-3.5 h-3.5" />
                <span>Autori ({availableDirectors.length})</span>
              </button>
              <button
                onClick={() => setActiveTab('cinemas')}
                className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-medium transition flex items-center gap-1.5 ${
                  activeTab === 'cinemas'
                    ? 'bg-amber-500 text-zinc-950 font-semibold'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Building2 className="w-3.5 h-3.5" />
                <span>Sale ({availableCinemas.length})</span>
              </button>
              <button
                onClick={() => setActiveTab('saved')}
                className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-medium transition flex items-center gap-1.5 ${
                  activeTab === 'saved'
                    ? 'bg-amber-500 text-zinc-950 font-semibold'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" />
                <span>Agenda ({savedMovieIds.length})</span>
              </button>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-5">
        {/* PANNELLO GEOGRAFICO UNIFICATO (Zero elementi tagliati a destra grazie a flex-wrap) */}
        {activeTab !== 'saved' && (
          <section className="bg-[#111119] border border-zinc-800/90 rounded-2xl p-4 mb-6 shadow-lg space-y-3.5">
            {/* Step 1: Selezione Regione (Tutte le 20 Regioni con flex-wrap, mai tagliate) */}
            <div>
              <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-amber-400" />
                  1. Scegli la Regione ({availableRegions.length} Regioni):
                </span>
                {(selectedRegion !== 'all' || selectedCity !== 'all') && (
                  <button
                    onClick={() => {
                      setSelectedRegion('all');
                      setSelectedCity('all');
                      setCityQuickSearch('');
                      setSelectedCinema('all');
                      setSelectedNeighborhood('all');
                    }}
                    className="text-[11px] text-amber-400 hover:text-amber-300 font-semibold flex items-center gap-1"
                  >
                    <X className="w-3 h-3" />
                    Torna a Tutta Italia
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  onClick={() => {
                    setSelectedRegion('all');
                    setSelectedCity('all');
                    setCityQuickSearch('');
                    setSelectedCinema('all');
                    setSelectedNeighborhood('all');
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition border flex items-center gap-1.5 ${
                    selectedRegion === 'all'
                      ? 'bg-amber-500 text-zinc-950 border-amber-400 shadow-sm'
                      : 'bg-zinc-900/90 text-zinc-300 hover:bg-zinc-800 border-zinc-800'
                  }`}
                >
                  <span>🇮🇹 Tutta Italia</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                      selectedRegion === 'all'
                        ? 'bg-zinc-950/20 text-zinc-950 font-bold'
                        : 'bg-zinc-800 text-zinc-400'
                    }`}
                  >
                    {data.cinemas.length}
                  </span>
                </button>

                {availableRegions.map((reg) => {
                  const isSelected = selectedRegion.toLowerCase() === reg.name.toLowerCase();
                  return (
                    <button
                      key={reg.id}
                      onClick={() => {
                        setSelectedRegion(reg.name);
                        setSelectedCity('all');
                        setCityQuickSearch('');
                        setSelectedCinema('all');
                        setSelectedNeighborhood('all');
                      }}
                      className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold transition border flex items-center gap-1.5 ${
                        isSelected
                          ? 'bg-amber-500 text-zinc-950 border-amber-400 shadow-sm font-bold'
                          : 'bg-zinc-900/80 text-zinc-300 hover:bg-zinc-800 border-zinc-800'
                      }`}
                    >
                      <span>{reg.name}</span>
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                          isSelected
                            ? 'bg-zinc-950/20 text-zinc-950 font-bold'
                            : 'bg-zinc-800 text-zinc-400'
                        }`}
                      >
                        {reg.cinemaCount}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Selezione Città, Capoluoghi e Province (flex-wrap, zero tagli a destra) */}
            <div className="pt-3 border-t border-zinc-800/70">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-bold uppercase tracking-wider text-zinc-300 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-amber-400" />
                    {selectedRegion === 'all'
                      ? '2. Capoluoghi e Città d’Italia:'
                      : `2. Città e Province in ${selectedRegion} (${availableCitiesForRegion.length}):`}
                  </span>
                  <span className="text-[11px] text-zinc-500 hidden md:inline">
                    (👑 Capoluogo di Regione • 🏛️ Capoluogo di Provincia • Cifra = numero sale)
                  </span>
                </div>

                {/* Ricerca rapida comune + pulsante espandi quando si è su Tutta Italia */}
                <div className="flex items-center gap-2">
                  <div className="relative w-48 sm:w-56">
                    <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={cityQuickSearch}
                      onChange={(e) => setCityQuickSearch(e.target.value)}
                      placeholder="Filtra città o provincia..."
                      className="w-full pl-8 pr-7 py-1 bg-zinc-900 border border-zinc-800 focus:border-amber-500 rounded-lg text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none"
                    />
                    {cityQuickSearch && (
                      <button
                        onClick={() => setCityQuickSearch('')}
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    )}
                  </div>

                  {selectedRegion === 'all' && !cityQuickSearch && (
                    <button
                      onClick={() => setShowAllNationalCities(!showAllNationalCities)}
                      className="px-2.5 py-1 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-amber-400 border border-zinc-800 text-xs font-semibold flex items-center gap-1 flex-shrink-0 transition"
                    >
                      <span>
                        {showAllNationalCities
                          ? 'Mostra solo Capoluoghi (20)'
                          : `Mostra tutti i Comuni (${availableCitiesForRegion.length})`}
                      </span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform ${
                          showAllNationalCities ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  onClick={() => handleSelectCity('all')}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition border ${
                    selectedCity === 'all'
                      ? 'bg-zinc-100 text-zinc-950 border-white font-bold shadow-sm'
                      : 'bg-zinc-900/80 text-zinc-300 hover:bg-zinc-800 border-zinc-800'
                  }`}
                >
                  {selectedRegion === 'all'
                    ? `Tutti i Comuni (${availableCitiesForRegion.length})`
                    : `Tutte in ${selectedRegion} (${availableCitiesForRegion.length})`}
                </button>

                {displayedCitiesInGeoBar.map((city) => {
                  const isSelected = selectedCity.toLowerCase() === city.name.toLowerCase();
                  return (
                    <button
                      key={city.name}
                      onClick={() => handleSelectCity(city.name)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-medium transition border flex items-center gap-1.5 ${
                        isSelected
                          ? 'bg-amber-500 text-zinc-950 border-amber-400 font-bold shadow-sm'
                          : 'bg-zinc-900/70 text-zinc-200 hover:bg-zinc-800 border-zinc-800'
                      }`}
                      title={`${city.name} (${city.region}) - ${city.cinemaCount} sale, ${city.screeningCount} spettacoli`}
                    >
                      {city.isRegionalCapital ? (
                        <Crown
                          className={`w-3 h-3 ${
                            isSelected ? 'text-zinc-950' : 'text-amber-400'
                          } flex-shrink-0`}
                        />
                      ) : city.isProvincialCapital ? (
                        <Landmark
                          className={`w-3 h-3 ${
                            isSelected ? 'text-zinc-950' : 'text-sky-400'
                          } flex-shrink-0`}
                        />
                      ) : null}
                      <span>{city.name}</span>
                      <span
                        className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                          isSelected
                            ? 'bg-zinc-950/20 text-zinc-950 font-bold'
                            : 'bg-zinc-800 text-zinc-400'
                        }`}
                      >
                        {city.cinemaCount}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* TAB 1: PALINSESTO & SCOPERTA */}
        {activeTab === 'discover' && (
          <>
            {/* Spotlight Carousel: I Film e le Rassegne più interessanti */}
            {spotlightMovies.length > 0 && !searchQuery && selectedDirector === 'all' && selectedCategory === 'all' && (
              <section className="mb-6">
                <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-amber-400" />
                    <h2 className="text-base sm:text-lg font-bold text-white">
                      Da non perdere al cinema{' '}
                      {selectedCity !== 'all'
                        ? `a ${selectedCity}`
                        : selectedRegion !== 'all'
                        ? `in ${selectedRegion}`
                        : 'in Italia'}{' '}
                      questa settimana
                    </h2>
                  </div>
                  <span className="text-xs text-zinc-400 hidden sm:inline">
                    Selezionati per rilevanza d&apos;autore, restauri 4K, rarità ed eventi in sala
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {spotlightMovies.slice(0, 3).map((m) => {
                    const firstScreening = m.screenings[0];
                    const cinema = firstScreening ? cinemaMap.get(firstScreening.cinemaId) : null;
                    return (
                      <div
                        key={m.id}
                        onClick={() => setSelectedMovie(m)}
                        className="group relative rounded-2xl overflow-hidden bg-gradient-to-br from-zinc-900 via-zinc-900/95 to-zinc-950 border border-amber-500/30 hover:border-amber-400 transition cursor-pointer flex flex-col justify-between p-4 shadow-lg"
                      >
                        <div className="flex gap-4">
                          {m.posterUrl ? (
                            <img
                              src={m.posterUrl}
                              alt={m.title}
                              className="w-20 h-28 object-cover rounded-xl flex-shrink-0 bg-zinc-800 border border-zinc-700/60 group-hover:scale-[1.03] transition"
                            />
                          ) : (
                            <div className="w-20 h-28 rounded-xl bg-zinc-800 flex items-center justify-center flex-shrink-0 border border-zinc-700">
                              <Film className="w-8 h-8 text-zinc-600" />
                            </div>
                          )}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1.5 flex-wrap mb-1.5">
                              <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-md bg-amber-500 text-zinc-950">
                                ★ {m.interestScore}/100 Interesse
                              </span>
                              {m.series && (
                                <span className="px-2 py-0.5 text-[10px] font-medium rounded-md bg-rose-500/20 text-rose-300 border border-rose-500/30 truncate">
                                  {m.series}
                                </span>
                              )}
                            </div>
                            <h3 className="font-bold text-white text-base leading-snug group-hover:text-amber-400 transition line-clamp-2">
                              {m.title}
                            </h3>
                            <p className="text-xs text-amber-300/90 font-medium mt-0.5">
                              Regia di {m.director} ({m.year})
                            </p>
                            <p className="text-xs text-zinc-400 mt-1.5 line-clamp-2">
                              {m.whyInteresting}
                            </p>
                          </div>
                        </div>

                        <div className="mt-3 pt-2.5 border-t border-zinc-800/80 flex items-center justify-between text-xs">
                          <span className="text-zinc-300 flex items-center gap-1.5 truncate">
                            <MapPin className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                            {m.cities.join(', ')} • {cinema?.name || 'Sale Nazionali'}
                          </span>
                          <span className="text-amber-400 font-semibold flex items-center gap-1 flex-shrink-0">
                            {m.screenings.length} {m.screenings.length === 1 ? 'spettacolo' : 'orari'}
                            <ChevronRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Pannello Filtri Temporali e Tematici (Zero ridondanze, zero elementi tagliati) */}
            <section className="bg-[#12121a] border border-zinc-800/90 rounded-2xl p-4 mb-6 shadow-xl">
              {/* Sezione Filtri Temporali: Data (Quando) & Fascia Oraria con flex-wrap (mai tagliati a destra) */}
              <div className="pb-3.5 border-b border-zinc-800/80 space-y-3">
                {/* Riga 1: Giorni della settimana (Quando) */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-xs font-bold uppercase tracking-wider text-zinc-300 flex items-center gap-1.5 mr-1">
                    <Calendar className="w-3.5 h-3.5 text-amber-400" />
                    Quando:
                  </span>
                  <button
                    onClick={() => setSelectedDate('all')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition border ${
                      selectedDate === 'all'
                        ? 'bg-amber-500 text-zinc-950 border-amber-400 font-bold shadow-sm'
                        : 'bg-zinc-900 text-zinc-300 hover:bg-zinc-800 border-zinc-800'
                    }`}
                  >
                    Tutti i giorni
                  </button>
                  {availableDates.map((d) => (
                    <button
                      key={d}
                      onClick={() => setSelectedDate(d)}
                      className={`px-2.5 py-1.5 rounded-xl text-xs font-medium transition border ${
                        selectedDate === d
                          ? 'bg-amber-500 text-zinc-950 border-amber-400 font-bold shadow-sm'
                          : 'bg-zinc-900 text-zinc-300 hover:bg-zinc-800 border-zinc-800'
                      }`}
                    >
                      {formatDateLabel(d)}
                    </button>
                  ))}
                </div>

                {/* Riga 2: Fascia Oraria + Filtri Rapidi combinati in layout fluido flex-wrap */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-zinc-800/50">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-xs font-bold uppercase tracking-wider text-zinc-300 flex items-center gap-1.5 mr-1">
                      <Clock className="w-3.5 h-3.5 text-amber-400" />
                      Orario:
                    </span>
                    <button
                      onClick={() => setTimeSlot('all')}
                      className={`px-3 py-1.5 rounded-xl text-xs font-medium transition flex items-center gap-1.5 border ${
                        timeSlot === 'all'
                          ? 'bg-amber-500 text-zinc-950 border-amber-400 font-bold shadow-sm'
                          : 'bg-zinc-900 text-zinc-300 hover:bg-zinc-800 border-zinc-800'
                      }`}
                    >
                      <Clock className="w-3.5 h-3.5 flex-shrink-0" />
                      <span>Tutte le ore</span>
                    </button>

                    <button
                      onClick={() => setTimeSlot('afternoon')}
                      className={`px-3 py-1.5 rounded-xl text-xs font-medium transition flex items-center gap-1.5 border ${
                        timeSlot === 'afternoon'
                          ? 'bg-amber-500 text-zinc-950 border-amber-400 font-bold shadow-sm'
                          : 'bg-zinc-900/90 text-zinc-300 hover:bg-zinc-800 border-zinc-800'
                      }`}
                    >
                      <Sun
                        className={`w-3.5 h-3.5 flex-shrink-0 ${
                          timeSlot === 'afternoon' ? 'text-zinc-950' : 'text-amber-400'
                        }`}
                      />
                      <span>Pomeriggio (&lt; 18:00)</span>
                    </button>

                    <button
                      onClick={() => setTimeSlot('evening')}
                      className={`px-3 py-1.5 rounded-xl text-xs font-medium transition flex items-center gap-1.5 border ${
                        timeSlot === 'evening'
                          ? 'bg-amber-500 text-zinc-950 border-amber-400 font-bold shadow-sm'
                          : 'bg-zinc-900/90 text-zinc-300 hover:bg-zinc-800 border-zinc-800'
                      }`}
                    >
                      <Sunset
                        className={`w-3.5 h-3.5 flex-shrink-0 ${
                          timeSlot === 'evening' ? 'text-zinc-950' : 'text-rose-400'
                        }`}
                      />
                      <span>Sera (18:00 - 21:00)</span>
                    </button>

                    <button
                      onClick={() => setTimeSlot('late')}
                      className={`px-3 py-1.5 rounded-xl text-xs font-medium transition flex items-center gap-1.5 border ${
                        timeSlot === 'late'
                          ? 'bg-amber-500 text-zinc-950 border-amber-400 font-bold shadow-sm'
                          : 'bg-zinc-900/90 text-zinc-300 hover:bg-zinc-800 border-zinc-800'
                      }`}
                    >
                      <Moon
                        className={`w-3.5 h-3.5 flex-shrink-0 ${
                          timeSlot === 'late' ? 'text-zinc-950' : 'text-indigo-400'
                        }`}
                      />
                      <span>Seconda Serata (&gt; 21:00)</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Riga 2: Quick Toggles (Filtri Rapidi per tipologia di evento) */}
              <div className="flex flex-wrap items-center gap-2 py-3 border-b border-zinc-800/80">
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-300 flex items-center gap-1.5 mr-1">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-amber-400" />
                  Filtri Rapidi:
                </span>

                <button
                  onClick={() => setOnlyInteresting(!onlyInteresting)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition flex items-center gap-1.5 border ${
                    onlyInteresting
                      ? 'bg-amber-500/20 text-amber-300 border-amber-400 shadow-sm'
                      : 'bg-zinc-900 text-zinc-300 border-zinc-800 hover:border-zinc-700'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  Solo i più interessanti (Score 85+)
                </button>

                <button
                  onClick={() => setOnlyVO(!onlyVO)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition flex items-center gap-1.5 border ${
                    onlyVO
                      ? 'bg-sky-500/20 text-sky-300 border-sky-400 shadow-sm'
                      : 'bg-zinc-900 text-zinc-300 border-zinc-800 hover:border-zinc-700'
                  }`}
                >
                  <Subtitles className="w-3.5 h-3.5 text-sky-400" />
                  Lingua Originale (V.O.S.)
                </button>

                <button
                  onClick={() => setOnlyRestored(!onlyRestored)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition flex items-center gap-1.5 border ${
                    onlyRestored
                      ? 'bg-purple-500/20 text-purple-300 border-purple-400 shadow-sm'
                      : 'bg-zinc-900 text-zinc-300 border-zinc-800 hover:border-zinc-700'
                  }`}
                >
                  <Award className="w-3.5 h-3.5 text-purple-400" />
                  Classici Restaurati & Retrospettive
                </button>

                <button
                  onClick={() => setOnlyGuestEvents(!onlyGuestEvents)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition flex items-center gap-1.5 border ${
                    onlyGuestEvents
                      ? 'bg-rose-500/20 text-rose-300 border-rose-400 shadow-sm'
                      : 'bg-zinc-900 text-zinc-300 border-zinc-800 hover:border-zinc-700'
                  }`}
                >
                  <Mic className="w-3.5 h-3.5 text-rose-400" />
                  Rassegne & Ospiti in Sala
                </button>
              </div>

              {/* Riga 3: 4 Selettori Tematici Spaziosi (Senza duplicare Regione e Città!) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-3">
                {/* Selettore Autore / Regista */}
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-zinc-400 font-semibold mb-1">
                    🎥 Autore / Regista
                  </label>
                  <select
                    value={selectedDirector}
                    onChange={(e) => setSelectedDirector(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-100 focus:outline-none focus:border-amber-500"
                  >
                    <option value="all">Tutti gli Autori ({availableDirectors.length})</option>
                    {availableDirectors.map((d) => (
                      <option key={d.name} value={d.name}>
                        {d.name} ({d.movies.length} film)
                      </option>
                    ))}
                  </select>
                </div>

                {/* Selettore Categoria / Genere */}
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-zinc-400 font-semibold mb-1">
                    🎭 Categoria / Genere
                  </label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-100 focus:outline-none focus:border-amber-500"
                  >
                    <option value="all">Tutte le Categorie ({availableCategories.length})</option>
                    {availableCategories.map((c) => (
                      <option key={c.name} value={c.name}>
                        {c.name} ({c.count})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Selettore Sala / Cinema */}
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-zinc-400 font-semibold mb-1">
                    🏛️ Sala Cinematografica
                  </label>
                  <select
                    value={selectedCinema}
                    onChange={(e) => setSelectedCinema(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-100 focus:outline-none focus:border-amber-500"
                  >
                    <option value="all">Tutte le Sale nell&apos;area ({availableCinemas.length})</option>
                    {availableCinemas.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name} ({c.city})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Ordinamento */}
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-zinc-400 font-semibold mb-1">
                    ⚡ Ordina per
                  </label>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-amber-300 font-semibold focus:outline-none focus:border-amber-500"
                  >
                    <option value="interest">★ Più Interessanti (Consigliati)</option>
                    <option value="rating">Voto della Critica</option>
                    <option value="year">Anno di uscita</option>
                    <option value="showtimes">Numero di proiezioni</option>
                  </select>
                </div>
              </div>

              {/* Riepilogo filtri attivi */}
              {activeFiltersCount > 0 && (
                <div className="mt-3 pt-3 border-t border-zinc-800/80 flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2 flex-wrap text-xs text-zinc-300">
                    <span>
                      Trovati <strong className="text-amber-400">{filteredMovies.length}</strong> film in programmazione
                      {selectedCity !== 'all'
                        ? ` a ${selectedCity}`
                        : selectedRegion !== 'all'
                        ? ` in ${selectedRegion}`
                        : ' in Italia'}
                    </span>
                    {selectedRegion !== 'all' && (
                      <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 flex items-center gap-1">
                        Regione: {selectedRegion}
                      </span>
                    )}
                    {selectedCity !== 'all' && (
                      <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 flex items-center gap-1">
                        Città: {selectedCity}
                      </span>
                    )}
                    {selectedDate !== 'all' && (
                      <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40">
                        Giorno: {formatDateLabel(selectedDate)}
                      </span>
                    )}
                    {selectedDirector !== 'all' && (
                      <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40">
                        Autore: {selectedDirector}
                      </span>
                    )}
                    {selectedCategory !== 'all' && (
                      <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40">
                        Categoria: {selectedCategory}
                      </span>
                    )}
                  </div>
                  <button
                    onClick={resetAllFilters}
                    className="text-xs text-rose-400 hover:text-rose-300 font-semibold flex items-center gap-1"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Azzera tutti i filtri ({activeFiltersCount})
                  </button>
                </div>
              )}
            </section>

            {/* Griglia dei Film */}
            {filteredMovies.length === 0 ? (
              <div className="text-center py-16 bg-[#12121a] rounded-2xl border border-zinc-800 p-8">
                <Film className="w-12 h-12 text-zinc-600 mx-auto mb-3" />
                <h3 className="text-lg font-semibold text-white">
                  Nessun film trovato con questi filtri
                </h3>
                <p className="text-sm text-zinc-400 mt-1 max-w-md mx-auto">
                  Prova a selezionare &quot;Tutta Italia&quot; o a modificare la fascia oraria per esplorare gli altri spettacoli.
                </p>
                <button
                  onClick={resetAllFilters}
                  className="mt-4 px-4 py-2 rounded-xl bg-amber-500 text-zinc-950 font-semibold text-xs hover:bg-amber-400 transition"
                >
                  Mostra tutti i film in Italia
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {filteredMovies.map((movie) => {
                  const isSaved = savedMovieIds.includes(movie.id);
                  const isDirectorFollowed = followedDirectors.some((d) =>
                    movie.director.toLowerCase().includes(d.toLowerCase())
                  );

                  // Raggruppa gli spettacoli per Cinema
                  const screeningsByCinema = new Map<string, Screening[]>();
                  movie.filteredScreenings.forEach((s) => {
                    const list = screeningsByCinema.get(s.cinemaId) || [];
                    list.push(s);
                    screeningsByCinema.set(s.cinemaId, list);
                  });

                  return (
                    <article
                      key={movie.id}
                      onClick={() => setSelectedMovie(movie)}
                      className="group bg-[#12121a] hover:bg-[#161622] border border-zinc-800/90 hover:border-zinc-700 rounded-2xl overflow-hidden transition cursor-pointer flex flex-col justify-between shadow-lg"
                    >
                      <div>
                        {/* Parte superiore card: Poster + Metadati */}
                        <div className="p-4 sm:p-5 flex gap-4">
                          <div className="relative w-24 sm:w-28 h-36 sm:h-40 flex-shrink-0 rounded-xl overflow-hidden bg-zinc-900 border border-zinc-800">
                            {movie.posterUrl ? (
                              <img
                                src={movie.posterUrl}
                                alt={movie.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-zinc-600">
                                <Film className="w-8 h-8" />
                              </div>
                            )}
                            <div className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded-md bg-zinc-950/90 backdrop-blur-md border border-amber-500/40 text-[11px] font-bold text-amber-400">
                              ★ {movie.interestScore}
                            </div>
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex flex-wrap items-center gap-1.5 mb-1">
                                {movie.series && (
                                  <span className="px-2 py-0.5 rounded-md bg-rose-500/15 text-rose-300 border border-rose-500/30 text-[10px] font-semibold">
                                    {movie.series}
                                  </span>
                                )}
                                {movie.screenings.some((s) => s.isOriginalLanguage) && (
                                  <span className="px-2 py-0.5 rounded-md bg-sky-500/15 text-sky-300 border border-sky-500/30 text-[10px] font-semibold">
                                    V.O.S.
                                  </span>
                                )}
                                {movie.categories.slice(0, 2).map((cat) => (
                                  <span
                                    key={cat}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setSelectedCategory(cat);
                                    }}
                                    className="px-2 py-0.5 rounded-md bg-zinc-800/90 hover:bg-zinc-700 text-zinc-300 text-[10px] font-medium transition"
                                  >
                                    {cat}
                                  </span>
                                ))}
                              </div>

                              <button
                                onClick={(e) => toggleSavedMovie(movie.id, e)}
                                title="Salva nella tua agenda"
                                className={`p-1.5 rounded-lg border transition flex-shrink-0 ${
                                  isSaved
                                    ? 'bg-rose-500/20 border-rose-500/50 text-rose-400'
                                    : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white'
                                }`}
                              >
                                <Heart className={`w-4 h-4 ${isSaved ? 'fill-rose-400' : ''}`} />
                              </button>
                            </div>

                            <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-amber-400 transition leading-snug">
                              {movie.title}
                            </h3>

                            {/* Autore / Regista */}
                            <div className="mt-1 flex items-center gap-2 flex-wrap">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedDirector(movie.director.split(',')[0].trim());
                                }}
                                className="text-xs font-semibold text-amber-400 hover:underline flex items-center gap-1"
                              >
                                <span>Regia: {movie.director}</span>
                              </button>
                              {isDirectorFollowed && (
                                <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                                  Autore seguito
                                </span>
                              )}
                              <span className="text-xs text-zinc-500">
                                • {movie.year} • {movie.runtime} min
                              </span>
                            </div>

                            {/* Badge Città in cui è in sala */}
                            <div className="mt-2 flex items-center gap-1.5 flex-wrap">
                              <span className="text-[11px] text-zinc-400 flex items-center gap-1">
                                <MapPin className="w-3 h-3 text-amber-400" />
                                In sala a:
                              </span>
                              {movie.cities.slice(0, 4).map((c) => (
                                <span
                                  key={c}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleSelectCity(c);
                                  }}
                                  className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-zinc-800/80 hover:bg-amber-500/20 hover:text-amber-300 text-zinc-300 transition"
                                >
                                  {c}
                                </span>
                              ))}
                              {movie.cities.length > 4 && (
                                <span className="text-[10px] text-zinc-500">
                                  +{movie.cities.length - 4} altre
                                </span>
                              )}
                            </div>

                            <p className="mt-2 text-xs text-zinc-300/90 line-clamp-2 leading-relaxed">
                              {movie.whyInteresting || movie.synopsis}
                            </p>
                          </div>
                        </div>

                        {/* Sezione Orari per Sala */}
                        <div className="px-4 sm:px-5 pb-4 pt-3 border-t border-zinc-800/70 bg-zinc-950/40">
                          <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 mb-2 flex items-center justify-between">
                            <span>
                              Spettacoli ({screeningsByCinema.size}{' '}
                              {screeningsByCinema.size === 1 ? 'sala' : 'sale'}
                              {selectedCity !== 'all' ? ` a ${selectedCity}` : ''}):
                            </span>
                            <span className="text-amber-400/90 font-normal">
                              Clicca per i biglietti
                            </span>
                          </div>

                          <div className="space-y-2">
                            {Array.from(screeningsByCinema.entries())
                              .slice(0, 3)
                              .map(([cinemaId, shows]) => {
                                const cinema = cinemaMap.get(cinemaId);
                                const cityName = shows[0]?.city || cinema?.city;
                                return (
                                  <div
                                    key={cinemaId}
                                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 bg-zinc-900/75 px-3 py-2 rounded-xl border border-zinc-800/80"
                                  >
                                    <div className="flex items-center gap-1.5 min-w-0">
                                      <MapPin className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                                      <span className="text-xs font-semibold text-zinc-100 truncate">
                                        {cinema?.name || cinemaId}
                                      </span>
                                      <span className="text-[10px] text-zinc-400 truncate">
                                        ({cityName})
                                      </span>
                                    </div>

                                    <div className="flex items-center gap-1.5 flex-wrap">
                                      {shows.slice(0, 4).map((s) => (
                                        <a
                                          key={s.id}
                                          href={s.bookingUrl}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          onClick={(e) => e.stopPropagation()}
                                          className={`px-2 py-1 rounded-lg text-[11px] font-semibold transition flex items-center gap-1 border ${
                                            s.isOriginalLanguage
                                              ? 'bg-sky-500/15 hover:bg-sky-500/30 text-sky-200 border-sky-500/40'
                                              : 'bg-zinc-800 hover:bg-amber-500 hover:text-zinc-950 text-zinc-200 border-zinc-700'
                                          }`}
                                          title={`${formatDateLabel(s.date)} - ${s.hall} (${s.city})`}
                                        >
                                          {selectedDate === 'all' && (
                                            <span className="text-[10px] opacity-75">
                                              {s.date.slice(8, 10)}/10
                                            </span>
                                          )}
                                          <span>{s.time}</span>
                                          {s.isOriginalLanguage && (
                                            <span className="text-[9px] px-1 rounded bg-sky-400/20 text-sky-300 font-bold">
                                              V.O.
                                            </span>
                                          )}
                                        </a>
                                      ))}
                                      {shows.length > 4 && (
                                        <span className="text-[11px] text-zinc-400 pl-1">
                                          +{shows.length - 4} altri
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                );
                              })}
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </>
        )}

        {/* TAB 2: AUTORI / REGISTI */}
        {activeTab === 'authors' && (
          <section>
            <div className="mb-6 flex items-center justify-between flex-wrap gap-2">
              <div>
                <h2 className="text-2xl font-serif font-bold text-white">
                  Autori e Registi in Sala ({availableDirectors.length})
                </h2>
                <p className="text-sm text-zinc-400 mt-1">
                  Esplora l&apos;intero cinema d&apos;autore in programmazione
                  {selectedCity !== 'all'
                    ? ` a ${selectedCity}`
                    : selectedRegion !== 'all'
                    ? ` in ${selectedRegion}`
                    : ' in Italia'}
                  . Segui i tuoi registi preferiti.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {availableDirectors.map((dir) => {
                const isFollowed = followedDirectors.includes(dir.name);
                return (
                  <div
                    key={dir.name}
                    className="bg-[#12121a] border border-zinc-800 hover:border-zinc-700 rounded-2xl p-4 flex flex-col justify-between transition"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-bold text-base text-white">{dir.name}</h3>
                          <span className="text-xs text-amber-400 font-medium">
                            {dir.movies.length} {dir.movies.length === 1 ? 'film in sala' : 'film in programmazione'}
                          </span>
                        </div>
                        <button
                          onClick={() => toggleFollowDirector(dir.name)}
                          className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition ${
                            isFollowed
                              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                              : 'bg-zinc-900 text-zinc-300 border-zinc-800 hover:border-zinc-700'
                          }`}
                        >
                          {isFollowed ? '✓ Seguito' : '+ Segui Autore'}
                        </button>
                      </div>

                      <div className="mt-3 space-y-2">
                        {dir.movies.map((m) => (
                          <div
                            key={m.id}
                            onClick={() => setSelectedMovie(m)}
                            className="flex items-center justify-between bg-zinc-900/80 hover:bg-zinc-800 p-2 rounded-xl cursor-pointer transition"
                          >
                            <div className="min-w-0 pr-2">
                              <p className="text-xs font-semibold text-zinc-100 truncate">
                                {m.title}
                              </p>
                              <p className="text-[11px] text-zinc-400">
                                {m.cities.join(', ')} • {m.screenings.length} orari
                              </p>
                            </div>
                            <span className="text-xs font-bold text-amber-400 flex-shrink-0">
                              ★ {m.interestScore}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setSelectedDirector(dir.name);
                        setActiveTab('discover');
                      }}
                      className="mt-4 w-full py-2 rounded-xl bg-zinc-900 hover:bg-amber-500 hover:text-zinc-950 text-xs font-semibold text-zinc-200 transition"
                    >
                      Filtra palinsesto per {dir.name}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* TAB 3: SALE CINEMATOGRAFICHE IN ITALIA (Senza barre geografiche ridondanti) */}
        {activeTab === 'cinemas' && (
          <section>
            <div className="mb-6 bg-[#12121a] border border-zinc-800/90 rounded-2xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-serif font-bold text-white flex items-center gap-2">
                  <Building2 className="w-6 h-6 text-amber-400" />
                  Sale Cinematografiche ({availableCinemas.length})
                </h2>
                <p className="text-xs sm:text-sm text-zinc-400 mt-0.5">
                  {selectedCity !== 'all'
                    ? `Sale attive a ${selectedCity}`
                    : selectedRegion !== 'all'
                    ? `Sale attive in ${selectedRegion}`
                    : `Tutte le ${data.cinemas.length} sale monitorate in 20 regioni e ${data.cities.length} comuni`}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {/* Filtro Tipologia Sala */}
                <div className="flex items-center gap-1.5 bg-zinc-900/90 p-1 rounded-xl border border-zinc-800">
                  <button
                    onClick={() => setCinemaTypeFilter('all')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium transition ${
                      cinemaTypeFilter === 'all'
                        ? 'bg-amber-500 text-zinc-950 font-bold'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    Tutte ({availableCinemas.length})
                  </button>
                  <button
                    onClick={() => setCinemaTypeFilter('essai')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium transition ${
                      cinemaTypeFilter === 'essai'
                        ? 'bg-amber-500 text-zinc-950 font-bold'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    Sale d&apos;Essai & Cultura ({availableCinemas.filter((c) => c.isEssai).length})
                  </button>
                  <button
                    onClick={() => setCinemaTypeFilter('multisala')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium transition ${
                      cinemaTypeFilter === 'multisala'
                        ? 'bg-amber-500 text-zinc-950 font-bold'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    Multisala ({availableCinemas.filter((c) => !c.isEssai).length})
                  </button>
                </div>

                {/* Campo Ricerca Sala */}
                <div className="relative w-full sm:w-72">
                  <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={cinemaSearchQuery}
                    onChange={(e) => setCinemaSearchQuery(e.target.value)}
                    placeholder="Cerca per nome sala, indirizzo, circuito..."
                    className="w-full pl-10 pr-8 py-2 bg-zinc-900 border border-zinc-800 focus:border-amber-500 rounded-xl text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none transition"
                  />
                  {cinemaSearchQuery && (
                    <button
                      onClick={() => setCinemaSearchQuery('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {availableCinemas
                .filter((cinema) => {
                  if (cinemaTypeFilter === 'essai' && !cinema.isEssai) return false;
                  if (cinemaTypeFilter === 'multisala' && cinema.isEssai) return false;
                  if (!cinemaSearchQuery.trim()) return true;
                  const q = cinemaSearchQuery.toLowerCase().trim();
                  const hay = `${cinema.name} ${cinema.city} ${cinema.province || ''} ${cinema.region} ${cinema.neighborhood} ${cinema.circuit} ${cinema.address}`.toLowerCase();
                  return hay.includes(q);
                })
                .map((cinema) => {
                  const moviesInCinema = data.movies.filter((m) =>
                    m.screenings.some((s) => s.cinemaId === cinema.id)
                  );
                  return (
                    <div
                      key={cinema.id}
                      className="bg-[#12121a] border border-zinc-800 hover:border-zinc-700 rounded-2xl p-5 flex flex-col justify-between transition shadow-md"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2 flex-wrap">
                          <div className="flex items-center gap-1.5">
                            <span
                              className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                                cinema.isEssai
                                  ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                                  : 'bg-zinc-800 text-zinc-400'
                              }`}
                            >
                              {cinema.isEssai ? "Sala d'Essai / Cultura" : 'Multisala'}
                            </span>
                            {cinema.isRegionalCapital && (
                              <span className="flex items-center gap-1 text-[10px] font-semibold text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                                <Crown className="w-2.5 h-2.5 text-amber-400" />
                                Capoluogo Reg.
                              </span>
                            )}
                            {cinema.isProvincialCapital && !cinema.isRegionalCapital && (
                              <span className="flex items-center gap-1 text-[10px] font-semibold text-zinc-300 bg-zinc-800/80 px-2 py-0.5 rounded border border-zinc-700/60">
                                <Landmark className="w-2.5 h-2.5 text-zinc-400" />
                                Prov.
                              </span>
                            )}
                          </div>
                          <span className="text-xs text-amber-400 font-bold">
                            {cinema.city} {cinema.province ? `(${cinema.province})` : ''} • {cinema.region}
                          </span>
                        </div>

                        <h3 className="text-lg font-bold text-white">{cinema.name}</h3>
                        <p className="text-xs text-zinc-400 mt-0.5">{cinema.address}</p>
                        <p className="text-xs text-zinc-500 mt-1">
                          {cinema.neighborhood} • {cinema.circuit}
                        </p>

                        {moviesInCinema.length > 0 && (
                          <div className="mt-4 pt-3 border-t border-zinc-800/80">
                            <p className="text-xs font-semibold text-zinc-300 mb-2">
                              In programmazione ({moviesInCinema.length} film):
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {moviesInCinema.slice(0, 4).map((m) => (
                                <button
                                  key={m.id}
                                  onClick={() => setSelectedMovie(m)}
                                  className="text-[11px] bg-zinc-900 hover:bg-zinc-800 text-zinc-200 px-2 py-1 rounded-lg border border-zinc-800 truncate max-w-full"
                                >
                                  {m.title}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                    <div className="mt-4 pt-3 border-t border-zinc-800/80 flex items-center justify-between gap-2">
                      <button
                        onClick={() => {
                          handleSelectCity(cinema.city);
                          setSelectedCinema(cinema.id);
                          setActiveTab('discover');
                        }}
                        className="flex-1 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold text-xs transition"
                      >
                        Vedi Programmazione
                      </button>
                      {cinema.website && (
                        <a
                          href={cinema.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800"
                          title="Sito del cinema"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* TAB 4: LA MIA AGENDA */}
        {activeTab === 'saved' && (
          <section className="space-y-8">
            <div>
              <h2 className="text-2xl font-serif font-bold text-white mb-1">
                La tua Agenda Cinematografica
              </h2>
              <p className="text-sm text-zinc-400">
                I film che hai salvato e le proiezioni in Italia degli autori che segui.
              </p>
            </div>

            {/* Film salvati */}
            <div>
              <h3 className="text-base font-bold text-white mb-3 flex items-center gap-2">
                <Heart className="w-4 h-4 text-rose-400 fill-rose-400" />
                Film salvati ({savedMovieIds.length})
              </h3>
              {savedMovieIds.length === 0 ? (
                <div className="bg-[#12121a] border border-zinc-800 rounded-2xl p-6 text-sm text-zinc-400">
                  Non hai ancora salvato nessun film. Clicca sull&apos;icona del cuore per aggiungere film alla tua agenda!
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {data.movies
                    .filter((m) => savedMovieIds.includes(m.id))
                    .map((m) => (
                      <div
                        key={m.id}
                        onClick={() => setSelectedMovie(m)}
                        className="bg-[#12121a] border border-zinc-800 rounded-2xl p-4 flex items-center justify-between cursor-pointer hover:border-amber-500/50 transition"
                      >
                        <div>
                          <h4 className="font-bold text-white">{m.title}</h4>
                          <p className="text-xs text-amber-400">Regia di {m.director}</p>
                          <p className="text-xs text-zinc-400 mt-1">
                            In sala a: {m.cities.join(', ')} • {m.screenings.length} proiezioni
                          </p>
                        </div>
                        <button
                          onClick={(e) => toggleSavedMovie(m.id, e)}
                          className="p-2 text-rose-400 hover:bg-zinc-900 rounded-lg"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                </div>
              )}
            </div>

            {/* Autori seguiti */}
            <div>
              <h3 className="text-base font-bold text-white mb-3 flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-emerald-400" />
                In sala dai tuoi Autori Seguiti ({followedDirectors.length})
              </h3>
              <div className="flex flex-wrap gap-2 mb-4">
                {followedDirectors.map((d) => (
                  <span
                    key={d}
                    className="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 text-xs font-medium flex items-center gap-1.5"
                  >
                    {d}
                    <button onClick={() => toggleFollowDirector(d)} className="hover:text-white">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {data.movies
                  .filter((m) =>
                    followedDirectors.some((d) =>
                      m.director.toLowerCase().includes(d.toLowerCase())
                    )
                  )
                  .map((m) => (
                    <div
                      key={m.id}
                      onClick={() => setSelectedMovie(m)}
                      className="bg-[#12121a] border border-emerald-500/30 hover:border-emerald-400 rounded-2xl p-4 cursor-pointer transition"
                    >
                      <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                        Autore Seguito: {m.director}
                      </span>
                      <h4 className="font-bold text-white mt-2">{m.title}</h4>
                      <p className="text-xs text-zinc-400 mt-1 line-clamp-2">{m.whyInteresting}</p>
                      <p className="text-xs text-amber-400 mt-2 font-medium">
                        Città: {m.cities.join(', ')}
                      </p>
                    </div>
                  ))}
              </div>
            </div>
          </section>
        )}
      </main>

      {/* MODALE DETTAGLIO FILM COMPLETO CON TUTTI GLI ORARI PER CITTÀ E SALA */}
      {selectedMovie && (
        <div
          onClick={() => setSelectedMovie(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#12121b] border border-zinc-800 w-full max-w-3xl rounded-t-3xl sm:rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
          >
            {/* Header modale */}
            <div className="p-5 sm:p-6 border-b border-zinc-800 flex gap-4 sm:gap-6 items-start overflow-y-auto">
              <div className="w-full">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex gap-4">
                    {selectedMovie.posterUrl && (
                      <img
                        src={selectedMovie.posterUrl}
                        alt={selectedMovie.title}
                        className="w-24 sm:w-32 h-36 sm:h-48 object-cover rounded-xl border border-zinc-700 flex-shrink-0"
                      />
                    )}
                    <div>
                      <div className="flex flex-wrap gap-1.5 mb-2">
                        <span className="px-2.5 py-0.5 rounded-md bg-amber-500 text-zinc-950 text-xs font-bold">
                          ★ Interesse {selectedMovie.interestScore}/100
                        </span>
                        <span className="px-2.5 py-0.5 rounded-md bg-zinc-800 text-zinc-200 text-xs font-semibold">
                          Critica: {selectedMovie.rating}/10
                        </span>
                        {selectedMovie.series && (
                          <span className="px-2.5 py-0.5 rounded-md bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-semibold">
                            {selectedMovie.series}
                          </span>
                        )}
                      </div>

                      <h2 className="text-xl sm:text-2xl font-serif font-bold text-white">
                        {selectedMovie.title}
                      </h2>
                      <p className="text-xs text-zinc-400 italic">
                        Titolo originale: {selectedMovie.originalTitle} ({selectedMovie.country},{' '}
                        {selectedMovie.year} • {selectedMovie.runtime} min)
                      </p>

                      <div className="mt-2 flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-semibold text-amber-400">
                          Regia: {selectedMovie.director}
                        </span>
                        <button
                          onClick={() => toggleFollowDirector(selectedMovie.director)}
                          className="text-[11px] px-2 py-0.5 rounded-md bg-zinc-800 hover:bg-zinc-700 text-zinc-200"
                        >
                          {followedDirectors.includes(selectedMovie.director)
                            ? '✓ Segui già questo autore'
                            : '+ Segui questo autore'}
                        </button>
                      </div>

                      {/* Città in cui è proiettato */}
                      <div className="mt-2 flex items-center gap-1.5 flex-wrap">
                        <span className="text-xs font-semibold text-zinc-400 flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-amber-400" />
                          Disponibile in sala a:
                        </span>
                        {selectedMovie.cities.map((city) => (
                          <span
                            key={city}
                            onClick={() => {
                              handleSelectCity(city);
                              setSelectedMovie(null);
                            }}
                            className="px-2 py-0.5 rounded-md bg-zinc-800 hover:bg-amber-500 hover:text-zinc-950 text-amber-300 text-xs font-medium cursor-pointer transition"
                          >
                            {city}
                          </span>
                        ))}
                      </div>

                      {selectedMovie.awards.length > 0 && (
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {selectedMovie.awards.map((aw) => (
                            <span
                              key={aw}
                              className="text-[11px] px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-300 border border-amber-500/30 flex items-center gap-1"
                            >
                              <Award className="w-3 h-3" />
                              {aw}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedMovie(null)}
                    className="p-2 rounded-full bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Perché vederlo */}
                <div className="mt-4 p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/25">
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-1">
                    Perché è interessante
                  </p>
                  <p className="text-xs sm:text-sm text-zinc-200">{selectedMovie.whyInteresting}</p>
                </div>

                <p className="mt-3 text-xs sm:text-sm text-zinc-300 leading-relaxed">
                  {selectedMovie.synopsis}
                </p>

                {selectedMovie.trailerUrl && (
                  <div className="mt-3">
                    <a
                      href={selectedMovie.trailerUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold transition"
                    >
                      <Play className="w-3.5 h-3.5 fill-white" />
                      Guarda il Trailer Ufficiale
                    </a>
                  </div>
                )}

                {/* Spettacoli raggruppati per Città -> Sala */}
                <div className="mt-6">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-300 mb-3">
                    Tutti gli spettacoli in Italia ({selectedMovie.screenings.length})
                  </h3>

                  <div className="space-y-4">
                    {/* Raggruppamento per città */}
                    {Array.from(new Set(selectedMovie.screenings.map((s) => s.city))).map((city) => {
                      const cityScreenings = selectedMovie.screenings.filter((s) => s.city === city);
                      return (
                        <div key={city} className="bg-zinc-950/60 rounded-2xl p-3 border border-zinc-800/80">
                          <div className="flex items-center gap-1.5 mb-2 font-bold text-amber-400 text-xs uppercase tracking-wider">
                            <MapPin className="w-3.5 h-3.5" />
                            {city} ({cityScreenings.length} {cityScreenings.length === 1 ? 'spettacolo' : 'spettacoli'})
                          </div>

                          <div className="space-y-2">
                            {cityScreenings.map((s) => {
                              const cinema = cinemaMap.get(s.cinemaId);
                              return (
                                <div
                                  key={s.id}
                                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-2.5 rounded-xl bg-zinc-900 border border-zinc-800"
                                >
                                  <div>
                                    <div className="flex items-center gap-2">
                                      <span className="text-xs font-bold text-amber-300">
                                        {formatDateLabel(s.date)} • Ore {s.time}
                                      </span>
                                      {s.isOriginalLanguage && (
                                        <span className="px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-300 border border-sky-500/40 text-[10px] font-bold">
                                          V.O.S.
                                        </span>
                                      )}
                                      {s.specialEvent && (
                                        <span className="px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/40 text-[10px] font-semibold">
                                          {s.specialEvent}
                                        </span>
                                      )}
                                    </div>
                                    <p className="text-xs text-zinc-200 font-medium mt-0.5">
                                      {cinema?.name || s.cinemaName || s.cinemaId} — <span className="text-zinc-400">{s.hall}</span>
                                    </p>
                                  </div>

                                  <a
                                    href={s.bookingUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs flex items-center justify-center gap-1.5 flex-shrink-0 transition"
                                  >
                                    <span>Biglietti</span>
                                    <ExternalLink className="w-3.5 h-3.5" />
                                  </a>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Barra di Navigazione Mobile Inferiore */}
      <nav
        className={`${
          isMobileMode ? 'flex max-w-[460px] mx-auto' : 'sm:hidden flex'
        } fixed bottom-0 inset-x-0 z-40 bg-[#0d0d14]/95 backdrop-blur-xl border-t border-zinc-800 px-2 py-1.5 items-center justify-around`}
      >
        <button
          onClick={() => setActiveTab('discover')}
          className={`flex flex-col items-center py-1 px-3 rounded-xl text-[11px] font-medium ${
            activeTab === 'discover' ? 'text-amber-400' : 'text-zinc-400'
          }`}
        >
          <Compass className="w-5 h-5 mb-0.5" />
          Palinsesto
        </button>
        <button
          onClick={() => setActiveTab('authors')}
          className={`flex flex-col items-center py-1 px-3 rounded-xl text-[11px] font-medium ${
            activeTab === 'authors' ? 'text-amber-400' : 'text-zinc-400'
          }`}
        >
          <UserCheck className="w-5 h-5 mb-0.5" />
          Autori
        </button>
        <button
          onClick={() => setActiveTab('cinemas')}
          className={`flex flex-col items-center py-1 px-3 rounded-xl text-[11px] font-medium ${
            activeTab === 'cinemas' ? 'text-amber-400' : 'text-zinc-400'
          }`}
        >
          <Building2 className="w-5 h-5 mb-0.5" />
          Sale
        </button>
        <button
          onClick={() => setActiveTab('saved')}
          className={`flex flex-col items-center py-1 px-3 rounded-xl text-[11px] font-medium ${
            activeTab === 'saved' ? 'text-amber-400' : 'text-zinc-400'
          }`}
        >
          <Bookmark className="w-5 h-5 mb-0.5" />
          Agenda ({savedMovieIds.length})
        </button>
      </nav>
    </div>
  );
}

export default App;
