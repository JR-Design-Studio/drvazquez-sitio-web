import { defineField, defineType } from "sanity";

export const category = defineType({
  name: "category",
  title: "Categoría",
  type: "document",
  fields: [
    defineField({
      name: "es",
      title: "Nombre en español",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "en",
      title: "Nombre en inglés",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "order",
      title: "Orden",
      description: "Posición en los botones del blog. 1 aparece primero.",
      type: "number",
    }),
  ],
  orderings: [
    { title: "Orden en el blog", name: "order", by: [{ field: "order", direction: "asc" }] },
  ],
  preview: { select: { title: "es", subtitle: "en" } },
});
