import Link from "next/link";
import { Logo } from "./Logo";
import { SocialLinks } from "./SocialLinks";
import { i18n, type Lang } from "@/lib/i18n";
import { FOOTER_LINKS, INSTAGRAM_URL } from "@/lib/site";

export function Footer({ lang }: { lang: Lang }) {
  const { t, to } = i18n(lang);

  return (
    <footer className="bg-navy text-white">
      <div className="section-x grid gap-10 pt-12 pb-8 md:grid-cols-[1fr_auto_1fr] md:gap-8 lg:pt-14">
        <div className="flex flex-col items-center md:items-start">
          <Logo className="w-56 lg:w-64" />
          <div className="mt-8 flex items-center gap-4">
            <SocialLinks />
            <a href={INSTAGRAM_URL} className="ml-1 text-[17px]">
              @drvazquezplastic
            </a>
          </div>
        </div>

        <address className="text-center text-[13px] leading-snug not-italic">
          <p className="font-bold">Guadalajara</p>
          <p className="mt-1">
            Av. Empresarios 150 Torre Élite, Piso
            <br />
            5, Consultorio 501, Puerta de Hierro,
            <br />
            45116 Zapopan, Jal.
          </p>
          <p className="mt-4 font-bold">Tijuana</p>
          <p>-----</p>
          <p className="mt-4 font-bold">{t("Horarios de atención", "Office hours")}</p>
          <p className="mt-1">
            {t("Lunes a viernes de 9:00 a.m. a 7:00 p.m.", "Monday to Friday, 9:00 a.m. to 7:00 p.m.")}
          </p>
          <p className="text-[9px]">
            {t("*Indispensable cita previa", "*By appointment only")}
          </p>
        </address>

        <nav aria-label={t("Pie de página", "Footer")} className="md:pt-6">
          <ul className="flex flex-col items-center gap-0.5 text-[17px] md:items-end md:text-right">
            {FOOTER_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  href={to(link.href)}
                  className="hover:opacity-70"
                >
                  {t(link.label, link.en)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <p className="section-x pb-4 text-center text-[12px] leading-relaxed">
        <Link href={to("/aviso-de-privacidad")} className="hover:underline">
          {t("Aviso de privacidad", "Privacy notice")}
        </Link>{" "}
        |{" "}
        <Link href="#" className="hover:underline">
          {t("Aviso legal", "Legal notice")}
        </Link>{" "}
        | COFEPRIS | © 2026 Dr. Víctor Manuel Vázquez Brambila.{" "}
        {t("Todos los derechos reservados.", "All rights reserved.")}
      </p>
    </footer>
  );
}
