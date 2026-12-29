import { siteLang } from "@/lib/lang";
import { pageMetadata } from "@/lib/metadata";
import { Breast } from "@/views/Breast";

export const generateMetadata = async () => pageMetadata(await siteLang(), "/procedimientos/senos");

export default async function Page() {
  return <Breast lang={await siteLang()} />;
}
