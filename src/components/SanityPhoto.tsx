import { createImageUrlBuilder } from "@sanity/image-url";
import Image from "next/image";
import { dataset, projectId } from "@/lib/sanity/config";
import { placeholderProps } from "@/lib/blur";
import type { SanityImage } from "@/lib/sanity/blog";

const builder = createImageUrlBuilder({ projectId, dataset });

/** Photo cropped to width x height around the focus point chosen in Sanity. */
export function sanityImageUrl(image: SanityImage, width: number, height: number) {
  return builder.image(image).width(width).height(height).fit("crop").quality(90).url();
}

export function SanityPhoto({
  image,
  width,
  height,
  sizes,
  alt = "",
  preload,
  className = "",
}: {
  image: SanityImage;
  width: number;
  height: number;
  sizes: string;
  alt?: string;
  preload?: boolean;
  className?: string;
}) {
  return (
    <Image
      src={sanityImageUrl(image, width, height)}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      preload={preload}
      {...placeholderProps(image.lqip)}
      className={`h-auto w-full ${className}`}
    />
  );
}
