import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { BLOG_TEXT, blogHref, type Lang } from "@/lib/i18n";
import {
  findTranslation,
  getArticle,
  getArticles,
  type ArticleSummary,
} from "@/lib/sanity/blog";
import { ArticleBody } from "./ArticleBody";
import { ArticleCard } from "./ArticleCard";
import { ArticleTitle, plainTitle } from "./ArticleTitle";
import { ClockIcon } from "./ClockIcon";
import { SanityPhoto, sanityImageUrl } from "./SanityPhoto";
import { WideCta } from "./ui";

/** Addresses known at build time; later ones are rendered on first visit. */
export async function articleParams(lang: Lang) {
  const articles = await getArticles(lang);
  // Next needs at least one entry even if nothing is published yet
  return articles.length ? articles.map((a) => ({ slug: a.slug })) : [{ slug: "_" }];
}

export async function articleMetadata(lang: Lang, slug: string): Promise<Metadata> {
  const article = await getArticle(lang, slug);
  if (!article) return {};
  const other: Lang = lang === "es" ? "en" : "es";
  const translation = (await findTranslation(other, slug))?.slug;
  return {
    title: plainTitle(article.title),
    description: article.subtitle,
    alternates: {
      canonical: blogHref(lang, slug),
      languages: {
        [lang]: blogHref(lang, slug),
        ...(translation && { [other]: blogHref(other, translation) }),
      },
    },
    openGraph: {
      type: "article",
      title: plainTitle(article.title),
      description: article.subtitle,
      images: [{ url: sanityImageUrl(article.image, 1200, 630), width: 1200, height: 630 }],
    },
  };
}

/** Article page, shared by /blog/[slug] and /en/blog/[slug]. */
export async function ArticleView({ lang, slug }: { lang: Lang; slug: string }) {
  const article = await getArticle(lang, slug);
  if (!article) {
    // The ES/EN switch keeps the address of the other language: send the
    // visitor to the translation, or to the blog when there is none.
    const translation = await findTranslation(lang, slug);
    if (translation) redirect(blogHref(lang, translation.slug ?? undefined));
    notFound();
  }

  const t = BLOG_TEXT[lang];
  const ids = article.categories.map((c) => c.id);
  const unrelated = (a: ArticleSummary) => (a.categories.some((c) => ids.includes(c.id)) ? 0 : 1);
  const related = (await getArticles(lang))
    .filter((a) => a.id !== article.id)
    .sort((a, b) => unrelated(a) - unrelated(b))
    .slice(0, 3);

  return (
    <div className="section-x py-8 text-navy lg:pt-10 lg:pb-20">
      <article>
        <SanityPhoto
          image={article.image}
          width={2176}
          height={1088}
          preload
          sizes="(min-width: 1088px) 1088px, 100vw"
          className="mx-auto max-w-[68rem] shadow-card"
        />

        <div className="mx-auto max-w-[46rem]">
          <header className="mt-8 border-b border-navy/40 pb-6 lg:mt-12">
            <ul className="flex flex-wrap gap-2 text-[14px] text-cream">
              {article.categories.map((c) => (
                <li key={c.id} className="bg-[#486ea5] px-3 py-1">
                  {c.name}
                </li>
              ))}
            </ul>
            <h1 className="mt-5 font-serif text-[40px] leading-none sm:text-5xl lg:text-[64px]">
              <ArticleTitle>{article.title}</ArticleTitle>
            </h1>
            <p className="mt-3 text-[20px] leading-tight lg:text-[28px]">{article.subtitle}</p>
            <p className="mt-5 flex items-center gap-2 text-[14px]">
              <ClockIcon />
              {t.reading(article.minutes)}
            </p>
          </header>

          <ArticleBody value={article.body} />

          <p className="mt-10 border-t border-navy/40 pt-4 font-open text-[14px]">
            {t.disclaimer}
          </p>
          <div className="mt-8">
            <WideCta lang={lang} />
          </div>
          <Link
            href={blogHref(lang)}
            className="mt-6 inline-block text-[15px] font-bold hover:underline"
          >
            {t.back}
          </Link>
        </div>
      </article>

      {related.length > 0 && (
        <>
          <h2 className="mt-14 text-2xl font-bold lg:text-[32px]">{t.more}</h2>
          <ul className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {related.map((a) => (
              <li key={a.id}>
                <ArticleCard article={a} lang={lang} />
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
