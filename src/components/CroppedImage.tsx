import Image from "next/image";
import type { CSSProperties } from "react";
import { SKELETON } from "@/lib/skeleton";

/** Crop rectangle in source-image fractions: [x, y, width, height]. */
export type Crop = readonly [number, number, number, number];

export type CroppedAsset = {
  src: string;
  width: number;
  height: number;
  /** Visible region of the source image, as masked in Figma. */
  crop: Crop;
  /** Width / height of the visible frame in Figma. */
  aspect: number;
  /** Figure without background: it has no rectangle to fill while it loads. */
  cutout?: boolean;
};

/** `sizes` for the whole image, which is 1/w times wider than its frame. */
export const croppedSizes = ({ crop: [, , w] }: CroppedAsset, sizes: string) =>
  sizes
    .split(",")
    .map((part) =>
      part.replace(/(\d+(?:\.\d+)?)(vw|px)\s*$/, (_, n, unit) => `${Math.ceil(Number(n) / w)}${unit}`),
    )
    .join(",");

/**
 * Renders exactly the region of an image that is visible in the Figma design.
 * The wrapper takes the frame's aspect ratio and the image is scaled and
 * offset so that `crop` fills it, reproducing the Figma mask 1:1.
 */
export function CroppedImage({
  asset,
  alt = "",
  sizes,
  className = "",
  imgClassName = "",
  preload,
  style,
}: {
  asset: CroppedAsset;
  alt?: string;
  /** Rendered width of the wrapper, e.g. "(min-width: 768px) 40vw, 100vw". */
  sizes: string;
  className?: string;
  imgClassName?: string;
  preload?: boolean;
  style?: CSSProperties;
}) {
  const [x, y, w, h] = asset.crop;

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ aspectRatio: asset.aspect, ...style }}
    >
      <Image
        src={asset.src}
        alt={alt}
        width={asset.width}
        height={asset.height}
        sizes={croppedSizes(asset, sizes)}
        preload={preload}
        placeholder={asset.cutout ? "empty" : SKELETON}
        className={`absolute max-w-none ${imgClassName}`}
        style={{
          left: `${(-x / w) * 100}%`,
          top: `${(-y / h) * 100}%`,
          width: `${100 / w}%`,
          height: `${100 / h}%`,
        }}
      />
    </div>
  );
}
