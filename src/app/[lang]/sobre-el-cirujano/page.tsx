import { siteLang } from "@/lib/lang";
import { pageMetadata } from "@/lib/metadata";
import { About } from "@/views/About";

export const generateMetadata = async () => pageMetadata(await siteLang(), "/sobre-el-cirujano");

export default async function Page() {
  return <About lang={await siteLang()} />;
}
