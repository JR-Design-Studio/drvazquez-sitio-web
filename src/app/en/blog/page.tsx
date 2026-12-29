import { pageMetadata } from "@/lib/metadata";
import { BlogIndex } from "@/components/BlogIndex";

export const metadata = pageMetadata("en", "/blog");

export default function Page() {
  return <BlogIndex lang="en" />;
}
