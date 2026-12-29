import { pageMetadata } from "@/lib/metadata";
import { About } from "@/views/About";

export const metadata = pageMetadata("en", "/sobre-el-cirujano");

export default function Page() {
  return <About lang="en" />;
}
