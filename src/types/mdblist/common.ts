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

export interface IMDBMediaIds {
  imdb: string | null;
  trakt: number | null;
  tmdb: number | null;
  tvdb: number | null;
  mal: number | null;
  mdblist: string | null;
}

export interface IMDBMediaRating {
  source: TRatingSource;
  value: number | null;
  score: number | null;
  votes: number | null;
  url: string | number | null;
  fresh?: number | null;
}

export interface IMDBMediaGenre {
  id: number;
  title: string;
}

export type IMDBMediaStream = unknown;

export interface IMDBMediaProvider {
  id: number;
  name: string;
}

export interface IMDBProductionCompany {
  id: number;
  name: string;
}

export interface IMDBCommonSenseMedia {
  common_sense: number;
  common_sense_selection: boolean;
  parental_source: number;
  parental_violence: number;
  parental_nudity: number;
  parental_language: number;
  parental_drinking: number;
}

export interface IMDBShowEpisodeIds {
  tmdb: number | null;
  tvdb: number | null;
}

export interface IMDBShowEpisodeTvdbIds {
  series: number | null;
  season: number | null;
  episode: number | null;
}
