import { ImageOff } from "lucide-react";
import { Link } from "react-router-dom";
import { getTmdbImageUrl } from "../../../../utils";
import ProgressiveImage from "../../../ui/progressive-image/ProgressiveImage";
import type { IPersonCardProps } from "./PersonCard.type";

const PersonCard = (props: IPersonCardProps) => {
  const { person, subtitle, className } = props;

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

      <div className="absolute inset-0 bottom-0 flex flex-col justify-end gap-1 bg-linear-to-b to-gray-950 px-3 pb-2 text-gray-50 transition-all duration-300 group-hover:pb-0 group-hover:opacity-0">
        <span className="text-sm font-bold">{person.name}</span>
        <span className="line-clamp-1 text-xs text-gray-300">{subtitle}</span>
      </div>
    </Link>
  );
};

export default PersonCard;
