import type { IProfileImage } from "../../../../types";
import { getTmdbImageUrl } from "../../../../utils";
import ProgressiveImage from "../../progressive-image/ProgressiveImage";

interface GalleryProps {
  profiles: IProfileImage[] | undefined;
}
const GalleryTab = ({ profiles }: GalleryProps) => {
  return (
    <div className="grid grid-cols-6 gap-4 *:rounded-xl">
      {profiles?.map((profile) => (
        <ProgressiveImage
          placeholderSrc={`${getTmdbImageUrl(profile.file_path, "w200")}`}
          src={`${getTmdbImageUrl(profile.file_path, "w500")}`}
          alt=""
        />
      ))}
    </div>
  );
};

export default GalleryTab;
