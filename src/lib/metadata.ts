import type { Metadata } from "next";
import { ROUTES, type Lang, type Route } from "./i18n";

type Text = { title?: string; description?: string };

/** Browser-tab title and search description of each page. */
const TEXT: Record<Route, { es: Text; en: Text; hidden?: boolean }> = {
  "/": { es: {}, en: {} },
  "/sobre-el-cirujano": { es: { title: "Sobre el cirujano" }, en: { title: "About the surgeon" } },
  "/procedimientos": { es: { title: "Procedimientos" }, en: { title: "Procedures" } },
  "/procedimientos/abdomen": { es: { title: "Abdomen" }, en: { title: "Abdomen" } },
  "/procedimientos/senos": { es: { title: "Senos" }, en: { title: "Breast" } },
  "/procedimientos/full-body": { es: { title: "Full body" }, en: { title: "Full body" } },
  "/estetica-avanzada": {
    es: {
      title: "Estética avanzada | NUVVÉ",
      description:
        "NUVVÉ Aesthetics & Longevity Institute: medicina estética no quirúrgica del Dr. Victor Vazquez.",
    },
    en: {
      title: "Advanced aesthetics | NUVVÉ",
      description:
        "NUVVÉ Aesthetics & Longevity Institute: non-surgical aesthetic medicine by Dr. Victor Vazquez.",
    },
  },
  "/turismo-medico": {
    es: {
      title: "Turismo médico",
      description:
        "Tu cirugía en México segura: qué necesitas para viajar y realizarte una cirugía plástica con el Dr. Victor Vazquez.",
    },
    en: {
      title: "Medical tourism",
      description:
        "Your surgery in Mexico, safely: what you need to travel and have plastic surgery with Dr. Victor Vazquez.",
    },
  },
  "/blog": {
    es: {
      title: "Blog",
      description: "Artículos sobre cirugía plástica, tecnología, recuperación y turismo médico.",
    },
    en: {
      title: "Blog",
      description: "Articles on plastic surgery, technology, recovery and medical tourism.",
    },
  },
  "/contacto": {
    es: { title: "Contacto y preguntas frecuentes" },
    en: { title: "Contact and frequently asked questions" },
  },
  // Reached only from the call-to-action buttons: kept out of search engines
  "/valoracion": {
    es: { title: "Agenda tu valoración" },
    en: { title: "Book your evaluation" },
    hidden: true,
  },
  "/agenda": {
    es: { title: "Agenda tu valoración presencial" },
    en: { title: "Book your in-person evaluation" },
    hidden: true,
  },
  "/aviso-de-privacidad": {
    es: { title: "Aviso de privacidad" },
    en: { title: "Privacy notice" },
  },
};

export function pageMetadata(lang: Lang, route: Route): Metadata {
  const page = TEXT[route];
  return {
    ...page[lang],
    ...(page.hidden && { robots: { index: false } }),
    alternates: {
      canonical: lang === "en" ? ROUTES[route] : route,
      languages: { es: route, en: ROUTES[route] },
    },
  };
}

/** Defaults for the whole site in each language. */
export const siteMetadata = (lang: Lang): Metadata => ({
  metadataBase: new URL("https://drvazquezplasticsurgery.com"),
  title: {
    default:
      lang === "en"
        ? "Dr. Victor Manuel Vazquez Brambila | Plastic surgeon"
        : "Dr. Victor Manuel Vazquez Brambila | Cirujano plástico",
    template: "%s | Dr. Victor Vazquez",
  },
  description:
    lang === "en"
      ? "Body contouring plastic surgery in Guadalajara and Tijuana, Mexico. Certified plastic surgeon, CMCPER #2479."
      : "Cirugía plástica de contorno corporal en Guadalajara y Tijuana. Cirujano plástico certificado CMCPER #2479.",
});
