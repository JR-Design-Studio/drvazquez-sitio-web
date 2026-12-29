"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { switchLanguage } from "@/lib/i18n";

/** Opens the current page in the other language, at the same scroll position. */
export function LanguageSwitch({ onNavigate }: { onNavigate?: () => void }) {
  const { lang, href } = switchLanguage(usePathname());
  const english = lang === "es"; // the link leads to the other language

  return (
    <Link
      href={href}
      scroll={false}
      hrefLang={lang}
      aria-label={english ? "Ver en español" : "View in English"}
      onClick={onNavigate}
      className="transition-opacity hover:opacity-70"
    >
      <span className={english ? "opacity-60" : "font-bold"}>ES</span>/
      <span className={english ? "font-bold" : "opacity-60"}>EN</span>
    </Link>
  );
}
