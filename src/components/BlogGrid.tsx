"use client";

import { useState } from "react";
import { CroppedImage } from "./CroppedImage";
import { ARTICLES, CATEGORIES } from "@/lib/blog";

/** Category filter + article cards. */
export function BlogGrid() {
  const [category, setCategory] = useState<string | null>(null);
  const articles = ARTICLES.filter((a) => !category || a.category === category);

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
          <li key={a.id} className="bg-paper shadow-card">
            <div className="relative">
              <CroppedImage
                asset={a.asset}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              />
              <span className="absolute top-[6%] left-[4%] flex h-[13%] min-w-[42%] items-center justify-center bg-mist px-3 text-[14px] text-white">
                {a.category}
              </span>
            </div>
            <div className="min-h-40 p-5">
              <h3 className="font-serif text-[28px] leading-[1.05] lg:text-[32px]">
                {a.title}
              </h3>
              {a.text && <p className="mt-2 text-[15px] leading-snug">{a.text}</p>}
            </div>
          </li>
        ))}
      </ul>
      {articles.length === 0 && (
        <p className="mt-2 text-[17px]">Pronto publicaremos artículos de esta categoría.</p>
      )}
    </>
  );
}
