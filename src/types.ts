export interface Cinema {
  id: string;
  name: string;
  circuit: string;
  city: string;
  citySlug: string;
  region: string;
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
  cinemaCount: number;
  movieCount: number;
  screeningCount: number;
}

export interface PalinsestoData {
  scope: string;
  updatedAt: string;
  stats: {
    totalCities: number;
    totalMovies: number;
    totalScreenings: number;
    totalCinemas: number;
    totalDirectors: number;
    voMoviesCount: number;
  };
  cities: CityInfo[];
  cinemas: Cinema[];
  movies: Movie[];
}
