import { useInfiniteQuery } from "@tanstack/react-query";
import tmdbApi from "../../services/tmdb";
import type { IPaginatedResponse, IPersonSummary } from "../../types";
import getErrorMessage from "../../utils/get-error-message";

interface IUsePopularPeopleParams {
  page: number;
}

const fetchPopularPeople = async ({ page }: IUsePopularPeopleParams) => {
  const response = await tmdbApi.get<IPaginatedResponse<IPersonSummary>>(
    "/person/popular",
    {
      params: {
        page,
      },
    },
  );

  const popularPeopleWithType = response.data.results.map((person) => ({
    ...person,
    media_type: "person" as const,
  }));

  return { ...response.data, results: popularPeopleWithType };
};

const usePopularPeople = () => {
  const {
    data,
    isLoading,
    isFetchingNextPage,
    error,
    fetchNextPage,
    hasNextPage,
  } = useInfiniteQuery({
    queryKey: ["popular-people"],
    queryFn: ({ pageParam }) => fetchPopularPeople({ page: pageParam }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.page < lastPage.total_pages ? lastPage.page + 1 : undefined,
  });

  return {
    popularPeople: data?.pages.flatMap((page) => page.results) ?? [],
    popularPeopleIsLoading: isLoading || isFetchingNextPage,
    popularPeopleError: error ? getErrorMessage(error) : null,
    loadMorePopularPeople: () => fetchNextPage(),
    hasMorePopularPeople: hasNextPage,
  };
};

export default usePopularPeople;
