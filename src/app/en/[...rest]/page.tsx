import { notFound } from "next/navigation";

// Unknown addresses under /en: shows the English "not found" page (real 404).
export const ensureStatic = "navigation";

export const generateStaticParams = () => [{ rest: ["_"] }];

export default function Page() {
  notFound();
}
