import { useInfiniteQuery } from "@tanstack/react-query";
import tmdbApi from "../../services/tmdb";
import type { IPaginatedResponse, ITVShowSummary } from "../../types";
import getErrorMessage from "../../utils/get-error-message";

type TvSortField = "popularity" | "first_air_date" | "original_name";
type SortDirection = "asc" | "desc";
export type TVSortBy = `${TvSortField}.${SortDirection}`;

interface IUseDiscoverShowsOptions {
  sortBy?: TVSortBy;
  page?: number;
}

const fetchShows = async ({ sortBy, page }: IUseDiscoverShowsOptions) => {
  const response = await tmdbApi.get<IPaginatedResponse<ITVShowSummary>>(
    "/discover/tv",
    {
      params: {
        sort_by: sortBy,
        "first_air_date.lte": new Date().toISOString().split("T")[0],
        page,
      },
    },
  );

  const showsWithType = response.data.results.map((show) => ({
    ...show,
    media_type: "tv" as const,
  }));

  return { ...response.data, results: showsWithType };
};

const useShows = ({ sortBy }: IUseDiscoverShowsOptions) => {
  const {
    data,
    isLoading,
    isFetchingNextPage,
    error,
    fetchNextPage,
    hasNextPage,
  } = useInfiniteQuery({
    queryKey: ["shows", sortBy],
    queryFn: ({ pageParam }) => fetchShows({ sortBy, page: pageParam }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.page < lastPage.total_pages ? lastPage.page + 1 : undefined,
  });

  return {
    shows: data?.pages.flatMap((page) => page.results) ?? [],
    showsIsLoading: isLoading || isFetchingNextPage,
    showsError: error ? getErrorMessage(error) : null,
    loadMoreShows: () => fetchNextPage(),
    hasMoreShows: hasNextPage,
  };
};

export default useShows;
