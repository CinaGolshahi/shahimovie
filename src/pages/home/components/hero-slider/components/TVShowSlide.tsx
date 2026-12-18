import { ImageOff, Tv } from "lucide-react";
import { Link } from "react-router-dom";
import ProgressiveImage from "../../../../../components/ui/progressive-image/ProgressiveImage";
import type { ITVShowSummary } from "../../../../../types";
import { getTmdbImageUrl, getYearFromDate } from "../../../../../utils";

interface ITVShowSlide {
  show: ITVShowSummary;
}

const TVShowSlide = ({ show }: ITVShowSlide) => {
  return (
    <Link to={`/show/${show.id}`}>
      {show.backdrop_path && show.poster_path ? (
        <div className="relative size-full">
          <ProgressiveImage
            src={`${getTmdbImageUrl(show.backdrop_path, "w200")}`}
            alt={show.name}
            className="hidden size-full sm:block"
          />

          <div className="absolute inset-0 flex items-end gap-6 bg-linear-to-bl to-gray-950 backdrop-blur-lg sm:p-20">
            <ProgressiveImage
              alt={show.name}
              placeholderSrc={`${getTmdbImageUrl(show.poster_path, "w200")}`}
              src={`${getTmdbImageUrl(show.poster_path, "w500")}`}
              className="h-full sm:h-fit sm:w-1/5 sm:rounded-xl sm:outline sm:outline-gray-900"
            />
            <div className="hidden flex-col items-start gap-2 pb-6 sm:flex xl:gap-4">
              <p className="text-xl font-bold lg:text-2xl xl:text-4xl">
                {show.name}
              </p>
              <div className="flex items-center gap-1 xl:gap-2">
                <div>
                  <Tv className="size-4 xl:mb-0.5 xl:size-5" />
                </div>
                {show.first_air_date && (
                  <span className="xl:text-xl">
                    {getYearFromDate(show.first_air_date)}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex size-full items-center justify-center">
          <ImageOff className="size-10 stroke-gray-700" />
        </div>
      )}

      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-1 px-2 py-1 text-gray-300 md:hidden">
        <div>
          <Tv className="size-4" />
        </div>
        {show.first_air_date && (
          <span>{getYearFromDate(show.first_air_date)}</span>
        )}
      </div>
    </Link>
  );
};

export default TVShowSlide;
