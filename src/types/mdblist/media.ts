import type {
  IMDBCommonSenseMedia,
  IMDBMediaGenre,
  IMDBMediaIds,
  IMDBMediaProvider,
  IMDBMediaRating,
  IMDBMediaStream,
  IMDBProductionCompany,
} from "./common";

export interface IMDBMediaDetails {
  title: string;
  year: number;
  released: string;
  released_digital: string | null;
  description: string;
  tagline: string | null;
  runtime: number;
  budget: number | null;
  revenue: number | null;
  score: number;
  score_average: number;
  ids: IMDBMediaIds;
  updated: string;
  ratings: IMDBMediaRating[];
  genres: IMDBMediaGenre[];
  streams: IMDBMediaStream[];
  watch_providers: IMDBMediaProvider[];
  production_companies: IMDBProductionCompany[];
  language: string;
  spoken_language: string;
  country: string;
  certification: string;
  commonsense: boolean;
  age_rating: number;
  commonsense_media: IMDBCommonSenseMedia;
  awards: string | null;
  status: string;
  trailer: string;
  poster: string;
  backdrop: string;
}
