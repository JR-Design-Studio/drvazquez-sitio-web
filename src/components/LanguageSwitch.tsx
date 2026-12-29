"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { switchLanguage } from "@/lib/i18n";

/** Opens the current page in the other language. */
function Switch({ onNavigate }: { onNavigate?: () => void }) {
  const { lang, href } = switchLanguage(usePathname());
  const english = lang === "es"; // the link leads to the other language

  return (
    <Link
      href={href}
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

export function LanguageSwitch(props: { onNavigate?: () => void }) {
  return (
    <Suspense fallback="ES/EN">
      <Switch {...props} />
    </Suspense>
  );
}
