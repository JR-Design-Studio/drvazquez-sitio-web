import { SiteDocument } from "@/components/SiteDocument";
import { siteMetadata } from "@/lib/metadata";

export const metadata = siteMetadata("es");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteDocument lang="es">{children}</SiteDocument>;
}
