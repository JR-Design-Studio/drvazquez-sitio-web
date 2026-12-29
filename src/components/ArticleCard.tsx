import Link from "next/link";
import { articleHref, type Article } from "@/lib/blog";
import { CroppedImage } from "./CroppedImage";

/** Blog card; the whole card opens the article. */
export function ArticleCard({ article }: { article: Article }) {
  return (
    <Link href={articleHref(article.id)} className="group block h-full bg-paper shadow-card">
      <div className="relative">
        <CroppedImage
          asset={article.asset}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        />
        <span className="absolute top-[6%] left-[4%] flex h-[13%] min-w-[42%] items-center justify-center bg-mist px-3 text-[14px] text-white">
          {article.categories[0]}
        </span>
      </div>
      <div className="min-h-40 p-5">
        <h3 className="font-serif text-[28px] leading-[1.05] group-hover:underline lg:text-[32px]">
          {article.title}
        </h3>
        <p className="mt-2 text-[15px] leading-snug">{article.text}</p>
      </div>
    </Link>
  );
}
