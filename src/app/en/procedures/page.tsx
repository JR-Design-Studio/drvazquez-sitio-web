import { pageMetadata } from "@/lib/metadata";
import { Procedures } from "@/views/Procedures";

export const metadata = pageMetadata("en", "/procedimientos");

export default function Page() {
  return <Procedures lang="en" />;
}
