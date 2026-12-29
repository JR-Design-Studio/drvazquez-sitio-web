import { siteLang } from "@/lib/lang";
import { pageMetadata } from "@/lib/metadata";
import { Abdomen } from "@/views/Abdomen";

export const generateMetadata = async () => pageMetadata(await siteLang(), "/procedimientos/abdomen");

export default async function Page() {
  return <Abdomen lang={await siteLang()} />;
}
