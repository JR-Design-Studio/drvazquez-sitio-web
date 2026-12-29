"use client";

import { useState } from "react";
import { BLOG_TEXT, type Lang } from "@/lib/i18n";
import type { ArticleSummary, Category } from "@/lib/sanity/blog";
import { ArticleCard } from "./ArticleCard";

/** Category filter + article cards. */
export function BlogGrid({
  lang,
  articles,
  categories,
  featuredId,
}: {
  lang: Lang;
  articles: ArticleSummary[];
  categories: Category[];
  /** Already shown at the top of the page, so it is only listed when filtering. */
  featuredId: string;
}) {
  const [category, setCategory] = useState<string | null>(null);
  const t = BLOG_TEXT[lang];
  const visible = articles.filter((a) =>
    category ? a.categories.some((c) => c.id === category) : a.id !== featuredId,
  );

  return (
    <>
      <h2 className="text-2xl font-bold lg:text-[32px]">{t.categories}</h2>
      <div className="mt-3 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c.id}
            type="button"
            aria-pressed={category === c.id}
            onClick={() => setCategory(category === c.id ? null : c.id)}
            className={`px-4 py-1.5 text-[14px] text-cream transition-colors lg:text-base ${category === c.id ? "bg-navy" : "bg-[#486ea5] hover:bg-navy"}`}
          >
            {c.name}
          </button>
        ))}
      </div>

      {(category || visible.length > 0) && (
        <h2 className="mt-10 text-2xl font-bold lg:text-[32px]">{t.more}</h2>
      )}
      <ul className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8" aria-live="polite">
        {visible.map((a) => (
          <li key={a.id}>
            <ArticleCard article={a} lang={lang} />
          </li>
        ))}
      </ul>
      {category && visible.length === 0 && <p className="mt-2 text-[17px]">{t.empty}</p>}
    </>
  );
}
