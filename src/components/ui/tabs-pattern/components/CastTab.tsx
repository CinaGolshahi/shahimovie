import type { ICastMember } from "../../../../types";
import PersonCard from "../../../shared/media-card/person-card";

interface ICastTabProps {
  cast: ICastMember[] | undefined;
  creditsIsLoading: boolean;
}
const CastTab = (props: ICastTabProps) => {
  const { cast, creditsIsLoading } = props;
  return (
    <>
      {creditsIsLoading ? (
        <div className=""></div>
      ) : (
        <>
          <div className="flex gap-4 overflow-auto p-2 md:grid md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8">
            {cast?.map((member) => (
              <PersonCard
                person={member}
                subtitle={member.character}
                className="min-w-5/12"
              />
            ))}
          </div>
        </>
      )}
    </>
  );
};

export default CastTab;
