import { pageMetadata } from "@/lib/metadata";
import { Booking } from "@/views/Booking";

export const metadata = pageMetadata("en", "/agenda");

export default function Page() {
  return <Booking lang="en" />;
}
