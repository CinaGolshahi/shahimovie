import { useQuery } from "@tanstack/react-query";
import tmdbApi from "../../services/tmdb";
import type { ISeasonDetails } from "../../types";
import getErrorMessage from "../../utils/get-error-message";

interface IUseSeason {
  id: string;
  seasonNumber: number;
}

const fetchSeason = async ({ id, seasonNumber }: IUseSeason) => {
  const response = await tmdbApi.get<ISeasonDetails>(
    `/tv/${id}/season/${seasonNumber}`,
  );

  return response.data;
};

const useSeason = ({ id, seasonNumber }: IUseSeason) => {
  const {
    data: season,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["season", id, seasonNumber],
    queryFn: () => fetchSeason({ id, seasonNumber }),
  });

  return {
    season,
    seasonIsLoading: isLoading,
    seasonError: error ? getErrorMessage(error) : null,
  };
};

export default useSeason;
