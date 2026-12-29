import { articleMetadata, articleParams, ArticleView } from "@/components/ArticleView";

// Articles published after the build are rendered on their first visit. Waiting
// for them (instead of streaming) keeps real 307/404 answers for other addresses.
export const ensureStatic = "navigation";

export const generateStaticParams = () => articleParams("es");

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">) {
  return articleMetadata("es", (await params).slug);
}

export default async function ArticlePage({ params }: PageProps<"/blog/[slug]">) {
  return <ArticleView lang="es" slug={(await params).slug} />;
}
