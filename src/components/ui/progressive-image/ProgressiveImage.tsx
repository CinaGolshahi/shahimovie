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
      className={`${className} group relative flex aspect-2/3 w-full items-center justify-center overflow-hidden bg-gray-900 transition-all duration-300 *:size-full *:object-cover *:transition-all *:duration-300`}
    >
      <img
        className={`${isLoad ? "scale-100 blur-none" : "scale-110 blur-3xl"}`}
        src={placeholderSrc}
        alt={alt}
      />

      <img
        className={`${isLoad ? "visible opacity-100" : "invisible opacity-0"} ${zoomOnHover && "group-hover:scale-110"} absolute inset-0 will-change-transform`}
        src={src}
        alt={alt}
        onLoad={() => setIsLoad(true)}
        loading="lazy"
      />
    </div>
  );
};

export default ProgressiveImage;
