import { siteLang } from "@/lib/lang";
import { pageMetadata } from "@/lib/metadata";
import { Evaluation } from "@/views/Evaluation";

export const generateMetadata = async () => pageMetadata(await siteLang(), "/valoracion");

export default async function Page() {
  return <Evaluation lang={await siteLang()} />;
}
