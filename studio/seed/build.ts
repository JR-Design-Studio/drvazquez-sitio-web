/*
 * Turns the initial articles into a file Sanity can import, photos included:
 *   npm run seed   (writes seed/seed.ndjson and imports it)
 * Existing documents are kept: running it again never overwrites edits.
 */
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { ARTICLE_CONTENT_EN } from "./en.ts";
import { ARTICLE_CONTENT, type ArticleSection } from "./es.ts";

const root = resolve(import.meta.dirname, "../..");

const CATEGORIES = [
  ["tecnologia", "Tecnología", "Technology"],
  ["lipoescultura", "Lipoescultura", "Liposculpture"],
  ["turismo-medico", "Turismo médico", "Medical tourism"],
  ["mastopexia", "Mastopexia", "Breast lift"],
  ["abdominoplastia", "Abdominoplastia", "Tummy tuck"],
  ["tratamientos", "Tratamientos", "Treatments"],
];

/** `y`: vertical centre of the photo area shown in the Figma cards (0 to 1). */
const ARTICLES = [
  {
    id: "que-es-quantum",
    image: "abdomen/quantum.png",
    y: 0.4765,
    crop: { left: 0.0931, right: 0.0818, top: 0, bottom: 0 },
    categories: ["tecnologia", "lipoescultura"],
    es: ["¿Qué es *Quantum*?", "Y por qué pedirlo en tu lipo"],
    en: ["What is *Quantum*?", "And why ask for it with your lipo", "what-is-quantum"],
  },
  {
    id: "lipo-o-ribxcar",
    image: "blog/lipo-o-ribxcar-hd.jpg",
    y: 0.5346,
    categories: ["lipoescultura"],
    es: ["¿Lipo o *ribxcar*?", "Descubre cuál es el mejor para ti"],
    en: ["Lipo or *ribxcar*?", "Find out which one is best for you", "lipo-or-ribxcar"],
  },
  {
    id: "guia-implantes",
    image: "blog/guia-implantes-hd.jpg",
    y: 0.3711,
    categories: ["mastopexia"],
    es: ["Guía para *elegir* el tamaño de tus *implantes*", "Por qué el número de cc no lo es todo"],
    en: ["A guide to *choosing* your *implant* size", "Why cc is not everything", "implant-size-guide"],
  },
  {
    id: "checklist-viaje",
    image: "blog/checklist-viaje-hd.jpg",
    y: 0.6076,
    categories: ["turismo-medico"],
    es: ["Checklist antes de *viajar para tu cirugía*", "Todo lo que debes meter en tu maleta"],
    en: ["Checklist before *traveling for your surgery*", "Everything you should pack", "surgery-travel-checklist"],
  },
  {
    id: "tipos-abdominoplastia",
    image: "blog/tipos-abdominoplastia-hd.jpg",
    y: 0.4597,
    categories: ["abdominoplastia"],
    es: ["Tipos de *abdominoplastia*", "Por qué la abdominoplastia no es tan mala como parece"],
    en: ["Types of *tummy tuck*", "Why a tummy tuck is not as bad as it seems", "types-of-tummy-tuck"],
  },
  {
    id: "cicatriz",
    image: "turismo/paciente.jpg",
    y: 0.5602,
    categories: ["tratamientos"],
    es: ["¿Se puede difuminar la *cicatriz* de una cirugía?", "Tecnología Láser CO2 para tus cicatrices"],
    en: ["Can a surgery *scar* be faded?", "CO2 laser technology for your scars", "fading-surgery-scars"],
  },
  {
    id: "lipo-brazos",
    image: "abdomen/lipobrazos.png",
    y: 0.3509,
    categories: ["lipoescultura"],
    es: ["Lipo *brazos*: todo lo que deberías saber", "Candidatos, recuperación y qué esperar"],
    en: ["*Arm* lipo: everything you should know", "Candidates, recovery and what to expect", "arm-lipo"],
  },
];

function body(sections: ArticleSection[]) {
  let n = 0;
  const block = (style: string, text: string, listItem?: string) => {
    const key = `b${n++}`;
    return {
      _type: "block",
      _key: key,
      style,
      markDefs: [],
      ...(listItem && { listItem, level: 1 }),
      children: [{ _type: "span", _key: `${key}s`, text, marks: [] }],
    };
  };
  return sections.flatMap((s) => [
    ...(s.heading ? [block("h2", s.heading)] : []),
    ...(s.paragraphs ?? []).map((p) => block("normal", p)),
    ...(s.list ?? []).map((item) => block("normal", item, "bullet")),
  ]);
}

const content = ([title, subtitle]: string[], slug: string, sections: ArticleSection[]) => ({
  title,
  subtitle,
  slug: { _type: "slug", current: slug },
  body: body(sections),
});

const day = 24 * 60 * 60 * 1000;
const docs = [
  ...CATEGORIES.map(([id, es, en], i) => ({
    _id: `category-${id}`,
    _type: "category",
    es,
    en,
    order: i + 1,
  })),
  ...ARTICLES.map((a, i) => ({
    _id: `article-${a.id}`,
    _type: "article",
    image: {
      _type: "image",
      _sanityAsset: `image@${pathToFileURL(resolve(root, "public/images", a.image))}`,
      ...(a.crop && { crop: { _type: "sanity.imageCrop", ...a.crop } }),
      hotspot: { _type: "sanity.imageHotspot", x: 0.5, y: a.y, width: 1, height: 0.4 },
    },
    categories: a.categories.map((c) => ({
      _type: "reference",
      _key: c,
      _ref: `category-${c}`,
    })),
    // One day apart, so the blog keeps the order of the design
    publishedAt: new Date(Date.UTC(2026, 11, 28, 18) - i * day).toISOString(),
    featured: i === 0,
    es: content(a.es, a.id, ARTICLE_CONTENT[a.id]),
    en: content(a.en, a.en[2], ARTICLE_CONTENT_EN[a.id]),
  })),
];

writeFileSync(
  resolve(import.meta.dirname, "seed.ndjson"),
  docs.map((d) => JSON.stringify(d)).join("\n") + "\n",
);
console.log(`${docs.length} documentos en seed/seed.ndjson`);
