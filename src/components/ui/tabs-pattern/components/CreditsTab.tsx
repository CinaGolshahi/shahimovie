import type { TCombinedCast, TCombinedCrew } from "../../../../types";
import { MediaCard } from "../../../shared/media-card";

interface ICreditsTabProps {
  Credits: TCombinedCast[] | TCombinedCrew[] | undefined;
}

const Credits = (props: ICreditsTabProps) => {
  const { Credits } = props;
  return (
    <>
      <div className="flex gap-4 overflow-auto p-2 md:grid md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8">
        {Credits?.toSorted((a, b) => b.vote_count - a.vote_count)
          .filter(
            (item, index, array) =>
              array.findIndex((other) => other.id === item.id) === index,
          )
          .map((item) => (
            <MediaCard media={item} className="min-w-5/12" />
          ))}
      </div>
    </>
  );
};

export default Credits;
