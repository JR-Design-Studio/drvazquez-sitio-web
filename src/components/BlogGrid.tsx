"use client";

import { useState } from "react";
import { ArticleCard } from "./ArticleCard";
import { ARTICLES, CATEGORIES } from "@/lib/blog";

/** Category filter + article cards. */
export function BlogGrid() {
  const [category, setCategory] = useState<string | null>(null);
  const articles = category
    ? ARTICLES.filter((a) => a.categories.includes(category))
    : ARTICLES.slice(1); // the featured one is already at the top of the page;

  return (
    <>
      <h2 className="text-2xl font-bold lg:text-[32px]">Categorías:</h2>
      <div className="mt-3 flex flex-wrap gap-2">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={category === c}
            onClick={() => setCategory(category === c ? null : c)}
            className={`px-4 py-1.5 text-[14px] text-cream transition-colors lg:text-base ${category === c ? "bg-navy" : "bg-[#486ea5] hover:bg-navy"}`}
          >
            {c}
          </button>
        ))}
      </div>

      <h2 className="mt-10 text-2xl font-bold lg:text-[32px]">
        Artículos que te podrían interesar:
      </h2>
      <ul className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8" aria-live="polite">
        {articles.map((a) => (
          <li key={a.id}>
            <ArticleCard article={a} />
          </li>
        ))}
      </ul>
      {articles.length === 0 && (
        <p className="mt-2 text-[17px]">Pronto publicaremos artículos de esta categoría.</p>
      )}
    </>
  );
}
