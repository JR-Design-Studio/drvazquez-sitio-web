import { esESLocale } from "@sanity/locale-es-es";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { dataset, projectId } from "./project";
import { article } from "./schemas/article";
import { category } from "./schemas/category";

export default defineConfig({
  title: "Blog Dr. Vazquez",
  projectId,
  dataset,
  plugins: [
    structureTool({
      title: "Contenido",
      structure: (S) =>
        S.list()
          .title("Blog")
          .items([
            S.documentTypeListItem("article").title("Artículos"),
            S.documentTypeListItem("category").title("Categorías"),
          ]),
    }),
    esESLocale(),
  ],
  schema: { types: [article, category] },
});
