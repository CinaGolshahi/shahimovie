import { useQuery } from "@tanstack/react-query";
import tmdbApi from "../../services/tmdb";
import type { IMediaSummary, IPaginatedResponse } from "../../types";
import getErrorMessage from "../../utils/get-error-message";

type TTrendingType = "week" | "day";

const fetchTrending = async (type: TTrendingType) => {
  const response = await tmdbApi.get<IPaginatedResponse<IMediaSummary>>(
    `/trending/all/${type}`,
  );
  return response.data.results;
};

const useTrending = (type: TTrendingType) => {
  const {
    data: trending = [],
    isLoading: trendingIsLoading,
    error,
  } = useQuery({
    queryKey: ["trending", type],
    queryFn: () => fetchTrending(type),
  });

  const trendingError = error ? getErrorMessage(error) : null;

  return { trending, trendingIsLoading, trendingError };
};

export default useTrending;
