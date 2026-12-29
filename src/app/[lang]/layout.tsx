import { SiteDocument } from "@/components/SiteDocument";
import { siteLang } from "@/lib/lang";
import { siteMetadata } from "@/lib/metadata";

/*
 * Both languages share this root layout, so the ES/EN switch does not reload
 * the document. Public addresses are mapped to these folders in next.config.ts.
 */
export const generateStaticParams = () => [{ lang: "es" }, { lang: "en" }];

// Unknown addresses wait for the page, which keeps real 404 answers.
export const ensureStatic = "navigation";

export const generateMetadata = async () => siteMetadata(await siteLang());

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  return <SiteDocument lang={await siteLang()}>{children}</SiteDocument>;
}
