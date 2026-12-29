import Link from "next/link";
import { BLOG_TEXT, blogHref, type Lang } from "@/lib/i18n";
import { getArticles, getCategories } from "@/lib/sanity/blog";
import { ArticleTitle } from "./ArticleTitle";
import { BlogGrid } from "./BlogGrid";
import { ClockIcon } from "./ClockIcon";
import { SanityPhoto } from "./SanityPhoto";

/** Blog home, shared by /blog and /en/blog. */
export async function BlogIndex({ lang }: { lang: Lang }) {
  const [articles, categories] = await Promise.all([getArticles(lang), getCategories(lang)]);
  const featured = articles.find((a) => a.featured) ?? articles[0];
  const t = BLOG_TEXT[lang];

  return (
    <div className="section-x py-8 text-navy lg:pt-10 lg:pb-20">
      <h1 className="sr-only">Blog</h1>
      {!featured && <p className="py-20 text-center text-[20px]">{t.emptyBlog}</p>}

      {featured && (
        <>
          {/* Artículo destacado */}
          <article className="group relative grid bg-paper shadow-card md:grid-cols-2">
            <SanityPhoto
              image={featured.image}
              width={1536}
              height={1220}
              preload
              sizes="(min-width: 768px) 50vw, 100vw"
            />
            <div className="flex flex-col p-6 lg:p-8">
              <ul className="flex flex-wrap gap-2 text-[14px] text-cream">
                {featured.categories.map((c) => (
                  <li key={c.id} className="bg-[#486ea5] px-3 py-1">
                    {c.name}
                  </li>
                ))}
              </ul>
              <h2 className="mt-8 md:mt-auto">
                {/* The link's overlay makes the whole card clickable */}
                <Link href={blogHref(lang, featured.slug)} className="after:absolute after:inset-0">
                  <span className="block font-serif text-[40px] leading-none lg:text-[60px]">
                    <ArticleTitle>{featured.title}</ArticleTitle>
                  </span>
                  <span className="mt-1 block text-[20px] leading-tight group-hover:underline lg:text-[28px]">
                    {featured.subtitle}
                  </span>
                </Link>
              </h2>
              <div className="mt-4 max-w-[34rem] border-t border-navy/40 pt-4">
                <p className="line-clamp-5 text-[15px] leading-snug lg:text-base">
                  {featured.excerpt}
                </p>
              </div>
              <p className="mt-6 flex items-center gap-2 text-[14px] md:mt-auto">
                <ClockIcon />
                {t.reading(featured.minutes)}
              </p>
            </div>
          </article>

          <div className="mt-10">
            <BlogGrid
              lang={lang}
              articles={articles}
              categories={categories}
              featuredId={featured.id}
            />
          </div>
        </>
      )}
    </div>
  );
}
