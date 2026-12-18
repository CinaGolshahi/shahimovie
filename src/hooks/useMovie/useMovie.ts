import { useQuery } from "@tanstack/react-query";
import tmdbApi from "../../services/tmdb";
import type { IMovieWithExtras } from "../../types";
import getErrorMessage from "../../utils/get-error-message";



const fetchMovie = async (id: string) => {
  const response = await tmdbApi.get<IMovieWithExtras>(`/movie/${id}`, {
    params: {
      append_to_response: "credits,recommendations",
    },
  });
  const { credits, recommendations, ...movie } = response.data;

  return {
    movie,
    credits,
    recommendations,
  };
};

const useMovie = (id: string | undefined) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["movie", id],
    queryFn: () => fetchMovie(id ?? ""),
    enabled: !!id,
  });

  return {
    movie: data?.movie,
    cast: data?.credits.cast.toSorted((a, b) => a.order - b.order),
    crew: data?.credits.crew,
    recommendations: data?.recommendations.results ?? [],
    movieError: error ? getErrorMessage(error) : null,
    movieIsLoading: isLoading,
  };
};

export default useMovie;
