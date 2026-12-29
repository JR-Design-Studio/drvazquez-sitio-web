import { NotFound } from "@/components/NotFound";
import { siteLang } from "@/lib/lang";

export default async function Page() {
  return <NotFound lang={await siteLang()} />;
}
