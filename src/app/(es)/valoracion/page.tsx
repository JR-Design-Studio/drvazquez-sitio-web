import { pageMetadata } from "@/lib/metadata";
import { Evaluation } from "@/views/Evaluation";

export const metadata = pageMetadata("es", "/valoracion");

export default function Page() {
  return <Evaluation lang="es" />;
}
