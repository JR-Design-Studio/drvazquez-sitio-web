import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleCard } from "@/components/ArticleCard";
import { ClockIcon } from "@/components/ClockIcon";
import { CroppedImage, type CroppedAsset } from "@/components/CroppedImage";
import { WideCta } from "@/components/ui";
import { ARTICLES } from "@/lib/blog";
import { ARTICLE_CONTENT, readingMinutes } from "@/lib/blog-content";

// Every article is prerendered at build time, so there is nothing to stream;
// blocking also lets unknown slugs answer with a real 404.
export const instant = false;

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.id === slug);
  return article ? { title: article.plainTitle, description: article.text } : {};
}

/** Same photo as the card, trimmed top and bottom to a wider 2:1 frame. */
function wide(asset: CroppedAsset): CroppedAsset {
  const [x, y, w, h] = asset.crop;
  const height = (h * asset.aspect) / 2;
  return { ...asset, crop: [x, y + (h - height) / 2, w, height], aspect: 2 };
}

export default async function ArticlePage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.id === slug);
  if (!article) notFound();

  const shares = (a: (typeof ARTICLES)[number]) =>
    a.categories.some((c) => article.categories.includes(c)) ? 0 : 1;
  const related = ARTICLES.filter((a) => a !== article)
    .sort((a, b) => shares(a) - shares(b))
    .slice(0, 3);

  return (
    <div className="section-x py-8 text-navy lg:pt-10 lg:pb-20">
      <article>
        <CroppedImage
          asset={wide(article.asset)}
          preload
          sizes="(min-width: 1088px) 1088px, 100vw"
          className="mx-auto max-w-[68rem] shadow-card"
        />

        <div className="mx-auto max-w-[46rem]">
          <header className="mt-8 border-b border-navy/40 pb-6 lg:mt-12">
            <ul className="flex flex-wrap gap-2 text-[14px] text-cream">
              {article.categories.map((c) => (
                <li key={c} className="bg-[#486ea5] px-3 py-1">
                  {c}
                </li>
              ))}
            </ul>
            <h1 className="mt-5 font-serif text-[40px] leading-none sm:text-5xl lg:text-[64px]">
              {article.title}
            </h1>
            <p className="mt-3 text-[20px] leading-tight lg:text-[28px]">{article.text}</p>
            <p className="mt-5 flex items-center gap-2 text-[14px]">
              <ClockIcon />
              Lectura de {readingMinutes(article.id)} min
            </p>
          </header>

          <div className="mt-8 space-y-8 font-open text-[16px] leading-relaxed lg:text-[18px]">
            {ARTICLE_CONTENT[article.id].map((section, i) => (
              <section key={i} className="space-y-4">
                {section.heading && (
                  <h2 className="font-spartan text-[24px] leading-tight font-bold lg:text-[30px]">
                    {section.heading}
                  </h2>
                )}
                {section.paragraphs?.map((p) => <p key={p}>{p}</p>)}
                {section.list && (
                  <ul className="list-disc space-y-2 pl-6 marker:text-[#486ea5]">
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <p className="mt-10 border-t border-navy/40 pt-4 font-open text-[14px]">
            Este artículo es informativo y no sustituye una valoración médica.
            Los resultados y la recuperación varían en cada persona.
          </p>
          <div className="mt-8">
            <WideCta />
          </div>
          <Link href="/blog" className="mt-6 inline-block text-[15px] font-bold hover:underline">
            ← Volver al blog
          </Link>
        </div>
      </article>

      <h2 className="mt-14 text-2xl font-bold lg:text-[32px]">
        Artículos que te podrían interesar:
      </h2>
      <ul className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {related.map((a) => (
          <li key={a.id}>
            <ArticleCard article={a} />
          </li>
        ))}
      </ul>
    </div>
  );
}
