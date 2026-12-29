import { lang } from "next/root-params";
import type { Lang } from "./i18n";

/** Language of the page being rendered; unknown addresses fall back to Spanish. */
export const siteLang = async (): Promise<Lang> => ((await lang()) === "en" ? "en" : "es");
