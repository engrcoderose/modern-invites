import Image, { type ImageProps } from "next/image";
export default function GalleryPhoto({ alt, className = "", ...props }: ImageProps) {
  return <Image {...props} alt={alt} className={`ba-photograph ${className}`} quality={85} />;
}
