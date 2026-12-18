import InfiniteScroll from "../../components/common/infinite-scroll";
import { MediaCardLoader } from "../../components/shared/media-card";
import ShowCard from "../../components/shared/media-card/show-card";
import Breadcrumb from "../../components/ui/breadcrumb";
import { useShows } from "../../hooks";

const ShowsPage = () => {
  const { hasMoreShows, shows, showsIsLoading, loadMoreShows } = useShows({});

  return (
    <div className="container mx-auto flex flex-col gap-2 p-2 pt-6 xl:-mt-4 xl:px-8 xl:pt-0">
      <title>TV Shows - ShahiMovie</title>
      <Breadcrumb items={[{ label: "Home", link: "/" }, { label: "Shows" }]} />
      {showsIsLoading && shows.length === 0 ? (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-2 xl:grid-cols-5">
          {Array.from({ length: 10 }, (_, index) => (
            <MediaCardLoader key={index} />
          ))}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-2 xl:grid-cols-5">
            {shows.map((show) => (
              <ShowCard key={show.id} show={show} />
            ))}
          </div>

          <InfiniteScroll
            hasMore={hasMoreShows}
            isLoading={showsIsLoading}
            onLoadMore={loadMoreShows}
          />
        </>
      )}
    </div>
  );
};

export default ShowsPage;
