import { ImageOff } from "lucide-react";
import { Link } from "react-router-dom";
import { getTmdbImageUrl } from "../../../../utils";
import ProgressiveImage from "../../../ui/progressive-image/ProgressiveImage";
import type { IPersonCardProps } from "./PersonCard.type";

const PersonCard = (props: IPersonCardProps) => {
  const { person, className } = props;

  return (
    <Link
      to={`/artist/${person.id}`}
      key={person.id}
      className={`${className} group relative aspect-2/3 w-full overflow-hidden rounded-2xl bg-gray-900 outline-2 outline-transparent transition-all delay-75 duration-300 hover:outline-blue-600`}
    >
      {person.profile_path ? (
        <ProgressiveImage
          placeholderSrc={`${getTmdbImageUrl(person.profile_path, "w200")}`}
          src={`${getTmdbImageUrl(person.profile_path, "w500")}`}
          alt={`${person.name}`}
          zoomOnHover={true}
          className="rounded-2xl"
        />
      ) : (
        <div className="flex size-full items-center justify-center">
          <ImageOff className="size-10 stroke-gray-700" />
        </div>
      )}

      <div className="absolute inset-0 bottom-0 flex items-end justify-between bg-linear-to-b px-3 pb-2 text-gray-50 transition-all duration-300">
        <span className="text-xl font-bold">{person.name}</span>
      </div>
    </Link>
  );
};

export default PersonCard;
