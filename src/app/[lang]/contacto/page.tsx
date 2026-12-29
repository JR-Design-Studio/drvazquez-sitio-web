import { siteLang } from "@/lib/lang";
import { pageMetadata } from "@/lib/metadata";
import { Contact } from "@/views/Contact";

export const generateMetadata = async () => pageMetadata(await siteLang(), "/contacto");

export default async function Page() {
  return <Contact lang={await siteLang()} />;
}
