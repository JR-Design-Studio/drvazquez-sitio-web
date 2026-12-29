import { siteLang } from "@/lib/lang";
import { pageMetadata } from "@/lib/metadata";
import { Privacy } from "@/views/Privacy";

export const generateMetadata = async () => pageMetadata(await siteLang(), "/aviso-de-privacidad");

export default async function Page() {
  return <Privacy lang={await siteLang()} />;
}
