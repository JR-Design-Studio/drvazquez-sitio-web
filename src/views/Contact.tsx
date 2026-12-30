import Image from "next/image";
import { ContactForm } from "@/components/ContactForm";
import { SocialLinks } from "@/components/SocialLinks";
import { FAQ } from "@/lib/faq";
import { CONTACT_EMAIL, CONTACT_PHONE } from "@/lib/site";
import { blurOf, placeholderProps } from "@/lib/blur";
import { SIZES } from "@/lib/hero-images";
import { i18n, type Lang } from "@/lib/i18n";

export function Contact({ lang }: { lang: Lang }) {
  const { t } = i18n(lang);
  return (
    <>
      {/* Contacto */}
      <section className="relative overflow-hidden text-ink">
        <Image
          src="/images/procedimientos/hero.png"
          alt=""
          fill
          preload
          {...placeholderProps(blurOf("/images/procedimientos/hero.png"))}
          style={{ objectPosition: "50% 20%" }}
          sizes={SIZES.contact}
          className="object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-white/40 md:bg-white/25" />
        <div className="section-x relative grid gap-10 py-12 md:grid-cols-2 md:items-center lg:gap-16 lg:py-20">
          <div className="md:text-right">
            <h1 className="font-serif text-[44px] leading-[0.9] lg:text-[68px]">
              {t(<>Comienza con tu <br /> <em>transformación</em></>, <>Begin your<br /><em>transformation</em></>)}
            </h1>
            <address className="mt-6 space-y-4 text-[16px] leading-snug not-italic lg:text-lg">
              <p>
                Av. Empresarios 150 Torre Élite, Piso 5, Consultorio 501,
                Puerta de Hierro, 45116 Zapopan, Jal.
              </p>
              <p>
                <a href={`tel:${CONTACT_PHONE.replaceAll(" ", "")}`} className="hover:underline">
                  {CONTACT_PHONE}
                </a>
                <br />
                <a href={`mailto:${CONTACT_EMAIL}`} className="break-words hover:underline">
                  {CONTACT_EMAIL}
                </a>
              </p>
            </address>
            <div className="mt-6 inline-flex items-center gap-4 rounded-[5px] bg-navy px-4 py-3">
              <SocialLinks />
            </div>
          </div>
          <div>
            <h2 className="leading-none">
              <span className="block text-[22px] lg:text-[28px]">{t("¿Tienes más dudas?", "Any more questions?")}</span>
              <span className="mt-1 block text-[36px] lg:text-[46px]">{t("¡Contáctanos!", "Contact us!")}</span>
            </h2>
            <div className="mt-5">
              <ContactForm lang={lang} />
            </div>
          </div>
        </div>
      </section>

      {/* Preguntas frecuentes */}
      <section id="preguntas-frecuentes" className="section-x scroll-mt-6 py-14 text-navy lg:py-20">
        <h2 className="font-serif text-[40px] leading-tight sm:text-5xl lg:text-[64px]">
          {t(<>Preguntas <em>frecuentes</em></>, <>Frequently asked <em>questions</em></>)}
        </h2>
        {FAQ[lang].map((group) => (
          <div key={group.title} className="mt-8 lg:mt-10">
            <h3 className="font-spartan text-[22px] font-bold lg:text-[27px]">
              {group.title}
            </h3>
            <dl className="mt-4 max-w-[68rem] space-y-6 font-open text-[15px] leading-relaxed lg:text-[17px]">
              {group.items.map((item) => (
                <div key={item.q}>
                  <dt className="font-bold">{item.q}</dt>
                  <dd>{item.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </section>
    </>
  );
}
