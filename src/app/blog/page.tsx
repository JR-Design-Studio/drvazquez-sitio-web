import type { Metadata } from "next";
import Link from "next/link";
import { BlogGrid } from "@/components/BlogGrid";
import { ClockIcon } from "@/components/ClockIcon";
import { CroppedImage } from "@/components/CroppedImage";
import { ARTICLES, articleHref } from "@/lib/blog";
import { readingMinutes } from "@/lib/blog-content";

export const metadata: Metadata = {
  title: "Blog",
};

export default function BlogPage() {
  const [featured] = ARTICLES;

  return (
    <div className="section-x py-8 text-navy lg:pt-10 lg:pb-20">
      <h1 className="sr-only">Blog</h1>

      {/* Artículo destacado */}
      <article className="group relative grid bg-paper shadow-card md:grid-cols-2">
        <CroppedImage
          asset={featured.asset}
          preload
          sizes="(min-width: 768px) 50vw, 100vw"
        />
        <div className="flex flex-col p-6 lg:p-8">
          <ul className="flex gap-2 text-[14px] text-cream">
            {featured.categories.map((t) => (
              <li key={t} className="bg-[#486ea5] px-3 py-1">
                {t}
              </li>
            ))}
          </ul>
          <h2 className="mt-8 md:mt-auto">
            {/* The link's overlay makes the whole card clickable */}
            <Link href={articleHref(featured.id)} className="after:absolute after:inset-0">
              <span className="block font-serif text-[40px] leading-none lg:text-[60px]">
                ¿Qué es <em>Quantum</em>
              </span>
              <span className="mt-1 block text-[20px] leading-tight group-hover:underline lg:text-[28px]">
                y por qué pedirlo en tu lipo?
              </span>
            </Link>
          </h2>
          <p className="mt-4 max-w-[34rem] border-t border-navy/40 pt-4 text-[15px] leading-snug lg:text-base">
            Si estás investigando una liposucción, seguro ya viste la palabra
            Quantum. Y seguro también te preguntaste si es un extra innecesario
            o si de verdad cambia el resultado. La respuesta corta: cambia cómo
            se ve tu piel después.
          </p>
          <p className="mt-6 flex items-center gap-2 text-[14px] md:mt-auto">
            <ClockIcon />
            Lectura de {readingMinutes(featured.id)} min
          </p>
        </div>
      </article>

      <div className="mt-10">
        <BlogGrid />
      </div>
    </div>
  );
}
