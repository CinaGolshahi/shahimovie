import { Imdb, RottenTomatoes, TheMovieDatabase } from "@thesvg/react";
import type { ComponentType } from "react";
import type { TRatingSource } from "../../../types";
import type { IRatingColorProps } from "./rating-color.type";
import { RatingColorFrom10, RatingColorFrom100 } from "./RatingColor";

interface IRatingConfig {
  Icon: ComponentType<{ className?: string }>;
  Rating: ComponentType<IRatingColorProps>;
}

const ratingConfig: Partial<Record<TRatingSource, IRatingConfig>> = {
  imdb: { Icon: Imdb, Rating: RatingColorFrom10 },
  tomatoes: { Icon: RottenTomatoes, Rating: RatingColorFrom100 },
  tmdb: { Icon: TheMovieDatabase, Rating: RatingColorFrom100 },
};

export default ratingConfig;
