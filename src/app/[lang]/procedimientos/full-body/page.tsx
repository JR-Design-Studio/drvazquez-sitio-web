import { siteLang } from "@/lib/lang";
import { pageMetadata } from "@/lib/metadata";
import { FullBody } from "@/views/FullBody";

export const generateMetadata = async () => pageMetadata(await siteLang(), "/procedimientos/full-body");

export default async function Page() {
  return <FullBody lang={await siteLang()} />;
}
