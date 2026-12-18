import { useInfiniteQuery } from "@tanstack/react-query";
import tmdbApi from "../../services/tmdb";
import type { IMovieSummary, IPaginatedResponse } from "../../types";
import getErrorMessage from "../../utils/get-error-message";

type MovieSortField = "popularity" | "primary_release_date" | "title";
type SortDirection = "asc" | "desc";
export type MoviesSortBy = `${MovieSortField}.${SortDirection}`;

interface IUseMoviesParams {
  sortBy?: MoviesSortBy;
  page?: number;
}

const fetchMovies = async ({ sortBy, page }: IUseMoviesParams) => {
  const response = await tmdbApi.get<IPaginatedResponse<IMovieSummary>>(
    "/discover/movie",
    {
      params: {
        sort_by: sortBy,
        "primary_release_date.lte": new Date(),
        page,
      },
    },
  );

  const moviesWithType = response.data.results.map((movie) => ({
    ...movie,
    media_type: "movie" as const,
  }));

  return { ...response.data, results: moviesWithType };
};

const useMovies = ({ sortBy }: IUseMoviesParams) => {
  const {
    data,
    isLoading,
    isFetchingNextPage,
    error,
    fetchNextPage,
    hasNextPage,
  } = useInfiniteQuery({
    queryKey: ["movies", sortBy],
    queryFn: ({ pageParam }) => fetchMovies({ sortBy, page: pageParam }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.page < lastPage.total_pages ? lastPage.page + 1 : undefined,
  });

  return {
    movies: data?.pages.flatMap((page) => page.results) ?? [],
    moviesIsLoading: isLoading || isFetchingNextPage,
    moviesError: error ? getErrorMessage(error) : null,
    loadMoreMovies: () => fetchNextPage(),
    hasMoreMovies: hasNextPage,
  };
};

export default useMovies;
