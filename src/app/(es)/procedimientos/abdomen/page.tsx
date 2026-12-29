import { pageMetadata } from "@/lib/metadata";
import { Abdomen } from "@/views/Abdomen";

export const metadata = pageMetadata("es", "/procedimientos/abdomen");

export default function Page() {
  return <Abdomen lang="es" />;
}
