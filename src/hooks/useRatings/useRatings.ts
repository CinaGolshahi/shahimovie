import { useEffect, useState } from "react";
import mdbListApi from "../../services/mdblist";
import type { IMDBMediaDetails, IMDBMediaRating } from "../../types";
import getErrorMessage from "../../utils/get-error-message";

interface IUseScore {
  type: "movie" | "show";
  tmdbId: string | undefined;
}

const useRatings = ({ tmdbId, type }: IUseScore) => {
  const [ratings, setRatings] = useState<IMDBMediaRating[]>([]);
  const [ratingsIsLoading, setRatingsIsLoading] = useState(true);
  const [ratingsError, setRatingsError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRatings = async () => {
      setRatingsIsLoading(true);
      setRatingsError(null);
      try {
        const response = await mdbListApi.get<IMDBMediaDetails>(
          `/tmdb/${type}/${tmdbId}`,
        );
        setRatings(response.data.ratings);
      } catch (error) {
        setRatingsError(getErrorMessage(error));
      } finally {
        setRatingsIsLoading(false);
      }
    };

    fetchRatings();
  }, [tmdbId, type]);

  return { ratings, ratingsIsLoading, ratingsError };
};

export default useRatings;
