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
import { VALORACION_HREF } from "@/lib/site";

const { inicio } = IMAGES;

// `left` = where each word starts inside its card, as in Figma (118:349–351).
const CATEGORIES = [
  { title: "Abdomen", href: "/procedimientos/abdomen", asset: inicio.categoriaAbdomen, left: "15%" },
  { title: "Senos", href: "/procedimientos/senos", asset: inicio.categoriaSenos, left: "50%" },
  { title: "Piel", href: "/estetica-avanzada", asset: inicio.categoriaPiel, left: "63.7%" },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <HeroVideo
        name="hero-inicio"
        className="flex w-full min-h-[460px] items-center lg:aspect-[829/313] lg:max-h-[calc(100svh-6rem)] lg:min-h-0"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-white/70 via-white/25 to-transparent md:from-white/40 md:via-transparent" />
        <div className="section-x relative py-14 text-navy">
          <p className="text-[15px] font-bold lg:text-base">
            Cirugía plástica de contorno corporal:
          </p>
          <h1 className="font-serif text-[40px] leading-tight sm:text-5xl lg:text-[56px]">
            Perfecciona tu <em>figura</em>
          </h1>
          <p className="mt-2 max-w-[24rem] text-[15px] leading-snug">
            Realzamos tu belleza natural mediante procedimientos
            personalizados, buscando resultados armónicos, seguros y
            proporcionales a tu anatomía
          </p>
          <PillLink href="/procedimientos" className="mt-4">
            Descubre el procedimiento ideal para tí
          </PillLink>
        </div>
      </HeroVideo>

      {/* Categorías */}
      <section className="section-x pt-10 pb-6">
        <ul className="grid gap-6 sm:grid-cols-3 lg:gap-8">
          {CATEGORIES.map((cat) => (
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
          photo={inicio.doctor}
          ctaHref="/sobre-el-cirujano"
          ctaLabel="Descubre el procedimiento ideal para tí"
        />
      </section>

      {/* Testimonios (reseñas de Google) */}
      <section className="section-x py-10 lg:py-12">
        <h2 className="font-serif text-[40px] leading-tight sm:text-5xl lg:text-[53px]">
          La <em>experiencia</em> de mis pacientes
        </h2>
        <div className="mt-8">
          <ReviewsCarousel reviews={REVIEWS} moreUrl={GOOGLE_REVIEWS_URL} />
        </div>
      </section>

      {/* VV Body Design */}
      <section className="section-x grid items-center gap-10 py-12 md:grid-cols-2 lg:py-16">
        <div>
          <p className="text-[22px] text-navy">Antes/Después</p>
          <h2 className="font-serif text-[40px] leading-tight text-navy sm:text-5xl lg:text-[53px]">
            VV Body Design
          </h2>
          <p className="mt-3 max-w-[30rem] font-open text-[17px] leading-snug text-navy">
            VV Body Design es un conjunto de procedimientos, técnicas y
            tecnologías que selecciona el Dr Victor Vazquez para cada una de
            sus pacientes, tomando en cuenta sus antecedentes, anatomía única
            y objetivos. Todo desde una perspectiva de naturalidad, armonía y
            seguridad.
          </p>
          <PillLink href="/procedimientos" className="mt-5">
            Quiero saber el procedimiento ideal para mi
          </PillLink>
        </div>
        <BeforeAfter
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
              ¿Quieres agendar una
              <br />
              valoración con el doctor?
            </>
          }
          title={
            <>
              Agenda una
              <br />
              <em>valoración</em>
            </>
          }
          href={VALORACION_HREF}
        />
        <CtaPanel
          asset={inicio.ctaPreguntas}
          eyebrow="¿Tienes dudas?"
          title={
            <>
              Preguntas <em>frecuentes</em>
            </>
          }
          href="/contacto#preguntas-frecuentes"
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
