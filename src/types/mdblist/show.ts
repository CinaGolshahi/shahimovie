import type { IMDBShowEpisodeIds, IMDBShowEpisodeTvdbIds } from "./common";
import type { IMDBMediaDetails } from "./media";

export interface IMDBShowDetails extends IMDBMediaDetails {
  type: "show";
  network: string | null;
  seasons: IMDBShowSeason[];
  tvdb_order_kind: string | null;
  next_episode: IMDBShowEpisode | null;
  last_episode: IMDBShowEpisode | null;
}

export interface IMDBShowSeason {
  id: number;
  name: string;
  tmdbid: number | null;
  air_date: string | null;
  overview: string;
  poster_path: string | null;
  tomatofresh: number | null;
  vote_average: number | null;
  episode_count: number;
  season_number: number;
  aired_episode_count: number;
  stored_episode_count: number;
}

export interface IMDBShowEpisode {
  ids: IMDBShowEpisodeIds;
  season: number;
  episode: number;
  display_code: string;
  tvdb: number | null;
  tvdb_ids: IMDBShowEpisodeTvdbIds;
  title: string;
  air_date: string | null;
  runtime: number | null;
  is_season_premiere: boolean;
  is_season_finale: boolean;
  is_mid_season_finale: boolean;
}
