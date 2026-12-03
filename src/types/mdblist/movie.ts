import type { IMDBMediaDetails } from "./media";

export interface IMDBMovieDetails extends IMDBMediaDetails {
  type: "movie";
}
