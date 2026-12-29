import { siteLang } from "@/lib/lang";
import { pageMetadata } from "@/lib/metadata";
import { MedicalTourism } from "@/views/MedicalTourism";

export const generateMetadata = async () => pageMetadata(await siteLang(), "/turismo-medico");

export default async function Page() {
  return <MedicalTourism lang={await siteLang()} />;
}
