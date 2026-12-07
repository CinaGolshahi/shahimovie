import { ImageOff, Tv } from "lucide-react";
import { Link } from "react-router-dom";
import { getTmdbImageUrl, getYearFromDate } from "../../../../utils";
import ProgressiveImage from "../../../ui/progressive-image/ProgressiveImage";
import type { ITVShowCardProps } from "./ShowCard.type";

const ShowCard = (props: ITVShowCardProps) => {
  const { show, className } = props;

  return (
    <Link
      to={`/show/${show.id}`}
      key={show.id}
      className={`${className} group relative aspect-2/3 w-full overflow-hidden rounded-2xl bg-gray-900 outline-2 outline-transparent transition-all delay-75 duration-300 hover:outline-blue-600`}
    >
      {show.poster_path ? (
        <ProgressiveImage
          placeholderSrc={`${getTmdbImageUrl(show.poster_path, "w200")}`}
          src={`${getTmdbImageUrl(show.poster_path, "w500")}`}
          alt={`${show.name}`}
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
          <Tv className="size-4" />
        </div>
        {show.first_air_date && (
          <span>{getYearFromDate(show.first_air_date)}</span>
        )}
      </div>
    </Link>
  );
};

export default ShowCard;
