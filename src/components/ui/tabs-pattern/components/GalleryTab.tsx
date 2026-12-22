import { Link } from "react-router-dom";
import type { IProfileImage } from "../../../../types";
import { getTmdbImageUrl } from "../../../../utils";
import ProgressiveImage from "../../progressive-image/ProgressiveImage";

interface GalleryProps {
  profiles: IProfileImage[] | undefined;
}
const GalleryTab = ({ profiles }: GalleryProps) => {
  return (
    <div className="flex gap-4 overflow-auto p-2 *:min-w-5/12 *:overflow-hidden *:rounded-xl md:grid md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8">
      {profiles?.map((profile) => (
        <Link
          to={`${getTmdbImageUrl(profile.file_path, "original")}`}
          target="_blank"
        >
          <ProgressiveImage
            placeholderSrc={`${getTmdbImageUrl(profile.file_path, "w200")}`}
            src={`${getTmdbImageUrl(profile.file_path, "w500")}`}
            alt=""
          />
        </Link>
      ))}
    </div>
  );
};

export default GalleryTab;
