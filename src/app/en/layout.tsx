import { SiteDocument } from "@/components/SiteDocument";
import { siteMetadata } from "@/lib/metadata";

export const metadata = siteMetadata("en");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteDocument lang="en">{children}</SiteDocument>;
}
