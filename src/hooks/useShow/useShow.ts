import { useQuery } from "@tanstack/react-query";
import tmdbApi from "../../services/tmdb";
import type { ITVShowWithExtras } from "../../types";
import getErrorMessage from "../../utils/get-error-message";

const fetchShow = async (id: string) => {
  const response = await tmdbApi.get<ITVShowWithExtras>(`/tv/${id}`, {
    params: {
      append_to_response: "aggregate_credits,recommendations",
    },
  });
  const { aggregate_credits, recommendations, ...show } = response.data;

  return {
    show,
    aggregate_credits,
    recommendations,
  };
};

const useShow = (id: string | undefined) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["show", id],
    queryFn: () => fetchShow(id ?? ""),
    enabled: !!id,
  });

  return {
    show: data?.show,
    cast: data?.aggregate_credits.cast.toSorted((a, b) => a.order - b.order),
    crew: data?.aggregate_credits.crew,
    recommendations: data?.recommendations.results ?? [],
    showIsLoading: isLoading,
    showError: error ? getErrorMessage(error) : null,
  };
};

export default useShow;
