import type { Metadata } from "next";
import { NotFound } from "@/components/NotFound";
import { SiteDocument } from "@/components/SiteDocument";

export const metadata: Metadata = { title: "Página no encontrada | Dr. Victor Vazquez" };

/** Addresses that match no page; the site has one root layout per language. */
export default function GlobalNotFound() {
  return (
    <SiteDocument lang="es">
      <NotFound lang="es" />
    </SiteDocument>
  );
}
