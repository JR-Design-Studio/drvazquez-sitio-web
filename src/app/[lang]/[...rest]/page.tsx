import { notFound } from "next/navigation";

/** Any address without a page: shows `not-found.tsx` in the current language. */
export const generateStaticParams = () => [{ rest: ["_"] }];

export default function Page() {
  notFound();
}
