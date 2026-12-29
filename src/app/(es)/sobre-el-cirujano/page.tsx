import { pageMetadata } from "@/lib/metadata";
import { About } from "@/views/About";

export const metadata = pageMetadata("es", "/sobre-el-cirujano");

export default function Page() {
  return <About lang="es" />;
}
