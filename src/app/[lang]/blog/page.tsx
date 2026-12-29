import { siteLang } from "@/lib/lang";
import { pageMetadata } from "@/lib/metadata";
import { BlogIndex } from "@/components/BlogIndex";

export const generateMetadata = async () => pageMetadata(await siteLang(), "/blog");

export default async function Page() {
  return <BlogIndex lang={await siteLang()} />;
}
