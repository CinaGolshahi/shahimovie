import { ImageOff } from "lucide-react";
import { Link } from "react-router-dom";
import type { TCombinedCast, TCombinedCrew } from "../../../../types";
import { getTmdbImageUrl } from "../../../../utils";
import ProgressiveImage from "../../progressive-image/ProgressiveImage";

interface ICreditsTabProps {
  Credits: TCombinedCast[] | TCombinedCrew[] | undefined;
}

const Credits = (props: ICreditsTabProps) => {
  const { Credits } = props;
  return (
    <>
      <div className="flex overflow-auto md:grid md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8">
        {Credits?.toSorted((a, b) => b.vote_count - a.vote_count)
          .filter(
            (item, index, array) =>
              array.findIndex((other) => other.id === item.id) === index,
          )
          .map((item) => (
            <Link
              key={item.id}
              to={`/${item.media_type === "movie" ? "movie" : "show"}/${item.id}`}
              className="flex aspect-2/3 w-full min-w-1/3 flex-col items-center gap-1 rounded-2xl p-2 text-center text-sm transition-all delay-75 duration-300 hover:opacity-80 md:min-w-1/5 lg:min-w-1/6"
            >
              {item.poster_path ? (
                <ProgressiveImage
                  placeholderSrc={`${getTmdbImageUrl(item.poster_path, "w200")}`}
                  src={`${getTmdbImageUrl(item.poster_path, "w500")}`}
                  alt={item.media_type === "movie" ? item.title : item.name}
                  zoomOnHover={true}
                  className="rounded-2xl"
                />
              ) : (
                <div className="flex aspect-2/3 w-full items-center justify-center rounded-2xl bg-gray-900">
                  <ImageOff className="size-8 stroke-gray-700" />
                </div>
              )}
              <span className="line-clamp-1 font-semibold">
                {item.media_type === "movie" ? item.title : item.name}
              </span>
              <span className="line-clamp-1 text-gray-500">
                {"character" in item ? item.character : item.job}
              </span>
            </Link>
          ))}
      </div>
    </>
  );
};

export default Credits;
