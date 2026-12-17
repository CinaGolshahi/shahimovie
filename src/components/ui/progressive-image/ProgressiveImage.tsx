import { useState } from "react";

interface IProgressiveImageProps {
  src: string;
  placeholderSrc?: string;
  alt: string;
  className?: string;
  zoomOnHover?: boolean;
}

const ProgressiveImage = (props: IProgressiveImageProps) => {
  const { alt, placeholderSrc, src, className, zoomOnHover = false } = props;
  const [mainPicIsLoad, setMainPicIsLoad] = useState(false);
  const [placeholderPicIsLoad, setPlaceholderPicIsLoad] = useState(false);

  return (
    <div
      className={`${className} group relative flex aspect-2/3 w-full items-center justify-center overflow-hidden bg-gray-900 transition-all duration-300 *:size-full *:object-cover *:transition-all *:duration-300`}
    >
      {placeholderSrc && (
        <img
          className={`${placeholderPicIsLoad ? "opacity-100" : "opacity-0"} ${mainPicIsLoad ? "scale-100 blur-none" : "scale-110 blur-3xl"}`}
          src={placeholderSrc}
          alt={alt}
          onLoad={() => setPlaceholderPicIsLoad(true)}
        />
      )}

      <img
        className={`${mainPicIsLoad ? "visible opacity-100" : "invisible opacity-0"} ${zoomOnHover && "group-hover:scale-110"} absolute inset-0 will-change-transform`}
        src={src}
        alt={alt}
        onLoad={() => setMainPicIsLoad(true)}
        loading="lazy"
      />
    </div>
  );
};

export default ProgressiveImage;
