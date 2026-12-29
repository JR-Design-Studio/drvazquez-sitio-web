import { defineArrayMember, defineField, defineType } from "sanity";

type Lang = "es" | "en";

const hasText = (value: unknown) =>
  Array.isArray(value) ? value.length > 0 : Boolean(value);

/**
 * Title, subtitle, address and body in one language. Spanish is mandatory;
 * English is optional, but once started it has to be completed.
 */
function content(lang: Lang, title: string) {
  const complete = (value: unknown, parent: unknown) => {
    const { title, subtitle, slug, body } = (parent ?? {}) as Record<string, unknown>;
    const started =
      lang === "es" ||
      hasText(title) ||
      hasText(subtitle) ||
      hasText(body) ||
      hasText((slug as { current?: string } | undefined)?.current);
    return !started || hasText(value) || "Este campo es obligatorio";
  };

  return defineField({
    name: lang,
    title,
    type: "object",
    group: lang,
    options: { collapsible: false },
    fields: [
      defineField({
        name: "title",
        title: "Título",
        description:
          "Escribe entre *asteriscos* las palabras que van en cursiva. Ejemplo: ¿Qué es *Quantum*?",
        type: "string",
        validation: (rule) => [
          rule.custom((value, { parent }) => complete(value, parent)),
          rule.max(80).warning("Los títulos de más de 80 letras se ven muy largos en la web"),
        ],
      }),
      defineField({
        name: "subtitle",
        title: "Subtítulo",
        description: "También aparece en la tarjeta del blog y en Google.",
        type: "string",
        validation: (rule) => rule.custom((value, { parent }) => complete(value, parent)),
      }),
      defineField({
        name: "slug",
        title: "Dirección web",
        description:
          "Pulsa «Generar». Evita cambiarla después de publicar: los enlaces compartidos dejarían de funcionar.",
        type: "slug",
        options: {
          source: (_doc, { parent }) => (parent as { title?: string })?.title ?? "",
          maxLength: 80,
        },
        validation: (rule) =>
          rule.custom((value, { parent }) => {
            if (value?.current && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(value.current))
              return "Usa solo minúsculas sin acentos, números y guiones";
            return complete(value?.current, parent);
          }),
      }),
      defineField({
        name: "body",
        title: "Contenido",
        type: "array",
        of: [
          defineArrayMember({
            type: "block",
            styles: [
              { title: "Texto", value: "normal" },
              { title: "Título de sección", value: "h2" },
              { title: "Subtítulo de sección", value: "h3" },
              { title: "Cita", value: "blockquote" },
            ],
            lists: [
              { title: "Lista", value: "bullet" },
              { title: "Lista numerada", value: "number" },
            ],
            marks: {
              decorators: [
                { title: "Negrita", value: "strong" },
                { title: "Cursiva", value: "em" },
              ],
              annotations: [
                {
                  name: "link",
                  title: "Enlace",
                  type: "object",
                  fields: [
                    defineField({
                      name: "href",
                      title: "Dirección",
                      type: "url",
                      validation: (rule) =>
                        rule.required().uri({
                          allowRelative: true,
                          scheme: ["http", "https", "mailto", "tel"],
                        }),
                    }),
                  ],
                },
              ],
            },
          }),
          defineArrayMember({
            type: "image",
            title: "Imagen",
            options: { hotspot: true },
            fields: [
              defineField({
                name: "alt",
                title: "Descripción de la imagen",
                description: "Para personas que usan lector de pantalla.",
                type: "string",
              }),
              defineField({ name: "caption", title: "Pie de foto", type: "string" }),
            ],
          }),
        ],
        validation: (rule) => rule.custom((value, { parent }) => complete(value, parent)),
      }),
    ],
  });
}

export const article = defineType({
  name: "article",
  title: "Artículo",
  type: "document",
  groups: [
    { name: "general", title: "General", default: true },
    { name: "es", title: "Español" },
    { name: "en", title: "English" },
  ],
  fields: [
    defineField({
      name: "image",
      title: "Imagen principal",
      description:
        "Horizontal o vertical, de al menos 1600 px de ancho. Con el botón de recorte puedes mover el punto que siempre debe verse.",
      type: "image",
      group: "general",
      options: { hotspot: true },
      validation: (rule) => rule.required().assetRequired(),
    }),
    defineField({
      name: "categories",
      title: "Categorías",
      description: "La primera es la que aparece sobre la foto en la tarjeta.",
      type: "array",
      group: "general",
      of: [defineArrayMember({ type: "reference", to: [{ type: "category" }] })],
      validation: (rule) => rule.required().min(1).unique(),
    }),
    defineField({
      name: "publishedAt",
      title: "Fecha",
      description: "Los artículos más recientes aparecen primero.",
      type: "datetime",
      group: "general",
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "featured",
      title: "Artículo destacado",
      description:
        "Aparece en grande al inicio del blog. Si marcas varios, se muestra el más reciente.",
      type: "boolean",
      group: "general",
      initialValue: false,
    }),
    content("es", "Artículo en español"),
    content("en", "Article in English (opcional)"),
  ],
  orderings: [
    {
      title: "Más recientes",
      name: "recent",
      by: [{ field: "publishedAt", direction: "desc" }],
    },
  ],
  preview: {
    select: { title: "es.title", en: "en.title", category: "categories.0.es", media: "image" },
    prepare: ({ title, en, category, media }) => ({
      title: title?.replaceAll("*", "") ?? "Sin título",
      subtitle: [category, en ? "ES · EN" : "Solo español"].filter(Boolean).join(" — "),
      media,
    }),
  },
});
