import { Link, useParams } from "react-router-dom";

import { ImageOff } from "lucide-react";

import { useRatings, useShow } from "../../hooks";

import { formatDate, getTmdbImageUrl, getYearFromDate } from "../../utils";

import { SeasonsTab } from "./components";

import MediaSection from "../../components/common/media-section";
import MediaDetailsLoader from "../../components/shared/media-details-loader";
import RattingBar from "../../components/shared/rating-bar";
import Breadcrumb from "../../components/ui/breadcrumb";
import ProgressiveImage from "../../components/ui/progressive-image/ProgressiveImage";
import TabsPattern from "../../components/ui/tabs-pattern";
import {
  CastTab,
  DetailsTab,
} from "../../components/ui/tabs-pattern/components";

const ShowDetails = () => {
  const { id } = useParams<{ id: string }>();

  const { show, cast, recommendations, showIsLoading } = useShow(id);

  const { ratings, ratingsIsLoading } = useRatings({
    tmdbId: id,
    type: "show",
  });

  return (
    <>
      {showIsLoading ? (
        <MediaDetailsLoader />
      ) : (
        <div className="-mt-20 flex flex-col gap-10">
          <title>
            {show?.name ? `${show.name} - ShahiMovie` : "ShahiMovie"}
          </title>

          <div
            style={{
              backgroundImage: `url(${getTmdbImageUrl(show?.backdrop_path, "w200") ?? ""})`,
            }}
            className="bg-cover bg-center bg-no-repeat"
          >
            <div className="bg-linear-to-b to-gray-950 pt-24 backdrop-blur-lg backdrop-brightness-50 md:pt-28 xl:pt-16">
              <div className="container mx-auto flex flex-col gap-2 px-4 md:px-2 xl:px-4">
                <Breadcrumb
                  items={[
                    { label: "Home", link: "/" },
                    { label: "Shows", link: "/shows" },
                    { label: show?.name },
                  ]}
                />

                <div className="flex w-full flex-col items-center gap-2 md:flex-row md:gap-4 xl:gap-8">
                  <div className="flex aspect-2/3 w-2/3 items-center justify-center rounded-3xl bg-gray-900 outline outline-gray-900 md:w-1/3 lg:w-1/4 xl:w-1/5">
                    {show?.poster_path ? (
                      <ProgressiveImage
                        placeholderSrc={`${getTmdbImageUrl(show.poster_path, "w200")}`}
                        src={`${getTmdbImageUrl(show.poster_path, "w500")}`}
                        alt={`${show.name}`}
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
                          {show?.name}
                        </span>
                        {show?.tagline && (
                          <span className="text-sm text-gray-300 italic">
                            {show.tagline}
                          </span>
                        )}
                      </div>
                      <div className="text-sm text-gray-300">
                        {show?.genres &&
                          show?.genres.map((genre, index) => (
                            <span key={genre.id}>
                              <span>{genre.name}</span>
                              {index < show?.genres.length - 1 && ", "}
                            </span>
                          ))}
                      </div>
                      <div className="flex flex-col flex-wrap items-center justify-center gap-x-6 text-sm text-gray-400 sm:flex-row">
                        <p className="flex gap-6 *:not-first:relative *:not-first:flex *:not-first:items-center *:not-first:before:absolute *:not-first:before:-inset-s-4 *:not-first:before:size-1.5 *:not-first:before:rounded-full *:not-first:before:bg-gray-400">
                          {show?.first_air_date && (
                            <span>
                              {getYearFromDate(show?.first_air_date)}
                              {"=>"}
                              {getYearFromDate(show?.last_air_date)}
                            </span>
                          )}
                          {show?.seasons && (
                            <span>
                              {show.seasons.length}
                              {show.seasons.length > 1 ? " Seasons" : " Season"}
                            </span>
                          )}
                          {show?.status && <span>{show.status}</span>}
                        </p>
                        {show?.production_countries && (
                          <span className="sm:relative sm:flex sm:items-center sm:before:absolute sm:before:-inset-s-4 sm:before:size-1.5 sm:before:rounded-full sm:before:bg-gray-400">
                            {show?.production_countries.map(
                              (country, index) => (
                                <span key={country.iso_3166_1}>
                                  <span>{country.name}</span>
                                  {index <
                                    show?.production_countries.length - 1 &&
                                    ", "}
                                </span>
                              ),
                            )}
                          </span>
                        )}
                      </div>
                    </div>

                    <RattingBar
                      ratings={ratings}
                      ratingsIsLoading={ratingsIsLoading}
                    />

                    {show?.overview && (
                      <span className="text-gray-200 xl:pe-36">
                        {show.overview}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-4 pt-0 xl:pt-8">
                  <p className="relative flex items-center ps-8 text-xl font-bold before:absolute before:inset-s-0 before:h-2 before:w-6 before:rounded-full before:bg-blue-600">
                    Top Stars
                  </p>
                  <div className="flex grid-cols-8 items-stretch gap-4 overflow-auto xl:grid">
                    {cast?.slice(0, 8).map((artist) => (
                      <Link
                        key={artist.id}
                        to={`/artist/${artist.id}`}
                        className="flex aspect-2/3 w-full min-w-1/3 flex-col items-center gap-1 rounded-2xl p-2 text-center text-sm transition-all delay-75 duration-300 md:min-w-1/5 lg:min-w-1/6"
                      >
                        {artist.profile_path ? (
                          <ProgressiveImage
                            placeholderSrc={`${getTmdbImageUrl(artist.profile_path, "w200")}`}
                            src={`${getTmdbImageUrl(artist.profile_path, "w500")}`}
                            alt={`${artist.name}`}
                            zoomOnHover={true}
                            className="aspect-square rounded-full"
                          />
                        ) : (
                          <div className="flex aspect-square w-full items-center justify-center rounded-full bg-gray-800">
                            <ImageOff className="size-8 stroke-gray-700" />
                          </div>
                        )}
                        <span className="line-clamp-1 font-semibold">
                          {artist.name}
                        </span>
                        <span className="line-clamp-1 text-gray-500">
                          {artist.roles.map((role, index) => (
                            <span key={role.credit_id}>
                              <span>{role.character}</span>
                              {index < artist.roles.length - 1 && " / "}
                            </span>
                          ))}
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
                label: "Details",
                content: (
                  <DetailsTab
                    items={[
                      { label: "Status:", value: show?.status },
                      {
                        label: "First Air Date:",
                        value: formatDate(show?.first_air_date),
                      },
                      {
                        label: "Last Air Date:",
                        value: formatDate(show?.last_air_date),
                      },
                      {
                        label: "Created By:",
                        value: `${show?.created_by.map((creator) => ` ${creator.name}`)}`,
                      },
                      {
                        label: "Number of Seasons:",
                        value: `${show?.number_of_seasons}`,
                      },
                      {
                        label: "Number of Episodes:",
                        value: `${show?.number_of_episodes}`,
                      },
                      {
                        label: "Countries:",
                        value: `${show?.production_countries.map((country) => ` ${country.name}`)}`,
                      },
                      {
                        label: "Languages:",
                        value: `${show?.spoken_languages.map((language, index) => `${language.name}${index < show?.spoken_languages.length - 1 ? ", " : ""}`)}`,
                      },
                    ]}
                  />
                ),
              },
              { label: "Seasons", content: <SeasonsTab id={`${id}`} /> },
              {
                label: "Cast",
                content: (
                  <CastTab cast={cast} creditsIsLoading={showIsLoading} />
                ),
              },
            ]}
          />
          <MediaSection
            title="Recommendations"
            loading={showIsLoading}
            media={recommendations}
          />
        </div>
      )}
    </>
  );
};

export default ShowDetails;
