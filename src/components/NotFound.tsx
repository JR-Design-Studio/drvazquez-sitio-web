import { i18n, type Lang } from "@/lib/i18n";
import { PillLink } from "./ui";

export function NotFound({ lang }: { lang: Lang }) {
  const { t, to } = i18n(lang);
  return (
    <section className="section-x py-24 text-center text-navy lg:py-36">
      <h1 className="font-serif text-[40px] leading-tight lg:text-[64px]">
        {t(<>Página no <em>encontrada</em></>, <>Page not <em>found</em></>)}
      </h1>
      <p className="mt-3 text-[17px] lg:text-xl">
        {t("La página que buscas no existe o cambió de dirección.", "The page you are looking for does not exist or has moved.")}
      </p>
      <PillLink href={to("/")} className="mt-6">
        {t("Ir al inicio", "Go to the home page")}
      </PillLink>
    </section>
  );
}
