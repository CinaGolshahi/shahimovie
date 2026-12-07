import { Film, ImageOff } from "lucide-react";
import { Link } from "react-router-dom";
import { getTmdbImageUrl, getYearFromDate } from "../../../../utils";
import ProgressiveImage from "../../../ui/progressive-image/ProgressiveImage";
import type { IMovieCardProps } from "./MovieCard.type";

const MovieCard = (props: IMovieCardProps) => {
  const { movie, className } = props;

  return (
    <Link
      to={`/movie/${movie.id}`}
      key={movie.id}
      className={`${className} group relative aspect-2/3 w-full overflow-hidden rounded-2xl bg-gray-900 outline-2 outline-transparent transition-all delay-75 duration-300 hover:outline-blue-600`}
    >
      {movie.poster_path ? (
        <ProgressiveImage
          placeholderSrc={`${getTmdbImageUrl(movie.poster_path, "w200")}`}
          src={`${getTmdbImageUrl(movie.poster_path, "w500")}`}
          alt={`${movie.title}`}
          zoomOnHover={true}
          className="rounded-2xl"
        />
      ) : (
        <div className="flex size-full items-center justify-center">
          <ImageOff className="size-10 stroke-gray-700" />
        </div>
      )}

      <div className="absolute inset-0 bottom-0 flex items-end justify-between bg-linear-to-b p-4 text-gray-300 transition-all duration-300">
        <div>
          <Film className="size-4" />
        </div>
        {movie.release_date && (
          <span>{getYearFromDate(movie.release_date)}</span>
        )}
      </div>
    </Link>
  );
};

export default MovieCard;
