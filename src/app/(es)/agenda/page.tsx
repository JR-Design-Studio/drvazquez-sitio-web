import { pageMetadata } from "@/lib/metadata";
import { Booking } from "@/views/Booking";

export const metadata = pageMetadata("es", "/agenda");

export default function Page() {
  return <Booking lang="es" />;
}
