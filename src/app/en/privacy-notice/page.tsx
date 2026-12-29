import { pageMetadata } from "@/lib/metadata";
import { Privacy } from "@/views/Privacy";

export const metadata = pageMetadata("en", "/aviso-de-privacidad");

export default function Page() {
  return <Privacy lang="en" />;
}
