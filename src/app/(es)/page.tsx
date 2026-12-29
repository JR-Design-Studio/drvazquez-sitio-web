import { pageMetadata } from "@/lib/metadata";
import { Home } from "@/views/Home";

export const metadata = pageMetadata("es", "/");

export default function Page() {
  return <Home lang="es" />;
}
