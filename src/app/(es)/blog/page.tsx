import { pageMetadata } from "@/lib/metadata";
import { BlogIndex } from "@/components/BlogIndex";

export const metadata = pageMetadata("es", "/blog");

export default function Page() {
  return <BlogIndex lang="es" />;
}
