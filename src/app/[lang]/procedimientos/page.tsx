import { siteLang } from "@/lib/lang";
import { pageMetadata } from "@/lib/metadata";
import { Procedures } from "@/views/Procedures";

export const generateMetadata = async () => pageMetadata(await siteLang(), "/procedimientos");

export default async function Page() {
  return <Procedures lang={await siteLang()} />;
}
