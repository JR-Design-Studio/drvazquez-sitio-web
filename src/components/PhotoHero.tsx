import Image from "next/image";
import type { ReactNode } from "react";
import { blurOf, placeholderProps } from "@/lib/blur";
import { SIZES } from "@/lib/hero-images";

/** Full-width photo banner with centered content over an optional tint. */
export function PhotoHero({
  src,
  tint = "",
  children,
}: {
  src: string;
  tint?: string;
  children: ReactNode;
}) {
  return (
    <section className="relative flex aspect-[4/3] max-h-[calc(100svh-6rem)] w-full items-center justify-center overflow-hidden sm:aspect-[830/252]">
      <Image
        src={src}
        alt=""
        fill
        preload
        {...placeholderProps(blurOf(src))}
        sizes={SIZES.photoHero}
        className="object-cover"
      />
      <div className={`absolute inset-0 ${tint}`} />
      <div className="relative px-6 text-center">{children}</div>
    </section>
  );
}
