"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { i18n, type Lang } from "@/lib/i18n";
import type { Review } from "@/lib/reviews";

function Stars({ label }: { label: string }) {
  return (
    <span className="flex gap-0.5 text-[#fbbc04]" aria-label={label}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 20 20" className="size-4" aria-hidden>
          <path
            fill="currentColor"
            d="M10 1.5l2.6 5.3 5.9.9-4.25 4.1 1 5.85L10 14.9l-5.25 2.75 1-5.85L1.5 7.7l5.9-.9z"
          />
        </svg>
      ))}
    </span>
  );
}

function GoogleMark() {
  return (
    <svg viewBox="0 0 48 48" className="size-5 shrink-0" aria-label="Google">
      <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.5l6.7-6.7C35.6 2.4 30.2 0 24 0 14.6 0 6.6 5.4 2.6 13.3l7.8 6C12.3 13.6 17.6 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 7l7.2 5.6c4.2-3.9 7.1-9.7 7.1-17.1z" />
      <path fill="#FBBC05" d="M10.4 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.2.8-4.7l-7.8-6C.9 16.6 0 20.2 0 24s.9 7.4 2.6 10.7l7.8-6z" />
      <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.2-5.6c-2 1.4-4.7 2.3-8.7 2.3-6.4 0-11.7-4.1-13.6-9.8l-7.8 6C6.6 42.6 14.6 48 24 48z" />
    </svg>
  );
}

function Arrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
      <path
        d={dir === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Time each position stays on screen before advancing by itself. */
const AUTOPLAY_MS = 5000;

export function ReviewsCarousel({
  lang,
  reviews,
  moreUrl,
}: {
  lang: Lang;
  reviews: Review[];
  moreUrl: string;
}) {
  const { t } = i18n(lang);
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const lastMove = useRef(0);
  const hovering = useRef(false);
  const [playing, setPlaying] = useState(true);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const update = useCallback(() => {
    lastMove.current = Date.now(); // any movement restarts the countdown
    const el = track.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const scroll = useCallback((dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    const step = card ? card.getBoundingClientRect().width + 24 : el.clientWidth;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  }, []);

  // Autoplay: waits while the visitor is reading (mouse over, keyboard focus
  // or another tab) and never runs for people who ask for reduced motion.
  useEffect(() => {
    if (!playing) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const id = setInterval(() => {
      const el = track.current;
      if (!el || reduced.matches) return;
      const busy =
        document.hidden ||
        hovering.current ||
        root.current?.querySelector(":focus-visible:not([data-autoplay])");
      if (busy) {
        lastMove.current = Date.now();
        return;
      }
      if (Date.now() - lastMove.current < AUTOPLAY_MS) return;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
      if (atEnd) el.scrollTo({ left: 0, behavior: "smooth" });
      else scroll(1);
    }, 500);
    return () => clearInterval(id);
  }, [playing, scroll]);

  return (
    <div
      ref={root}
      onPointerEnter={(e) => {
        hovering.current = e.pointerType === "mouse";
      }}
      onPointerLeave={() => {
        hovering.current = false;
      }}
      className="relative"
      role="region"
      aria-roledescription={t("carrusel", "carousel")}
      aria-label={t("Reseñas de pacientes en Google", "Patient reviews on Google")}
    >
      <ul
        ref={track}
        onScroll={update}
        className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-6 overflow-x-auto scroll-smooth px-4 pt-2 pb-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {reviews.map((r) => (
          <li
            key={r.name}
            className="flex w-[85%] shrink-0 snap-start flex-col rounded-[10px] bg-white p-6 shadow-card sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]"
          >
            <div className="flex items-center gap-3">
              {r.photo ? (
                <Image
                  src={r.photo}
                  alt=""
                  width={44}
                  height={44}
                  className="size-11 shrink-0 rounded-full object-cover"
                />
              ) : (
                <span
                  aria-hidden
                  className="flex size-11 shrink-0 items-center justify-center rounded-full bg-mist font-serif text-xl text-white"
                >
                  {r.name.charAt(0)}
                </span>
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate font-bold text-navy">{r.name}</p>
                <div className="flex items-center gap-2 text-[13px] text-slate">
                  <Stars label={t("5 de 5 estrellas", "5 out of 5 stars")} />
                  <span>{t(r.date, r.en.date)}</span>
                </div>
              </div>
              <GoogleMark />
            </div>
            <blockquote className="mt-4 font-open text-[15px] leading-relaxed text-navy">
              {t(r.text, r.en.text)}
            </blockquote>
          </li>
        ))}
      </ul>

      <div className="flex items-center justify-between gap-4">
        <div>
          {lang === "en" && <p className="text-[13px] text-slate">Reviews translated from Spanish</p>}
        <a
          href={moreUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[15px] font-bold text-navy underline-offset-4 hover:underline"
        >
          {t("Ver todas las reseñas en Google", "See all reviews on Google")}
        </a>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            data-autoplay
            onClick={() => setPlaying((v) => !v)}
            aria-label={playing ? t("Pausar carrusel", "Pause carousel") : t("Reanudar carrusel", "Resume carousel")}
            className="flex size-11 items-center justify-center rounded-full border border-navy/20 text-navy transition hover:bg-navy hover:text-white motion-reduce:hidden"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden>
              <path d={playing ? "M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" : "M8 5l11 7-11 7z"} />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => scroll(-1)}
            disabled={!canPrev}
            aria-label={t("Reseña anterior", "Previous review")}
            className="flex size-11 items-center justify-center rounded-full border border-navy/20 text-navy transition hover:bg-navy hover:text-white disabled:pointer-events-none disabled:opacity-30"
          >
            <Arrow dir="left" />
          </button>
          <button
            type="button"
            onClick={() => scroll(1)}
            disabled={!canNext}
            aria-label={t("Siguiente reseña", "Next review")}
            className="flex size-11 items-center justify-center rounded-full border border-navy/20 text-navy transition hover:bg-navy hover:text-white disabled:pointer-events-none disabled:opacity-30"
          >
            <Arrow dir="right" />
          </button>
        </div>
      </div>
    </div>
  );
}
