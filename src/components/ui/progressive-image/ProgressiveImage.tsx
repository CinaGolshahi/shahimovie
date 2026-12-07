import { useState } from "react";

interface IProgressiveImageProps {
  src: string;
  placeholderSrc: string;
  alt: string;
  className?: string;
  zoomOnHover?: boolean;
}

const ProgressiveImage = (props: IProgressiveImageProps) => {
  const { alt, placeholderSrc, src, className, zoomOnHover = false } = props;
  const [isLoad, setIsLoad] = useState(false);

  return (
    <div
      className={`${className} group relative aspect-2/3 w-full overflow-hidden object-cover *:size-full`}
    >
      <img
        className={`${className} ${isLoad ? "scale-100 blur-none" : "scale-110 blur-3xl"} transition-all duration-300`}
        src={placeholderSrc}
        alt={alt}
        loading="lazy"
      />

      <img
        className={`${className} ${isLoad ? "visible opacity-100" : "invisible opacity-0"} ${zoomOnHover && "group-hover:scale-105"} absolute inset-0 transition-all delay-75 duration-300`}
        src={src}
        alt={alt}
        onLoad={() => setIsLoad(true)}
        loading="lazy"
      />
    </div>
  );
};

export default ProgressiveImage;
