"use client";

import Link from "next/link";
import { useState } from "react";
import { LanguageSwitch } from "./LanguageSwitch";
import { Logo } from "./Logo";
import { i18n, type Lang } from "@/lib/i18n";
import { NAV_LINKS } from "@/lib/site";

export function Header({ lang }: { lang: Lang }) {
  const { t, to } = i18n(lang);
  const [open, setOpen] = useState(false);
  const links = NAV_LINKS.map((link) => ({
    href: to(link.href),
    label: t(link.label, link.en),
  }));

  return (
    <header className="sticky top-0 z-30 bg-navy text-white">
      <div className="section-x flex h-[72px] items-center justify-between gap-6 lg:h-24">
        <Link href={to("/")} aria-label={t("Inicio", "Home")} onClick={() => setOpen(false)}>
          <Logo className="w-36 lg:w-44" />
        </Link>

        <nav aria-label={t("Principal", "Main")} className="hidden lg:block">
          <ul className="flex items-center gap-7 text-[15px] xl:gap-9">
            {links.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="transition-opacity hover:opacity-70"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <LanguageSwitch />
            </li>
          </ul>
        </nav>

        <button
          type="button"
          className="flex size-10 flex-col items-center justify-center gap-1.5 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? t("Cerrar menú", "Close menu") : t("Abrir menú", "Open menu")}
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={`h-px w-6 bg-white transition ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
          />
          <span
            className={`h-px w-6 bg-white transition ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
          />
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label={t("Principal", "Main")}
          className="section-x absolute inset-x-0 top-full bg-navy pb-6 lg:hidden"
        >
          <ul className="flex flex-col gap-4 border-t border-white/15 pt-5 text-base">
            {links.map((link) => (
              <li key={link.label}>
                <Link href={link.href} onClick={() => setOpen(false)}>
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <LanguageSwitch onNavigate={() => setOpen(false)} />
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
