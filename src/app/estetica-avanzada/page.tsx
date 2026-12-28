import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ClockIcon } from "@/components/ClockIcon";
import { CroppedImage, type CroppedAsset } from "@/components/CroppedImage";
import { PhotoHero } from "@/components/PhotoHero";
import { PillLink } from "@/components/ui";
import { IMAGES } from "@/lib/images";
import { VALORACION_HREF } from "@/lib/site";

const { estetica } = IMAGES;

export const metadata: Metadata = {
  title: "Estética avanzada | NUVVÉ",
  description:
    "NUVVÉ Aesthetics & Longevity Institute: medicina estética no quirúrgica del Dr. Victor Vázquez.",
};

type Treatment = {
  id: string;
  name: ReactNode;
  title?: ReactNode;
  asset: CroppedAsset;
  intro: string;
  benefits?: string;
  zones?: string;
  recovery?: string;
};

const TREATMENTS: Treatment[] = [
  {
    id: "laser-co2",
    name: <>Láser CO<sub className="text-[0.6em] leading-none">2</sub></>,
    title: <>Láser CO<sub className="text-[0.6em] leading-none">2</sub> Fraccionado</>,
    asset: estetica.laser,
    intro:
      "Un tratamiento de resurfacing médico que regenera las capas de la piel para un resultado más liso, uniforme y firme.",
    benefits:
      "Atenúa arrugas y líneas de expresión, difumina manchas solares, mejora cicatrices de acné o quirúrgicas y redefine la textura del poro.",
    zones:
      "Rostro, párpados, cuello, escote, manos y zonas con estrías o cicatrices.",
    recovery: "1-2 semanas de recuperación",
  },
  {
    id: "morpheus-8",
    name: "Morpheus 8",
    asset: estetica.morpheus,
    intro:
      "Un tratamiento avanzado de radiofrecuencia fraccionada con microagujas que actúa en las capas más profundas de la piel para tensar tejidos y estimular colágeno de forma progresiva.",
    benefits:
      "Combate la flacidez facial y corporal, redefine el contorno de la mandíbula y papada, mejora la textura de la piel, atenúa arrugas, cicatrices de acné y reduce ligeramente depósitos de grasa localizada.",
    zones:
      "Rostro, cuello, papada, abdomen, brazos, muslos, rodillas y glúteos.",
    recovery: "2-3 semanas de recuperación",
  },
  {
    id: "toxina-botulinica",
    name: "Toxina Botulínica",
    title: "Toxina Botulínica (Botox)",
    asset: estetica.toxina,
    intro:
      "Un tratamiento médico de precisión que relaja de forma controlada la musculatura responsable de las arrugas de expresión, conservando la naturalidad y movilidad armónica del rostro.",
    benefits:
      "Suaviza líneas dinámicas, previene el marcaje profundo de nuevas arrugas, refresca la mirada y ayuda a armonizar proporciones faciales sin rigidez.",
    zones:
      "Entrecejo, frente, patas de gallo, elevación sutil de cola de ceja, bandas platismales del cuello o bruxismo/maseteros (según valoración médica).",
    recovery: "1-2 días",
  },
  {
    id: "harmonyca",
    name: "HarmonyCA",
    asset: estetica.morpheusAlto,
    intro:
      "Un inyectable híbrido de nueva generación que combina ácido hialurónico reticulado con microesferas de hidroxiapatita de calcio. Ofrece un efecto tensor visible desde la aplicación mientras activa la regeneración natural de colágeno a mediano plazo.",
    benefits:
      "Aporta firmeza y efecto lifting sin cirugía, redefine el óvalo facial, mejora la densidad y calidad de la piel, y suaviza la flacidez en el tercio medio e inferior del rostro con resultados naturales.",
    zones:
      "Lateral del rostro, arco cigomático, línea mandibular y mejillas (evitando zonas de alta movilidad como labios o contorno de ojos).",
    recovery: "2-3 semanas de recuperación",
  },
  {
    id: "hydrafacial",
    name: "Hydrafacial",
    asset: estetica.hydrafacial,
    intro:
      "Hidrodermoabrasión con sueros activos para limpiar poros, exfoliar e hidratar al instante con un efecto glow inmediato.",
    benefits:
      "Purifica poros, unifica tono y textura, atenúa líneas por deshidratación y aporta luminosidad.",
    zones:
      "Rostro, cuello, escote y, según el protocolo, espalda, glúteos o manos.",
    recovery: "1-2 días",
  },
  {
    // Figma repeats the HarmonyCA (injectable) copy here: pending real text.
    id: "indiba",
    name: "INDIBA",
    asset: estetica.morpheusAlto,
    intro:
      "Agenda una valoración para conocer si este tratamiento es el indicado para ti.",
  },
];

const number = (i: number) => String(i + 1).padStart(2, "0");

export default function EsteticaAvanzadaPage() {
  return (
    <>
      <PhotoHero src="/images/estetica/hero.png" tint="bg-white/25">
        <h1 className="font-serif text-[clamp(48px,6vw,88px)] leading-none font-semibold text-navy">
          NUVVÉ
        </h1>
        <p className="mt-1 font-spartan text-[clamp(14px,1.6vw,24px)] font-bold text-navy">
          Aesthetics &amp; Longevity Institute
        </p>
      </PhotoHero>

      <div className="section-x py-10 lg:py-14">
        <p className="mx-auto max-w-[62rem] text-center text-[17px] leading-snug text-navy lg:text-xl">
          En <strong>NUVVÉ</strong>, la división de medicina estética no
          quirúrgica del <strong>Dr. Víctor Vazquez</strong>, ofrecemos
          tratamientos avanzados de alta gama diseñados con un doble propósito:
          potenciar y prolongar los resultados de tus procedimientos quirúrgicos
          previos, o mejorar la firmeza, textura y luminosidad de la piel sin
          necesidad de pasar por el quirófano. Todo bajo una valoración médica
          personalizada para garantizar resultados naturales, seguros y
          duraderos.
        </p>
      </div>

      {/* Índice + collage */}
      <section className="section-x grid items-center gap-10 pb-14 md:grid-cols-[minmax(0,2fr)_minmax(0,3.6fr)] lg:pb-20">
        <nav aria-label="Tratamientos">
          <ol className="space-y-4 font-serif text-[28px] leading-tight text-navy lg:space-y-6 lg:text-[36px]">
            {TREATMENTS.map((t, i) => (
              <li key={t.id}>
                <a href={`#${t.id}`} className="hover:opacity-70">
                  {number(i)}. {t.name}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="grid grid-cols-[277.66fr_214.2fr] items-center gap-1">
          <CroppedImage asset={estetica.rostro} sizes="(min-width: 768px) 36vw, 56vw" />
          <div className="@container grid grid-cols-2 gap-1">
            <CroppedImage asset={estetica.detalle1} sizes="(min-width: 768px) 14vw, 22vw" />
            <CroppedImage asset={estetica.detalle2} sizes="(min-width: 768px) 14vw, 22vw" />
            <p className="col-span-2 py-[6cqw] pl-[4cqw] font-serif text-[17cqw] leading-[0.8] whitespace-nowrap text-navy">
              El <em>arte</em> de
              <br />
              renovarse
            </p>
            <CroppedImage asset={estetica.detalle3} sizes="(min-width: 768px) 14vw, 22vw" />
            <CroppedImage asset={estetica.detalle4} sizes="(min-width: 768px) 14vw, 22vw" />
          </div>
        </div>
      </section>

      {/* Tratamientos */}
      <div className="section-x space-y-16 pb-16 lg:space-y-24 lg:pb-24">
        {TREATMENTS.map((t, i) => (
          <section key={t.id} id={t.id} className="scroll-mt-6">
            <h2 className="font-serif text-[32px] leading-tight text-navy lg:text-[42px]">
              {number(i)}. {t.title ?? t.name}
            </h2>
            <div
              className={`mt-4 grid gap-6 md:gap-8 ${i % 2 === 0 ? "md:grid-cols-[32%_1fr]" : "md:grid-cols-[1fr_32%]"}`}
            >
              <CroppedImage
                asset={t.asset}
                sizes="(min-width: 768px) 32vw, 90vw"
                className={`mx-auto w-full max-w-[420px] self-start ${i % 2 === 1 ? "md:order-2" : ""}`}
              />
              <div className="flex flex-col text-[16px] leading-snug lg:text-lg">
                <p>{t.intro}</p>
                {t.benefits && <Point title="Beneficios clave:">{t.benefits}</Point>}
                {t.zones && <Point title="Zonas de aplicación:">{t.zones}</Point>}
                <div className={`mt-6 flex flex-wrap items-center justify-between gap-4 ${t.recovery ? "md:mt-auto md:pt-6" : ""}`}>
                  {t.recovery && (
                    <p className="flex items-center gap-3 italic">
                      <ClockIcon />
                      {t.recovery}
                    </p>
                  )}
                  <PillLink href={VALORACION_HREF}>Agenda una valoración</PillLink>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* CTA. Falta la foto de fondo (Figma 141:985), crop [0, 0.515, 1, 0.161] */}
      <section className="bg-gradient-to-r from-slate to-mist">
        <div className="section-x py-12 text-center lg:py-16">
          <h2 className="font-serif text-[40px] leading-tight text-white lg:text-[64px]">
            Comienza con tu <em>renovación</em>
          </h2>
          <PillLink href={VALORACION_HREF} className="mt-4 !bg-navy hover:!bg-ink">
            Descubre el mejor tratamiento para ti
          </PillLink>
        </div>
      </section>
    </>
  );
}

function Point({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mt-5 flex gap-3">
      <span aria-hidden className="mt-0.5 size-5 shrink-0 rounded-full border-[6px] border-navy" />
      <div>
        <h3 className="font-bold text-navy">{title}</h3>
        <p>{children}</p>
      </div>
    </div>
  );
}
