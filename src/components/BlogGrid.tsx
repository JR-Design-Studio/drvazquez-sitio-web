"use client";

import { useRef, useState } from "react";
import { BLOG_TEXT, i18n, type Lang } from "@/lib/i18n";
import type { ArticleSummary, Category } from "@/lib/sanity/blog";
import { ArticleCard } from "./ArticleCard";

/** Cards per page. With the featured article, the first page shows 7. */
const PER_PAGE = 6;

/** Category filter + article cards, in pages. */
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
  const [page, setPage] = useState(0);
  const list = useRef<HTMLHeadingElement>(null);
  const t = BLOG_TEXT[lang];
  const { t: tr } = i18n(lang);
  const visible = articles.filter((a) =>
    category ? a.categories.some((c) => c.id === category) : a.id !== featuredId,
  );
  const pages = Math.ceil(visible.length / PER_PAGE);
  // The list may get shorter while the page is open
  const current = Math.min(page, Math.max(0, pages - 1));

  const goTo = (n: number) => {
    setPage(n);
    list.current?.focus({ preventScroll: true });
    list.current?.scrollIntoView({ behavior: "smooth" });
  };
  const arrow = "size-10 text-2xl leading-none enabled:hover:bg-navy/10 disabled:opacity-30";

  return (
    <>
      <h2 className="text-2xl font-bold lg:text-[32px]">{t.categories}</h2>
      <div className="mt-3 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c.id}
            type="button"
            aria-pressed={category === c.id}
            onClick={() => {
              setCategory(category === c.id ? null : c.id);
              setPage(0);
            }}
            className={`px-4 py-1.5 text-[14px] text-cream transition-colors lg:text-base ${category === c.id ? "bg-navy" : "bg-[#486ea5] hover:bg-navy"}`}
          >
            {c.name}
          </button>
        ))}
      </div>

      {(category || visible.length > 0) && (
        <h2 ref={list} tabIndex={-1} className="mt-10 scroll-mt-8 text-2xl font-bold outline-none lg:text-[32px]">
          {t.more}
        </h2>
      )}
      <ul className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8" aria-live="polite">
        {/* Every card is in the page, so search engines find the articles of all pages */}
        {visible.map((a, i) => (
          <li key={a.id} hidden={Math.floor(i / PER_PAGE) !== current}>
            <ArticleCard article={a} lang={lang} />
          </li>
        ))}
      </ul>
      {category && visible.length === 0 && <p className="mt-2 text-[17px]">{t.empty}</p>}

      {pages > 1 && (
        <nav
          aria-label={tr("Páginas del blog", "Blog pages")}
          className="mt-10 flex flex-wrap items-center justify-center gap-1 text-[17px]"
        >
          <button
            type="button"
            aria-label={tr("Página anterior", "Previous page")}
            disabled={current === 0}
            onClick={() => goTo(current - 1)}
            className={arrow}
          >
            ‹
          </button>
          {Array.from({ length: pages }, (_, n) => (
            <button
              key={n}
              type="button"
              aria-label={tr(`Página ${n + 1}`, `Page ${n + 1}`)}
              aria-current={n === current ? "page" : undefined}
              onClick={() => goTo(n)}
              className={`size-10 ${n === current ? "bg-navy font-bold text-cream" : "hover:bg-navy/10"}`}
            >
              {n + 1}
            </button>
          ))}
          <button
            type="button"
            aria-label={tr("Página siguiente", "Next page")}
            disabled={current === pages - 1}
            onClick={() => goTo(current + 1)}
            className={arrow}
          >
            ›
          </button>
        </nav>
      )}
    </>
  );
}
