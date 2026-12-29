import { articleMetadata, articleParams, ArticleView } from "@/components/ArticleView";
import { siteLang } from "@/lib/lang";

// Articles published after the build are rendered on their first visit.
export const generateStaticParams = async () => articleParams(await siteLang());

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  return articleMetadata(await siteLang(), (await params).slug);
}

export default async function ArticlePage({ params }: Props) {
  return <ArticleView lang={await siteLang()} slug={(await params).slug} />;
}
