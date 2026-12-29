import { articleMetadata, articleParams, ArticleView } from "@/components/ArticleView";

// Articles published after the build are rendered on their first visit. Waiting
// for them (instead of streaming) keeps real 307/404 answers for other addresses.
export const ensureStatic = "navigation";

export const generateStaticParams = () => articleParams("en");

export async function generateMetadata({ params }: PageProps<"/en/blog/[slug]">) {
  return articleMetadata("en", (await params).slug);
}

export default async function ArticlePage({ params }: PageProps<"/en/blog/[slug]">) {
  return <ArticleView lang="en" slug={(await params).slug} />;
}
