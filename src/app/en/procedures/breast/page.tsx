import { pageMetadata } from "@/lib/metadata";
import { Breast } from "@/views/Breast";

export const metadata = pageMetadata("en", "/procedimientos/senos");

export default function Page() {
  return <Breast lang="en" />;
}
