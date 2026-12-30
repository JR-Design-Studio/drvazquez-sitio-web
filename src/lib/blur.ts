import data from "./blur-data.json";

const blurs: Record<string, string | undefined> = data;

/** Tiny blurred copy of a file in public/, made by scripts/blur.mjs. */
export const blurOf = (src: string) => blurs[src];

/** Props that make next/image show the blurred copy until the photo is ready. */
export const placeholderProps = (blurDataURL?: string | null) =>
  blurDataURL ? ({ placeholder: "blur", blurDataURL } as const) : {};
