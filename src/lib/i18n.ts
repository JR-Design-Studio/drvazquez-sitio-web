import type { ReactNode } from "react";

export type Lang = "es" | "en";

/** Every page: Spanish address -> English address. */
export const ROUTES = {
  "/": "/en",
  "/sobre-el-cirujano": "/en/about",
  "/procedimientos": "/en/procedures",
  "/procedimientos/abdomen": "/en/procedures/abdomen",
  "/procedimientos/senos": "/en/procedures/breast",
  "/procedimientos/full-body": "/en/procedures/full-body",
  "/estetica-avanzada": "/en/advanced-aesthetics",
  "/turismo-medico": "/en/medical-tourism",
  "/blog": "/en/blog",
  "/contacto": "/en/contact",
  "/valoracion": "/en/evaluation",
  "/agenda": "/en/booking",
  "/aviso-de-privacidad": "/en/privacy-notice",
} as const;

export type Route = keyof typeof ROUTES;

type Translate = {
  (es: string, en: string): string;
  (es: ReactNode, en: ReactNode): ReactNode;
};

export type I18n = {
  lang: Lang;
  /** Picks the text of the current language: t("Hola", "Hello"). */
  t: Translate;
  /** Address of a page in the current language, given its Spanish one. */
  to: (route: Route, hash?: string) => string;
};

export function i18n(lang: Lang): I18n {
  return {
    lang,
    t: ((es: ReactNode, en: ReactNode) => (lang === "en" ? en : es)) as Translate,
    to: (route, hash) =>
      (lang === "en" ? ROUTES[route] : route) + (hash ? `#${hash}` : ""),
  };
}

export const blogHref = (lang: Lang, slug?: string) =>
  i18n(lang).to("/blog") + (slug ? `/${slug}` : "");

/**
 * The same page in the other language. Accepts both public addresses and the
 * folder ones seen while prerendering (/es/contacto, /en/contacto). Articles
 * keep their slug; the article page redirects it to the translated one.
 */
export function switchLanguage(pathname: string): { lang: Lang; href: string } {
  const lang: Lang = /^\/en(\/|$)/.test(pathname) ? "es" : "en";
  const { to } = i18n(lang);
  const slug = pathname.match(/^(?:\/en|\/es)?\/blog\/([^/]+)$/)?.[1];
  if (slug) return { lang, href: blogHref(lang, slug) };
  const path = pathname.replace(/^\/(en|es)(?=\/|$)/, "") || "/";
  const route = (Object.keys(ROUTES) as Route[]).find(
    (es) => es === path || ROUTES[es] === pathname,
  );
  return { lang, href: to(route ?? "/") };
}

export const BLOG_TEXT = {
  es: {
    categories: "Categorías:",
    more: "Artículos que te podrían interesar:",
    empty: "Pronto publicaremos artículos de esta categoría.",
    emptyBlog: "Pronto publicaremos nuestros primeros artículos.",
    reading: (minutes: number) => `Lectura de ${minutes} min`,
    disclaimer:
      "Este artículo es informativo y no sustituye una valoración médica. Los resultados y la recuperación varían en cada persona.",
    back: "← Volver al blog",
  },
  en: {
    categories: "Categories:",
    more: "Articles you may like:",
    empty: "Articles in this category are coming soon.",
    emptyBlog: "Our first articles are coming soon.",
    reading: (minutes: number) => `${minutes} min read`,
    disclaimer:
      "This article is for information only and does not replace a medical evaluation. Results and recovery vary from person to person.",
    back: "← Back to the blog",
  },
};
