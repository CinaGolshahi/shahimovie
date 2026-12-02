export interface IMovieDetails {
  title: string;
  year: number;
  released: string;
  released_digital: string;
  description: string;
  tagline: string;
  runtime: number;
  budget: number;
  revenue: number;
  score: number;
  score_average: number;
  ids: IMovieIds;
  type: "movie" | "show";
  updated: string;
  ratings: IMovieRating[];
  genres: IGenre[];
  streams: [];
  watch_providers: IWatchProvider[];
  production_companies: IProductionCompany[];
  language: string;
  spoken_language: string;
  country: string;
  certification: string;
  commonsense: boolean;
  age_rating: number;
  commonsense_media: ICommonSenseMedia;
  awards: string | null;
  status: string;
  trailer: string;
  poster: string;
  backdrop: string;
}

export interface IMovieIds {
  imdb: string | null;
  trakt: number | null;
  tmdb: number | null;
  tvdb: number | null;
  mal: number | null;
  mdblist: string | null;
}

export type TRatingSource =
  | "imdb"
  | "metacritic"
  | "metacriticuser"
  | "trakt"
  | "tomatoes"
  | "popcorn"
  | "tmdb"
  | "letterboxd"
  | "rogerebert"
  | "myanimelist";

export interface IMovieRating {
  source: TRatingSource;
  value: number | null;
  score: number | null;
  votes: number | null;
  url: string | number | null;
  fresh?: number;
}

export interface IGenre {
  id: number;
  title: string;
}

export interface IWatchProvider {
  id: number;
  name: string;
}

export interface IProductionCompany {
  id: number;
  name: string;
}

export interface ICommonSenseMedia {
  common_sense: number;
  common_sense_selection: boolean;
  parental_source: number;
  parental_violence: number;
  parental_nudity: number;
  parental_language: number;
  parental_drinking: number;
}
