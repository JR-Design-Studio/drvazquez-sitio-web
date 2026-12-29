import { pageMetadata } from "@/lib/metadata";
import { MedicalTourism } from "@/views/MedicalTourism";

export const metadata = pageMetadata("en", "/turismo-medico");

export default function Page() {
  return <MedicalTourism lang="en" />;
}
