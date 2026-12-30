"use client";

import { useEffect } from "react";

export type WarmImage = { src: string; srcSet?: string; sizes?: string };

/** Kept referenced so the browser does not drop them from memory. */
const warm: HTMLImageElement[] = [];

/**
 * Downloads the main photo of the other pages once this one has finished, so
 * changing page shows it at once. Skipped on slow or data-saving connections.
 */
export function ImageWarmup({ images }: { images: WarmImage[] }) {
  useEffect(() => {
    const { connection } = navigator as { connection?: { saveData?: boolean; effectiveType?: string } };
    if (warm.length || connection?.saveData || /2g|3g/.test(connection?.effectiveType ?? "")) return;

    let stopped = false;
    const start = async () => {
      for (const { src, srcSet, sizes } of images) {
        if (stopped) return;
        const img = new window.Image();
        warm.push(img);
        img.fetchPriority = "low";
        if (sizes) img.sizes = sizes;
        if (srcSet) img.srcset = srcSet;
        img.src = src;
        await img.decode().catch(() => {});
      }
    };
    const timer = { id: 0 };
    const wait = () => (timer.id = window.setTimeout(start, 1000));
    if (document.readyState === "complete") wait();
    else window.addEventListener("load", wait, { once: true });
    return () => {
      stopped = true;
      clearTimeout(timer.id);
      window.removeEventListener("load", wait);
    };
  }, [images]);

  return null;
}
