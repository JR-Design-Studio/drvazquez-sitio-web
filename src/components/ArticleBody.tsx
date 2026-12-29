import { PortableText, type PortableTextComponents } from "@portabletext/react";
import Link from "next/link";
import type { PortableTextBlock } from "@portabletext/react";
import type { SanityImage } from "@/lib/sanity/blog";
import { SanityPhoto } from "./SanityPhoto";

type BodyImage = SanityImage & { alt?: string; caption?: string };

/** Original proportions, read from the asset id: image-<hash>-<w>x<h>-<ext>. */
function size(image: SanityImage) {
  const [w, h] = image.asset._ref.split("-")[2].split("x").map(Number);
  const { left = 0, right = 0, top = 0, bottom = 0 } = image.crop ?? {};
  const width = Math.min(1472, Math.round(w * (1 - left - right)));
  return { width, height: Math.round((width * h * (1 - top - bottom)) / (w * (1 - left - right))) };
}

const components: PortableTextComponents = {
  block: {
    h2: ({ children }) => (
      <h2 className="pt-4 font-spartan text-[24px] leading-tight font-bold lg:text-[30px]">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="pt-2 font-spartan text-[20px] leading-tight font-bold lg:text-[24px]">
        {children}
      </h3>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-mist pl-5 font-serif text-[24px] leading-snug italic lg:text-[28px]">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="list-disc space-y-2 pl-6 marker:text-[#486ea5]">{children}</ul>
    ),
    number: ({ children }) => (
      <ol className="list-decimal space-y-2 pl-6 marker:text-[#486ea5]">{children}</ol>
    ),
  },
  marks: {
    link: ({ children, value }) => (
      <Link href={value?.href ?? "#"} className="font-bold underline hover:no-underline">
        {children}
      </Link>
    ),
  },
  types: {
    image: ({ value }: { value: BodyImage }) =>
      value.asset ? (
        <figure className="py-2">
          <SanityPhoto
            image={value}
            {...size(value)}
            alt={value.alt}
            sizes="(min-width: 784px) 736px, 100vw"
          />
          {value.caption && <figcaption className="mt-2 text-[14px]">{value.caption}</figcaption>}
        </figure>
      ) : null,
  },
};

export function ArticleBody({ value }: { value: PortableTextBlock[] }) {
  return (
    <div className="mt-8 space-y-4 font-open text-[16px] leading-relaxed lg:text-[18px]">
      <PortableText value={value} components={components} />
    </div>
  );
}
