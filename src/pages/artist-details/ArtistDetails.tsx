import { ChevronRight, ImageOff } from "lucide-react";
import { startTransition, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ArtistDetailsLoader from "../../components/shared/artist-details-loader";
import Breadcrumb from "../../components/ui/breadcrumb";
import ProgressiveImage from "../../components/ui/progressive-image/ProgressiveImage";
import TabsPattern from "../../components/ui/tabs-pattern";
import { CreditsTab } from "../../components/ui/tabs-pattern/components";
import { usePerson, usePersonCombinedCredits } from "../../hooks";
import { formatDate, getAge, getTmdbImageUrl } from "../../utils";
import OverviewModal from "./components";

const ArtistDetails = () => {
  const { id } = useParams<{ id: string }>();
  const { person, personIsLoading } = usePerson({ id: id ?? "" });
  const {
    personCombinedCreditsCast,
    personCombinedCreditsCrew,
    personCombinedCreditsCastIsLoading,
  } = usePersonCombinedCredits({ id: id ?? "" });

  const [overviewModalIsOpen, setOverviewModalIsOpen] = useState(false);

  const overviewModalHandler = () => {
    startTransition(() => setOverviewModalIsOpen((prev) => !prev));
  };

  return (
    <>
      {personIsLoading || personCombinedCreditsCastIsLoading ? (
        <ArtistDetailsLoader />
      ) : (
        <div className="-mt-20 flex flex-col gap-10">
          <title>
            {person?.name ? `${person.name} - ShahiMovie` : "ShahiMovie"}
          </title>

          <div
            style={{
              backgroundImage: `url(${getTmdbImageUrl(person?.profile_path, "w200") ?? ""})`,
            }}
            className="bg-cover bg-center bg-no-repeat"
          >
            <div className="bg-linear-to-b to-gray-950 pt-24 backdrop-blur-3xl backdrop-brightness-50 md:pt-28 xl:pt-16">
              <div className="container mx-auto flex flex-col gap-2 px-4 md:px-2 xl:px-4">
                <Breadcrumb
                  items={[
                    { label: "Home", link: "/" },
                    { label: "Artists", link: "/artists" },
                    { label: person?.name },
                  ]}
                />

                <div className="flex w-full flex-col items-center gap-2 md:flex-row md:gap-4 xl:gap-8">
                  <div className="flex aspect-2/3 w-2/3 items-center justify-center rounded-3xl bg-gray-900 outline outline-gray-900 md:w-1/3 lg:w-1/4 xl:w-1/5">
                    {person?.profile_path ? (
                      <ProgressiveImage
                        placeholderSrc={`${getTmdbImageUrl(person.profile_path, "w200")}`}
                        src={`${getTmdbImageUrl(person.profile_path, "w500")}`}
                        alt={`${person.name}`}
                        className="rounded-3xl"
                      />
                    ) : (
                      <ImageOff className="size-8 stroke-gray-700" />
                    )}
                  </div>
                  <div className="flex flex-col items-center justify-center gap-4 text-center md:w-2/3 md:items-start md:text-start lg:w-3/4 xl:w-2/4">
                    <div className="flex flex-col items-center justify-center gap-2 md:items-start md:text-start">
                      <div className="flex flex-col gap-1">
                        <span className="text-xl font-bold md:text-2xl lg:text-3xl xl:text-4xl">
                          {person?.name}
                        </span>
                        {person?.known_for_department && (
                          <span className="text-sm text-gray-300 italic">
                            {person.known_for_department}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-col flex-wrap items-center justify-center gap-x-6 text-sm text-gray-400 sm:flex-row">
                        {person?.birthday && (
                          <p className="flex gap-6">
                            <span>{formatDate(person?.birthday)}</span>
                            <span className="relative flex items-center before:absolute before:-inset-s-4 before:size-1.5 before:rounded-full before:bg-gray-400">
                              {getAge(person.birthday, person.deathday)}
                            </span>
                          </p>
                        )}

                        {person?.place_of_birth && (
                          <span className="sm:relative sm:flex sm:items-center sm:before:absolute sm:before:-inset-s-4 sm:before:size-1.5 sm:before:rounded-full sm:before:bg-gray-400">
                            {person.place_of_birth}
                          </span>
                        )}
                      </div>

                      {person?.biography && (
                        <span className="line-clamp-6 text-gray-200">
                          {person.biography}
                        </span>
                      )}

                      <button
                        onClick={overviewModalHandler}
                        className="mt-2 flex cursor-pointer items-center gap-1 rounded-full bg-gray-50/10 py-1 ps-3 pe-2 outline outline-gray-50/20 transition-all delay-75 duration-300 hover:bg-gray-50/15"
                      >
                        <span>See More</span>
                        <ChevronRight className="size-4" />
                      </button>

                      {overviewModalIsOpen && (
                        <OverviewModal
                          setOverviewModalIsOpen={setOverviewModalIsOpen}
                          artist={person}
                        />
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-4 pt-0 xl:pt-8">
                  <p className="relative flex items-center ps-8 text-xl font-bold before:absolute before:inset-s-0 before:h-2 before:w-6 before:rounded-full before:bg-blue-600">
                    Known for
                  </p>
                  <div className="flex grid-cols-8 items-stretch gap-4 overflow-auto xl:grid">
                    {person?.known_for_department === "Acting"
                      ? personCombinedCreditsCast
                          ?.toSorted((a, b) => b.vote_count - a.vote_count)
                          .filter(
                            (item, index, array) =>
                              array.findIndex(
                                (other) => other.id === item.id,
                              ) === index,
                          )
                          .slice(0, 8)
                          .map((item) => (
                            <Link
                              key={item.id}
                              to={`/${item.media_type === "movie" ? "movie" : "show"}/${item.id}`}
                              className="flex aspect-2/3 w-full min-w-1/3 flex-col items-center gap-1 rounded-2xl p-2 text-center text-sm transition-all delay-75 duration-300 md:min-w-1/5 lg:min-w-1/6"
                            >
                              {item.poster_path ? (
                                <ProgressiveImage
                                  placeholderSrc={`${getTmdbImageUrl(item.poster_path, "w200")}`}
                                  src={`${getTmdbImageUrl(item.poster_path, "w500")}`}
                                  alt={
                                    item.media_type === "movie"
                                      ? item.title
                                      : item.name
                                  }
                                  zoomOnHover={true}
                                  className="aspect-2/3 rounded-2xl"
                                />
                              ) : (
                                <div className="flex aspect-2/3 w-full items-center justify-center rounded-2xl bg-gray-900">
                                  <ImageOff className="size-8 stroke-gray-700" />
                                </div>
                              )}
                              <span className="line-clamp-1 font-semibold">
                                {item.media_type === "movie"
                                  ? item.title
                                  : item.name}
                              </span>
                              <span className="line-clamp-1 text-gray-500">
                                {item.character}
                              </span>
                            </Link>
                          ))
                      : personCombinedCreditsCrew
                          ?.toSorted((a, b) => b.vote_count - a.vote_count)
                          .filter(
                            (item, index, array) =>
                              array.findIndex(
                                (other) => other.id === item.id,
                              ) === index,
                          )
                          .slice(0, 8)
                          .map((item) => (
                            <Link
                              key={item.id}
                              to={`/${item.media_type === "movie" ? "movie" : "show"}/${item.id}`}
                              className="flex aspect-2/3 w-full min-w-1/3 flex-col items-center gap-1 rounded-2xl p-2 text-center text-sm transition-all delay-75 duration-300 hover:opacity-80 md:min-w-1/5 lg:min-w-1/6"
                            >
                              {item.poster_path ? (
                                <img
                                  src={`${getTmdbImageUrl(item.poster_path, "w200")}`}
                                  alt=""
                                  className="aspect-2/3 w-full rounded-2xl object-cover"
                                />
                              ) : (
                                <div className="flex aspect-2/3 w-full items-center justify-center rounded-2xl bg-gray-900">
                                  <ImageOff className="size-8 stroke-gray-700" />
                                </div>
                              )}
                              <span className="line-clamp-1 font-semibold">
                                {item.media_type === "movie"
                                  ? item.title
                                  : item.name}
                              </span>
                              <span className="line-clamp-1 text-gray-500">
                                {item.job}
                              </span>
                            </Link>
                          ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <TabsPattern
            tabs={[
              {
                label: `${person?.known_for_department === "Acting" ? "Filmography" : "Credits"}`,
                content: (
                  <CreditsTab
                    Credits={
                      person?.known_for_department === "Acting"
                        ? personCombinedCreditsCast
                        : personCombinedCreditsCrew
                    }
                  />
                ),
              },
            ]}
          />
        </div>
      )}
    </>
  );
};

export default ArtistDetails;
