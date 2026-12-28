import type { ReactNode } from "react";
import type { CroppedAsset } from "@/components/CroppedImage";
import { IMAGES } from "./images";

const { blog } = IMAGES;

export const CATEGORIES = [
  "Tecnología",
  "Lipoescultura",
  "Turismo médico",
  "Mastopexia",
  "Tratamientos",
];

/** Cards only: the articles themselves are not written yet, so nothing links. */
export const ARTICLES: {
  id: string;
  category: string;
  title: ReactNode;
  text?: string;
  asset: CroppedAsset;
}[] = [
  {
    id: "lipo-o-ribxcar",
    category: "Lipoescultura",
    title: <>¿Lipo o <em>ribxcar</em>?</>,
    text: "Descubre cuál es el mejor para ti",
    asset: blog.lipoRibxcar,
  },
  {
    id: "guia-implantes",
    category: "Mastopexia",
    title: <>Guía para <em>elegir</em> el tamaño de tus <em>implantes</em></>,
    asset: blog.guiaImplantes,
  },
  {
    id: "checklist-viaje",
    category: "Turismo médico",
    title: <>Checklist antes de <em>viajar para tu cirugía</em></>,
    text: "Todo lo que debes meter en tu maleta",
    asset: blog.checklistViaje,
  },
  {
    id: "tipos-abdominoplastia",
    category: "Abdominoplastia",
    title: <>Tipos de <em>abdominoplastia</em></>,
    text: "Por qué la abdominoplastia no es tan mala como parece",
    asset: blog.tiposAbdominoplastia,
  },
  {
    id: "cicatriz",
    category: "Tratamientos",
    title: <>¿Se puede difuminar la <em>cicatriz</em> de una cirugía?</>,
    text: "Tecnología Láser CO2 para tus cicatrices",
    asset: blog.cicatriz,
  },
  {
    id: "lipo-brazos",
    category: "Lipoescultura",
    title: <>Lipo <em>brazos</em>: todo lo que deberías saber</>,
    asset: blog.lipoBrazos,
  },
];
