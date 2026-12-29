import Link from "next/link";
import { blogHref, type Lang } from "@/lib/i18n";
import type { ArticleSummary } from "@/lib/sanity/blog";
import { ArticleTitle } from "./ArticleTitle";
import { SanityPhoto } from "./SanityPhoto";

/** Blog card; the whole card opens the article. */
export function ArticleCard({ article, lang }: { article: ArticleSummary; lang: Lang }) {
  return (
    <Link href={blogHref(lang, article.slug)} className="group block h-full bg-paper shadow-card">
      <div className="relative">
        <SanityPhoto
          image={article.image}
          width={1200}
          height={760}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        />
        {article.categories[0] && (
          <span className="absolute top-[6%] left-[4%] flex h-[13%] min-w-[42%] items-center justify-center bg-mist px-3 text-[14px] text-white">
            {article.categories[0].name}
          </span>
        )}
      </div>
      <div className="min-h-40 p-5">
        <h3 className="font-serif text-[28px] leading-[1.05] group-hover:underline lg:text-[32px]">
          <ArticleTitle>{article.title}</ArticleTitle>
        </h3>
        <p className="mt-2 text-[15px] leading-snug">{article.subtitle}</p>
      </div>
    </Link>
  );
}
