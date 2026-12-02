import { useEffect, useState } from "react";
import mdbListApi from "../../services/mdblist";
import type { IMovieDetails, IMovieRating } from "../../types/mdblist/movie";
import getErrorMessage from "../../utils/get-error-message";

interface IUseScores {
  type: "movie" | "show";
  tmdbId: string | undefined;
}

const useScores = ({ type, tmdbId }: IUseScores) => {
  const [scores, setScores] = useState<IMovieRating[]>();
  const [scoresIsLoading, setScoresIsLoading] = useState(true);
  const [scoresError, setScoresError] = useState<string | null>(null);

  useEffect(() => {
    const fetchScores = async () => {
      setScoresIsLoading(true);
      setScoresError(null);
      try {
        const response = await mdbListApi.get<IMovieDetails>(
          `/tmdb/${type}/${tmdbId}`,
        );
        setScores(response.data.ratings);
      } catch (error) {
        setScoresError(getErrorMessage(error));
      } finally {
        setScoresIsLoading(false);
      }
    };

    fetchScores();
  }, [tmdbId, type]);

  return { scores, scoresIsLoading, scoresError };
};

export default useScores;
