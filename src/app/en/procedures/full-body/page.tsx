import { pageMetadata } from "@/lib/metadata";
import { FullBody } from "@/views/FullBody";

export const metadata = pageMetadata("en", "/procedimientos/full-body");

export default function Page() {
  return <FullBody lang="en" />;
}
