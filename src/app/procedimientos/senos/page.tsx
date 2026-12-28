import type { Metadata } from "next";
import type { ReactNode } from "react";
import { HeroVideo } from "@/components/HeroVideo";
import { BeforeAfter } from "@/components/BeforeAfter";
import { Dots, PillLink } from "@/components/ui";
import { CroppedImage, type CroppedAsset } from "@/components/CroppedImage";
import { IMAGES } from "@/lib/images";
import { VALORACION_HREF } from "@/lib/site";

const { senos, abdomen } = IMAGES;

export const metadata: Metadata = {
  title: "Senos",
};

const PROCEDURES: {
  id: string;
  tab: string;
  tabImage: CroppedAsset;
  title: ReactNode;
  body: string;
}[] = [
  {
    id: "implantes-mamarios",
    tab: "Implantes mamarios",
    tabImage: senos.tabImplantes,
    title: (
      <>
        Implantes <em>mamarios</em>
      </>
    ),
    // Figma still has "de aproximadamente XX cm" here: add the real figure.
    body: "La colocación de implantes mamarios está diseñada para proyectar, dar volumen y armonizar el busto según tu anatomía. Utilizamos implantes mamarios Motiva en plano submuscular (por debajo del músculo) mediante una incisión discreta en el surco inferior del pecho, favoreciendo un resultado natural y una cicatriz oculta.",
  },
  {
    id: "mastopexia",
    tab: "Mastopexia",
    tabImage: senos.tabMastopexia,
    title: (
      <>
        Mastopexia (<em>levantamiento mamario</em>)
      </>
    ),
    // Figma repeats the implants copy here; this is the Full body page's text.
    body: "Eleva, reposiciona y proyecta el busto para devolverle su forma, simetría y soporte natural tras la lactancia o la pérdida de peso.",
  },
];

export default function SenosPage() {
  return (
    <>
      <h1 className="sr-only">Procedimientos de senos</h1>

      <HeroVideo
        name="hero-senos"
        className="aspect-[4/3] max-h-[calc(100svh-6rem)] w-full sm:aspect-[830/252]"
      />

      {/* Procedure tabs */}
      <nav aria-label="Procedimientos de senos" className="section-x pt-6">
        <ul className="grid gap-4 sm:grid-cols-[399fr_371fr] lg:gap-6">
          {PROCEDURES.map((p) => (
            <li key={p.id}>
              <a
                href={`#${p.id}`}
                className="group @container relative flex items-center justify-center overflow-hidden rounded-[5px] shadow-card"
              >
                <CroppedImage
                  asset={p.tabImage}
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="w-full"
                  imgClassName="transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute px-2 text-center font-serif text-[11cqw] leading-none whitespace-nowrap text-cream italic drop-shadow-[0_1px_4px_rgb(0_0_0/0.3)]">
                  {p.tab}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Procedures: text first, then photos first */}
      <div className="section-x space-y-16 py-14 lg:space-y-24 lg:py-20">
        {PROCEDURES.map((p, i) => (
          <section
            key={p.id}
            id={p.id}
            className="grid scroll-mt-6 items-center gap-8 md:grid-cols-2 lg:gap-14"
          >
            <div className={i % 2 === 0 ? "md:order-2" : ""}>
              <BeforeAfter
                before={abdomen.antes}
                after={abdomen.despues}
                className="mx-auto w-full max-w-[440px]"
              />
              <Dots />
            </div>
            <div>
              <h2 className="font-serif text-[40px] leading-tight text-navy lg:text-[50px]">
                {p.title}
              </h2>
              <p className="mt-3 text-[15px] leading-snug lg:text-base">
                {p.body}
              </p>
              <PillLink href={VALORACION_HREF} className="mt-5">
                Agenda una valoración
              </PillLink>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
