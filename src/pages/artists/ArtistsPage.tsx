import { MediaCardLoader } from "../../components/shared/media-card";
import PersonCard from "../../components/shared/media-card/person-card";
import Breadcrumb from "../../components/ui/breadcrumb";
import { usePopularPeople } from "../../hooks";

const ArtistsPage = () => {
  const {
    popularPeople,
    popularPeopleIsLoading,
    hasMorePopularPeople,
    loadMorePopularPeople,
  } = usePopularPeople();

  return (
    <div className="container mx-auto flex flex-col gap-2 p-2 pt-6 xl:-mt-4 xl:px-8 xl:pt-0">
      <title>Artists - ShahiMovie</title>
      <Breadcrumb
        items={[{ label: "Home", link: "/" }, { label: "Artists" }]}
      />
      {popularPeopleIsLoading && popularPeople.length === 0 ? (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-2 xl:grid-cols-5">
          {Array.from({ length: 16 }, (_, index) => (
            <MediaCardLoader key={index} />
          ))}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-2 xl:grid-cols-5">
            {popularPeople.map((person) => (
              <PersonCard
                key={person.id}
                person={person}
                subtitle={`${person.known_for.map((item) =>
                  item.media_type === "movie"
                    ? ` ${item.title}`
                    : ` ${item.name}`,
                )}`}
              />
            ))}
          </div>
          {hasMorePopularPeople && (
            <button
              onClick={loadMorePopularPeople}
              disabled={popularPeopleIsLoading}
              className="w-full cursor-pointer rounded-xl bg-blue-600 py-3 disabled:cursor-not-allowed disabled:bg-blue-900"
            >
              {popularPeopleIsLoading ? "Loading..." : "See More"}
            </button>
          )}
        </>
      )}
    </div>
  );
};

export default ArtistsPage;
