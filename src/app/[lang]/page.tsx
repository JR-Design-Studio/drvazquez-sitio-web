import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { siteLang } from "@/lib/lang";
import { pageMetadata } from "@/lib/metadata";
import { Home } from "@/views/Home";

export const generateMetadata = async () => pageMetadata(await siteLang(), "/");

export default async function Page() {
  // "/anything" also lands here, as an unknown language
  if (!["es", "en"].includes((await lang()) ?? "")) notFound();
  return <Home lang={await siteLang()} />;
}
