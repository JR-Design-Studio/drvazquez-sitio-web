import { pageMetadata } from "@/lib/metadata";
import { Contact } from "@/views/Contact";

export const metadata = pageMetadata("es", "/contacto");

export default function Page() {
  return <Contact lang="es" />;
}
