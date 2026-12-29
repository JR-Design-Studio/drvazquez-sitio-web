import { pageMetadata } from "@/lib/metadata";
import { MedicalTourism } from "@/views/MedicalTourism";

export const metadata = pageMetadata("es", "/turismo-medico");

export default function Page() {
  return <MedicalTourism lang="es" />;
}
