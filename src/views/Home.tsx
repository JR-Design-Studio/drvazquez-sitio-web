import Link from "next/link";
import type { ReactNode } from "react";
import { HeroVideo } from "@/components/HeroVideo";
import { DoctorIntro } from "@/components/DoctorIntro";
import { BeforeAfter } from "@/components/BeforeAfter";
import { CroppedImage, type CroppedAsset } from "@/components/CroppedImage";
import { PillLink } from "@/components/ui";
import { ReviewsCarousel } from "@/components/ReviewsCarousel";
import { GOOGLE_REVIEWS_URL, REVIEWS } from "@/lib/reviews";
import { IMAGES } from "@/lib/images";
import { i18n, type I18n, type Lang } from "@/lib/i18n";

const { inicio } = IMAGES;

// `left` = where each word starts inside its card, as in Figma (118:349–351).
const categories = ({ t, to }: I18n) => [
  { title: t("Abdomen", "Abdomen"), href: to("/procedimientos/abdomen"), asset: inicio.categoriaAbdomen, left: "15%" },
  { title: t("Senos", "Breast"), href: to("/procedimientos/senos"), asset: inicio.categoriaSenos, left: t("50%", "44%") },
  { title: t("Piel", "Skin"), href: to("/estetica-avanzada"), asset: inicio.categoriaPiel, left: t("63.7%", "57%") },
];

export function Home({ lang }: { lang: Lang }) {
  const text = i18n(lang);
  const { t, to } = text;
  return (
    <>
      {/* Hero */}
      <HeroVideo
        name="hero-inicio"
        className="flex w-full min-h-[460px] items-center lg:aspect-[829/313] lg:max-h-[calc(100svh-6rem)] lg:min-h-0"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-white/75 via-white/60 to-white/35 md:from-white/40 md:via-transparent md:to-transparent" />
        <div className="section-x relative py-14 text-navy">
          <p className="text-[15px] font-bold lg:text-base">
            {t("Cirugía plástica de contorno corporal:", "Body contouring plastic surgery:")}
          </p>
          <h1 className="font-serif text-[40px] leading-tight sm:text-5xl lg:text-[56px]">
            {t(<>Perfecciona tu <em>figura</em></>, <>Perfect your <em>figure</em></>)}
          </h1>
          <p className="mt-2 max-w-[24rem] text-[15px] leading-snug">
            {t("Realzamos tu belleza natural mediante procedimientos personalizados, buscando resultados armónicos, seguros y proporcionales a tu anatomía", "We enhance your natural beauty through personalized procedures, seeking harmonious, safe results in proportion to your anatomy")}
          </p>
          <PillLink href={to("/procedimientos")} className="mt-4">
            {t("Descubre el procedimiento ideal para tí", "Discover the ideal procedure for you")}
          </PillLink>
        </div>
      </HeroVideo>

      {/* Categorías */}
      <section className="section-x pt-10 pb-6">
        <ul className="grid gap-6 sm:grid-cols-3 lg:gap-8">
          {categories(text).map((cat) => (
            <li key={cat.title}>
              <Link
                href={cat.href}
                className="group @container relative block overflow-hidden rounded-[5px] shadow-card"
              >
                <CroppedImage
                  asset={cat.asset}
                  sizes="(min-width: 640px) 33vw, 100vw"
                  imgClassName="transition-transform duration-500 group-hover:scale-105"
                />
                {/* Figma: top at 22.7% of the card, size = 21.4% of its width */}
                <span
                  className="absolute top-[22.7%] font-serif text-[21.4cqw] leading-[normal] whitespace-nowrap text-cream italic"
                  style={{ left: cat.left }}
                >
                  {cat.title}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Sobre el cirujano */}
      <section className="section-x py-12 lg:py-16">
        <DoctorIntro
          lang={lang}
          photo={inicio.doctor}
          ctaHref={to("/sobre-el-cirujano")}
          ctaLabel={t("Descubre el procedimiento ideal para tí", "Discover the ideal procedure for you")}
        />
      </section>

      {/* Testimonios (reseñas de Google) */}
      <section className="section-x py-10 lg:py-12">
        <h2 className="font-serif text-[40px] leading-tight sm:text-5xl lg:text-[53px]">
          {t(<>La <em>experiencia</em> de mis pacientes</>, <>My patients’ <em>experience</em></>)}
        </h2>
        <div className="mt-8">
          <ReviewsCarousel lang={lang} reviews={REVIEWS} moreUrl={GOOGLE_REVIEWS_URL} />
        </div>
      </section>

      {/* VV Body Design */}
      <section className="section-x grid items-center gap-10 py-12 md:grid-cols-2 lg:py-16">
        <div>
          <p className="text-[22px] text-navy">{t("Antes/Después", "Before/After")}</p>
          <h2 className="font-serif text-[40px] leading-tight text-navy sm:text-5xl lg:text-[53px]">
            VV Body Design
          </h2>
          <p className="mt-3 max-w-[30rem] font-open text-[17px] leading-snug text-navy">
            {t("VV Body Design es un conjunto de procedimientos, técnicas y tecnologías que selecciona el Dr Victor Vazquez para cada una de sus pacientes, tomando en cuenta sus antecedentes, anatomía única y objetivos. Todo desde una perspectiva de naturalidad, armonía y seguridad.", "VV Body Design is the set of procedures, techniques and technologies that Dr. Victor Vazquez selects for each of his patients, taking into account their medical history, unique anatomy and goals. All from a perspective of naturalness, harmony and safety.")}
          </p>
          <PillLink href={to("/procedimientos")} className="mt-5">
            {t("Quiero saber el procedimiento ideal para mi", "Find the ideal procedure for me")}
          </PillLink>
        </div>
        <BeforeAfter
          lang={lang}
          before={inicio.antes}
          after={inicio.despues}
          labels
          className="mx-auto w-full max-w-[460px]"
        />
      </section>

      {/* CTA */}
      <section className="mt-6 grid md:grid-cols-2">
        <CtaPanel
          asset={inicio.ctaValoracion}
          eyebrow={
            <>
              {t(<>¿Quieres agendar una <br /> valoración con el doctor?</>, <>Would you like to book<br />an evaluation with the doctor?</>)}
            </>
          }
          title={
            <>
              {t(<>Agenda una <br /> <em>valoración</em></>, <>Book an<br /><em>evaluation</em></>)}
            </>
          }
          href={to("/valoracion")}
        />
        <CtaPanel
          asset={inicio.ctaPreguntas}
          eyebrow={t("¿Tienes dudas?", "Any questions?")}
          title={
            <>
              {t(<>Preguntas <em>frecuentes</em></>, <>Frequently asked <em>questions</em></>)}
            </>
          }
          href={to("/contacto", "preguntas-frecuentes")}
        />
      </section>
    </>
  );
}

function CtaPanel({
  asset,
  eyebrow,
  title,
  href,
}: {
  asset: CroppedAsset;
  eyebrow: ReactNode;
  title: ReactNode;
  href: string;
}) {
  return (
    <Link href={href} className="group relative block overflow-hidden">
      <CroppedImage
        asset={asset}
        sizes="(min-width: 768px) 50vw, 100vw"
        imgClassName="transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 flex flex-col justify-center px-6 text-cream sm:px-10 lg:px-14">
        <p className="text-base leading-snug sm:text-[22px] lg:text-[27px]">
          {eyebrow}
        </p>
        <p className="mt-1 font-serif text-[30px] leading-[1.05] sm:text-[44px] lg:text-[54px]">
          {title}
        </p>
      </div>
    </Link>
  );
}
