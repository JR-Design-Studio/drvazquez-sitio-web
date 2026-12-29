import { pageMetadata } from "@/lib/metadata";
import { Breast } from "@/views/Breast";

export const metadata = pageMetadata("es", "/procedimientos/senos");

export default function Page() {
  return <Breast lang="es" />;
}
