import Image, { getImageProps } from "next/image";
import type { CSSProperties, SyntheticEvent } from "react";
import type { GalleryImage } from "../types";

interface Props {
  photo: GalleryImage;
  sizes: string;
  priority: boolean;
  eager: boolean;
  contained: boolean;
  mobileArtDirection: boolean;
  onLoad: (event: SyntheticEvent<HTMLImageElement>) => void;
  onError: () => void;
}

export default function SlideshowImage({photo,sizes,priority,eager,contained,mobileArtDirection,onLoad,onError}: Props) {
  const mobileSizes = photo.mobileSrc ? `max(100vw, calc(max(100svh, 760px) * ${photo.mobileSrc.width/photo.mobileSrc.height}))` : sizes;
  const mobile = mobileArtDirection && photo.mobileSrc
    ? getImageProps({src:photo.mobileSrc,alt:"",fill:true,quality:85,sizes:mobileSizes}).props
    : null;
  const image = <Image src={photo.src} alt={photo.alt} fill quality={85} sizes={sizes}
    priority={priority} loading={eager ? "eager" : undefined}
    className={mobileArtDirection ? "ba-hero-photo object-cover" : contained ? "ba-photograph object-contain sm:object-cover" : "ba-photograph object-cover"}
    style={mobile ? {"--ba-photo-position":photo.position ?? "center", "--ba-mobile-photo-position":photo.mobilePosition ?? "center top"} as CSSProperties : {objectPosition:photo.position}}
    onLoad={onLoad} onError={onError} />;

  if (!mobile || !photo.mobileSrc) return image;
  return <picture>
      <source media="(max-width:767px)" srcSet={mobile.srcSet} sizes={mobileSizes} />
      {image}
    </picture>;
}
