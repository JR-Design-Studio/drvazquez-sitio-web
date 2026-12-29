import { pageMetadata } from "@/lib/metadata";
import { Evaluation } from "@/views/Evaluation";

export const metadata = pageMetadata("en", "/valoracion");

export default function Page() {
  return <Evaluation lang="en" />;
}
