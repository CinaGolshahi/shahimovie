import type { IMDBMediaRating } from "../../../types";
import ratingConfig from "../../common/rating-color/rating-config";

interface IRatingBarProps {
  ratings: IMDBMediaRating[] | undefined;
  ratingsIsLoading: boolean | undefined;
  className?: string;
}

const RatingBar = (props: IRatingBarProps) => {
  const { ratings, className } = props;

  const supportedRatings = ratings?.filter(
    (item) =>
      ["imdb", "tmdb", "tomatoes"].includes(item.source) && item.value !== null,
  );

  if (!supportedRatings?.length) return null;

  return (
    <div
      className={`${className} flex flex-wrap items-center gap-x-4 rounded-full`}
    >
      {ratings?.map((item) => {
        const config = ratingConfig[item.source];

        if (!config || item.value === null) return null;

        const { Icon, Rating } = config;

        return (
          <div key={item.source} className="flex items-center gap-2">
            <Icon
              className={`size-5 ${item.source === "imdb" && "bg-[#F5C518] fill-black"}`}
            />
            <Rating rating={item.value} />
          </div>
        );
      })}
    </div>
  );
};

export default RatingBar;
