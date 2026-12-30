import Image from "next/image";
import type { ReactNode } from "react";
import { SKELETON } from "@/lib/skeleton";
import { SIZES } from "@/lib/hero-images";

/** Full-width photo banner with centered content over an optional tint. */
export function PhotoHero({
  src,
  tint = "",
  position,
  children,
}: {
  src: string;
  tint?: string;
  /** Part of the photo to keep in view, as in CSS `object-position`. */
  position?: string;
  children: ReactNode;
}) {
  return (
    <section className="relative flex aspect-[4/3] max-h-[calc(100svh-6rem)] w-full items-center justify-center overflow-hidden sm:aspect-[830/252]">
      <Image
        src={src}
        alt=""
        fill
        preload
        placeholder={SKELETON}
        sizes={SIZES.photoHero}
        className="object-cover"
        style={{ objectPosition: position }}
      />
      <div className={`absolute inset-0 ${tint}`} />
      <div className="relative px-6 text-center">{children}</div>
    </section>
  );
}
