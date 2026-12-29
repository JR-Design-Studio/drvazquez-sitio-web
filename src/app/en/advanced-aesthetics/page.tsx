import { pageMetadata } from "@/lib/metadata";
import { Aesthetics } from "@/views/Aesthetics";

export const metadata = pageMetadata("en", "/estetica-avanzada");

export default function Page() {
  return <Aesthetics lang="en" />;
}
