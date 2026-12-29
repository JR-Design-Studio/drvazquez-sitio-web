import { siteLang } from "@/lib/lang";
import { pageMetadata } from "@/lib/metadata";
import { Aesthetics } from "@/views/Aesthetics";

export const generateMetadata = async () => pageMetadata(await siteLang(), "/estetica-avanzada");

export default async function Page() {
  return <Aesthetics lang={await siteLang()} />;
}
