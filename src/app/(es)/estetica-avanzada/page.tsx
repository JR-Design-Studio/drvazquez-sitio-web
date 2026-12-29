import { pageMetadata } from "@/lib/metadata";
import { Aesthetics } from "@/views/Aesthetics";

export const metadata = pageMetadata("es", "/estetica-avanzada");

export default function Page() {
  return <Aesthetics lang="es" />;
}
