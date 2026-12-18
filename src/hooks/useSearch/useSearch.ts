import { useInfiniteQuery } from "@tanstack/react-query";
import tmdbApi from "../../services/tmdb";
import type { IMediaSummary, IPaginatedResponse } from "../../types";
import getErrorMessage from "../../utils/get-error-message";

interface IFetchSearchParams {
  query: string;
  page: number;
}

const fetchSearch = async ({ query, page }: IFetchSearchParams) => {
  const response = await tmdbApi.get<IPaginatedResponse<IMediaSummary>>(
    "/search/multi",
    {
      params: { query, page },
    },
  );
  return response.data;
};

const useSearch = (query: string | undefined | null) => {
  const {
    data,
    isLoading,
    error,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
  } = useInfiniteQuery({
    queryKey: ["search", query],
    queryFn: ({ pageParam }) =>
      fetchSearch({ query: query ?? "", page: pageParam }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.page < lastPage.total_pages ? lastPage.page + 1 : undefined,
    enabled: !!query,
  });

  return {
    searchResults: data?.pages.flatMap((page) => page.results) ?? [],
    searchResultsIsLoading: isLoading || isFetchingNextPage,
    searchResultsError: error ? getErrorMessage(error) : null,
    loadMoreSearchResults: () => fetchNextPage(),
    hasMoreSearchResult: hasNextPage,
  };
};

export default useSearch;
