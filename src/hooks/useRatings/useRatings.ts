import { useQuery } from "@tanstack/react-query";
import mdbListApi from "../../services/mdblist";
import type { IMDBMediaDetails } from "../../types";
import getErrorMessage from "../../utils/get-error-message";

interface IUseRating {
  type: "movie" | "show";
  tmdbId: string | undefined;
}

const fetchRatings = async ({ tmdbId, type }: IUseRating) => {
  const response = await mdbListApi.get<IMDBMediaDetails>(
    `/tmdb/${type}/${tmdbId}`,
  );

  return response;
};

const useRatings = ({ tmdbId, type }: IUseRating) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["rating", tmdbId, type],
    queryFn: () => fetchRatings({ tmdbId, type }),
  });

  return {
    ratings: data?.data.ratings,
    ratingsIsLoading: isLoading,
    ratingsError: error ? getErrorMessage(error) : null,
  };
};

export default useRatings;
