import { siteLang } from "@/lib/lang";
import { pageMetadata } from "@/lib/metadata";
import { Booking } from "@/views/Booking";

export const generateMetadata = async () => pageMetadata(await siteLang(), "/agenda");

export default async function Page() {
  return <Booking lang={await siteLang()} />;
}
