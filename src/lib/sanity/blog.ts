import { cacheLife, cacheTag } from "next/cache";
import type { PortableTextBlock } from "@portabletext/react";
import type { Lang } from "@/lib/i18n";
import { apiVersion, dataset, projectId } from "./config";

export type SanityImage = {
  asset: { _ref: string };
  crop?: { left: number; right: number; top: number; bottom: number };
  hotspot?: { x: number; y: number; width: number; height: number };
  /** Tiny blurred copy that Sanity makes of every photo */
  lqip?: string | null;
};

export type Category = { id: string; name: string };

export type ArticleSummary = {
  id: string;
  /** Words between *asterisks* go in italics; see `ArticleTitle`. */
  title: string;
  subtitle: string;
  slug: string;
  image: SanityImage;
  categories: Category[];
  featured: boolean;
  excerpt: string;
  minutes: number;
};

export type Article = ArticleSummary & { body: PortableTextBlock[] };

/** Published content only: the dataset is read without credentials. */
async function query<T>(groq: string, params: Record<string, string>): Promise<T> {
  const url = new URL(
    `https://${projectId}.apicdn.sanity.io/v${apiVersion}/data/query/${dataset}`,
  );
  url.searchParams.set("query", groq);
  for (const [name, value] of Object.entries(params))
    url.searchParams.set(`$${name}`, JSON.stringify(value));

  const res = await fetch(url, {
    // Callers cache with "use cache". Next's own fetch cache survives on disk
    // between builds and would publish outdated content.
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Sanity answered ${res.status}: ${await res.text()}`);
  return (await res.json()).result;
}

/** An article exists in a language once its title, address and body are written. */
const inLanguage = (lang: Lang) =>
  `(defined(${lang}.title) && defined(${lang}.slug.current) && count(${lang}.body) > 0)`;

const summary = (lang: Lang) => `
  "id": _id,
  "title": ${lang}.title,
  "subtitle": coalesce(${lang}.subtitle, ""),
  "slug": ${lang}.slug.current,
  "image": image{..., "lqip": asset->metadata.lqip},
  "categories": coalesce(categories[]->{"id": _id, "name": ${lang}}, []),
  "featured": featured == true,
  "excerpt": coalesce(pt::text(${lang}.body[0...1]), ""),
  "minutes": math::max([1, round(length(pt::text(${lang}.body)) / 1200)])`;

/** Published articles in a language, newest first. */
export async function getArticles(lang: Lang) {
  "use cache";
  cacheLife("minutes");
  cacheTag("blog");
  return query<ArticleSummary[]>(
    `*[_type == "article" && defined(image.asset) && ${inLanguage(lang)}]
      | order(publishedAt desc) {${summary(lang)}}`,
    {},
  );
}

export async function getCategories(lang: Lang) {
  "use cache";
  cacheLife("minutes");
  cacheTag("blog");
  return query<Category[]>(
    `*[_type == "category"] | order(order asc, ${lang} asc) {"id": _id, "name": ${lang}}`,
    {},
  );
}

export async function getArticle(lang: Lang, slug: string) {
  "use cache";
  cacheLife("minutes");
  cacheTag("blog");
  return query<Article | null>(
    `*[_type == "article" && defined(image.asset) && ${inLanguage(lang)} && ${lang}.slug.current == $slug][0]
      {${summary(lang)}, "body": ${lang}.body[]{..., _type == "image" => {"lqip": asset->metadata.lqip}}}`,
    { slug },
  );
}

/**
 * Looks an address up in the other language. `slug` is the address of the same
 * article in `lang`, or null when it has not been translated.
 */
export async function findTranslation(lang: Lang, slug: string) {
  "use cache";
  cacheLife("minutes");
  cacheTag("blog");
  const other: Lang = lang === "es" ? "en" : "es";
  return query<{ slug: string | null } | null>(
    `*[_type == "article" && defined(image.asset) && ${inLanguage(other)} && ${other}.slug.current == $slug][0]
      {"slug": select(${inLanguage(lang)} => ${lang}.slug.current, null)}`,
    { slug },
  );
}
