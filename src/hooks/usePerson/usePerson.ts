import { useQuery } from "@tanstack/react-query";
import tmdbApi from "../../services/tmdb";
import type { IPersonWithExtras } from "../../types";
import getErrorMessage from "../../utils/get-error-message";

const fetchPerson = async (id: string) => {
  const response = await tmdbApi.get<IPersonWithExtras>(`/person/${id}`, {
    params: {
      append_to_response: "combined_credits,images,external_ids",
    },
  });

  const { combined_credits, images, external_ids, ...personData } =
    response.data;

  return {
    personData,
    images,
    external_ids,
    combined_credits,
  };
};

const usePerson = (id: string | undefined) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["person", id],
    queryFn: () => fetchPerson(id ?? ""),
    enabled: !!id,
  });

  return {
    person: data?.personData,
    filmography: data?.combined_credits.cast,
    credits: data?.combined_credits.crew,
    images: data?.images,
    externalIds: data?.external_ids,
    personIsLoading: isLoading,
    personError: error ? getErrorMessage(error) : null,
  };
};

export default usePerson;
