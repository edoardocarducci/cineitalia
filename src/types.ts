export interface Cinema {
  id: string;
  name: string;
  circuit: string;
  city: string;
  citySlug: string;
  region: string;
  province?: string;
  isRegionalCapital?: boolean;
  isProvincialCapital?: boolean;
  neighborhood: string;
  address: string;
  lat: number;
  lng: number;
  website: string;
  isEssai: boolean;
  halls: string[];
}

export interface Screening {
  id: string;
  cinemaId: string;
  cinemaName?: string;
  city: string;
  region?: string;
  date: string;
  time: string;
  hall: string;
  isOriginalLanguage: boolean;
  isRestored: boolean;
  hasGuest: boolean;
  specialEvent: string | null;
  bookingUrl: string;
}

export interface Movie {
  id: string;
  title: string;
  originalTitle: string;
  director: string;
  country: string;
  year: number;
  runtime: number;
  genres: string[];
  categories: string[];
  rating: number;
  interestScore: number;
  awards: string[];
  posterUrl: string;
  synopsis: string;
  whyInteresting: string;
  trailerUrl: string | null;
  series: string | null;
  cities: string[];
  screenings: Screening[];
  filteredScreenings?: Screening[];
}

export interface CityInfo {
  id: string;
  name: string;
  region: string;
  province?: string;
  isRegionalCapital?: boolean;
  isProvincialCapital?: boolean;
  cinemaCount: number;
  movieCount: number;
  screeningCount: number;
}

export interface RegionInfo {
  id: string;
  name: string;
  macroarea: 'Nord-Ovest' | 'Nord-Est' | 'Centro' | 'Sud' | 'Isole';
  cinemaCount: number;
  movieCount: number;
  screeningCount: number;
}

export interface PalinsestoData {
  scope: string;
  lastUpdated?: string;
  updatedAt?: string;
  generatedForDate?: string;
  windowStart?: string;
  windowEnd?: string;
  maxDaysAhead?: number;
  stats: {
    totalCities: number;
    totalCinemas: number;
    totalMovies: number;
    totalScreenings: number;
    totalDirectors: number;
    voMoviesCount: number;
  };
  regions: RegionInfo[];
  cities: CityInfo[];
  cinemas: Cinema[];
  movies: Movie[];
}
