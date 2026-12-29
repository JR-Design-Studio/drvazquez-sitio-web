import type { ReactNode } from "react";
import type { CroppedAsset } from "@/components/CroppedImage";
import { IMAGES } from "./images";

const { blog } = IMAGES;

export const CATEGORIES = [
  "Tecnología",
  "Lipoescultura",
  "Turismo médico",
  "Mastopexia",
  "Abdominoplastia",
  "Tratamientos",
];

export type Article = {
  /** Also the URL: /blog/<id>. Its body lives in `blog-content.ts`. */
  id: string;
  categories: string[];
  title: ReactNode;
  /** Same title without markup, for the browser tab and search engines. */
  plainTitle: string;
  text: string;
  asset: CroppedAsset;
};

/** The first article is the featured one. */
export const ARTICLES: Article[] = [
  {
    id: "que-es-quantum",
    categories: ["Tecnología", "Lipoescultura"],
    title: <>¿Qué es <em>Quantum</em>?</>,
    plainTitle: "¿Qué es Quantum?",
    text: "Y por qué pedirlo en tu lipo",
    asset: blog.quantum,
  },
  {
    id: "lipo-o-ribxcar",
    categories: ["Lipoescultura"],
    title: <>¿Lipo o <em>ribxcar</em>?</>,
    plainTitle: "¿Lipo o ribxcar?",
    text: "Descubre cuál es el mejor para ti",
    asset: blog.lipoRibxcar,
  },
  {
    id: "guia-implantes",
    categories: ["Mastopexia"],
    title: <>Guía para <em>elegir</em> el tamaño de tus <em>implantes</em></>,
    plainTitle: "Guía para elegir el tamaño de tus implantes",
    text: "Por qué el número de cc no lo es todo",
    asset: blog.guiaImplantes,
  },
  {
    id: "checklist-viaje",
    categories: ["Turismo médico"],
    title: <>Checklist antes de <em>viajar para tu cirugía</em></>,
    plainTitle: "Checklist antes de viajar para tu cirugía",
    text: "Todo lo que debes meter en tu maleta",
    asset: blog.checklistViaje,
  },
  {
    id: "tipos-abdominoplastia",
    categories: ["Abdominoplastia"],
    title: <>Tipos de <em>abdominoplastia</em></>,
    plainTitle: "Tipos de abdominoplastia",
    text: "Por qué la abdominoplastia no es tan mala como parece",
    asset: blog.tiposAbdominoplastia,
  },
  {
    id: "cicatriz",
    categories: ["Tratamientos"],
    title: <>¿Se puede difuminar la <em>cicatriz</em> de una cirugía?</>,
    plainTitle: "¿Se puede difuminar la cicatriz de una cirugía?",
    text: "Tecnología Láser CO2 para tus cicatrices",
    asset: blog.cicatriz,
  },
  {
    id: "lipo-brazos",
    categories: ["Lipoescultura"],
    title: <>Lipo <em>brazos</em>: todo lo que deberías saber</>,
    plainTitle: "Lipo brazos: todo lo que deberías saber",
    text: "Candidatos, recuperación y qué esperar",
    asset: blog.lipoBrazos,
  },
];

export const articleHref = (id: string) => `/blog/${id}`;
