import type { ReactNode } from "react";
import { ClockIcon } from "@/components/ClockIcon";
import { CroppedImage, type CroppedAsset } from "@/components/CroppedImage";
import { JumpLink } from "@/components/JumpLink";
import { PhotoHero } from "@/components/PhotoHero";
import { PillLink } from "@/components/ui";
import { IMAGES } from "@/lib/images";
import { i18n, type I18n, type Lang } from "@/lib/i18n";

const { estetica } = IMAGES;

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

const treatments = ({ t }: I18n): Treatment[] => [
  {
    id: "laser-co2",
    name: t(<>Láser CO<sub className="text-[0.6em] leading-none">2</sub></>, <>CO<sub className="text-[0.6em] leading-none">2</sub> laser</>),
    title: t(<>Láser CO<sub className="text-[0.6em] leading-none">2</sub> Fraccionado</>, <>Fractional CO<sub className="text-[0.6em] leading-none">2</sub> laser</>),
    asset: estetica.laser,
    intro:
      t("Un tratamiento de resurfacing médico que regenera las capas de la piel para un resultado más liso, uniforme y firme.", "A medical resurfacing treatment that regenerates the layers of the skin for a smoother, more even and firmer result."),
    benefits:
      t("Atenúa arrugas y líneas de expresión, difumina manchas solares, mejora cicatrices de acné o quirúrgicas y redefine la textura del poro.", "Softens wrinkles and expression lines, fades sun spots, improves acne or surgical scars and refines pore texture."),
    zones:
      t("Rostro, párpados, cuello, escote, manos y zonas con estrías o cicatrices.", "Face, eyelids, neck, décolletage, hands and areas with stretch marks or scars."),
    recovery: t("1-2 semanas de recuperación", "1-2 weeks of recovery"),
  },
  {
    id: "morpheus-8",
    name: "Morpheus 8",
    asset: estetica.morpheus,
    intro:
      t("Un tratamiento avanzado de radiofrecuencia fraccionada con microagujas que actúa en las capas más profundas de la piel para tensar tejidos y estimular colágeno de forma progresiva.", "An advanced fractional radiofrequency microneedling treatment that works in the deepest layers of the skin to tighten tissue and progressively stimulate collagen."),
    benefits:
      t("Combate la flacidez facial y corporal, redefine el contorno de la mandíbula y papada, mejora la textura de la piel, atenúa arrugas, cicatrices de acné y reduce ligeramente depósitos de grasa localizada.", "Combats facial and body laxity, redefines the jawline and double chin, improves skin texture, softens wrinkles and acne scars, and slightly reduces localized fat deposits."),
    zones:
      t("Rostro, cuello, papada, abdomen, brazos, muslos, rodillas y glúteos.", "Face, neck, double chin, abdomen, arms, thighs, knees and buttocks."),
    recovery: t("2-3 semanas de recuperación", "2-3 weeks of recovery"),
  },
  {
    id: "toxina-botulinica",
    name: t("Toxina Botulínica", "Botulinum toxin"),
    title: t("Toxina Botulínica (Botox)", "Botulinum toxin (Botox)"),
    asset: estetica.toxina,
    intro:
      t("Un tratamiento médico de precisión que relaja de forma controlada la musculatura responsable de las arrugas de expresión, conservando la naturalidad y movilidad armónica del rostro.", "A precise medical treatment that relaxes, in a controlled way, the muscles responsible for expression wrinkles, preserving the face’s naturalness and harmonious movement."),
    benefits:
      t("Suaviza líneas dinámicas, previene el marcaje profundo de nuevas arrugas, refresca la mirada y ayuda a armonizar proporciones faciales sin rigidez.", "Softens dynamic lines, prevents new wrinkles from setting deeply, refreshes the eyes and helps harmonize facial proportions without stiffness."),
    zones:
      t("Entrecejo, frente, patas de gallo, elevación sutil de cola de ceja, bandas platismales del cuello o bruxismo/maseteros (según valoración médica).", "Frown lines, forehead, crow’s feet, subtle brow-tail lift, platysmal bands of the neck, or bruxism/masseters (subject to medical evaluation)."),
    recovery: t("1-2 días", "1-2 days"),
  },
  {
    id: "harmonyca",
    name: "HarmonyCA",
    asset: estetica.morpheusAlto,
    intro:
      t("Un inyectable híbrido de nueva generación que combina ácido hialurónico reticulado con microesferas de hidroxiapatita de calcio. Ofrece un efecto tensor visible desde la aplicación mientras activa la regeneración natural de colágeno a mediano plazo.", "A new-generation hybrid injectable that combines cross-linked hyaluronic acid with calcium hydroxyapatite microspheres. It offers a visible tightening effect from the moment of application while activating natural collagen regeneration over the medium term."),
    benefits:
      t("Aporta firmeza y efecto lifting sin cirugía, redefine el óvalo facial, mejora la densidad y calidad de la piel, y suaviza la flacidez en el tercio medio e inferior del rostro con resultados naturales.", "Provides firmness and a lifting effect without surgery, redefines the facial oval, improves skin density and quality, and softens laxity in the middle and lower thirds of the face with natural results."),
    zones:
      t("Lateral del rostro, arco cigomático, línea mandibular y mejillas (evitando zonas de alta movilidad como labios o contorno de ojos).", "Sides of the face, zygomatic arch, jawline and cheeks (avoiding high-movement areas such as the lips or eye contour)."),
    recovery: t("2-3 semanas de recuperación", "2-3 weeks of recovery"),
  },
  {
    id: "hydrafacial",
    name: "Hydrafacial",
    asset: estetica.hydrafacial,
    intro:
      t("Hidrodermoabrasión con sueros activos para limpiar poros, exfoliar e hidratar al instante con un efecto glow inmediato.", "Hydrodermabrasion with active serums to cleanse pores, exfoliate and hydrate instantly, with an immediate glow."),
    benefits:
      t("Purifica poros, unifica tono y textura, atenúa líneas por deshidratación y aporta luminosidad.", "Purifies pores, evens tone and texture, softens dehydration lines and adds luminosity."),
    zones:
      t("Rostro, cuello, escote y, según el protocolo, espalda, glúteos o manos.", "Face, neck, décolletage and, depending on the protocol, back, buttocks or hands."),
    recovery: t("1-2 días", "1-2 days"),
  },
  {
    // Figma repeats the HarmonyCA (injectable) copy here: pending real text.
    id: "indiba",
    name: "INDIBA",
    asset: estetica.morpheusAlto,
    intro:
      t("Agenda una valoración para conocer si este tratamiento es el indicado para ti.", "Book an evaluation to find out whether this treatment is right for you."),
  },
];

const number = (i: number) => String(i + 1).padStart(2, "0");

export function Aesthetics({ lang }: { lang: Lang }) {
  const text = i18n(lang);
  const { t, to } = text;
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
          {t(<>En <strong>NUVVÉ</strong>, la división de medicina estética no quirúrgica del <strong>Dr. Víctor Vazquez</strong>, ofrecemos tratamientos avanzados de alta gama diseñados con un doble propósito: potenciar y prolongar los resultados de tus procedimientos quirúrgicos previos, o mejorar la firmeza, textura y luminosidad de la piel sin necesidad de pasar por el quirófano. Todo bajo una valoración médica personalizada para garantizar resultados naturales, seguros y duraderos.</>, <>At <strong>NUVVÉ</strong>, the non-surgical aesthetic medicine division of <strong>Dr. Víctor Vazquez</strong>, we offer advanced, high-end treatments designed with a dual purpose: to enhance and prolong the results of your previous surgical procedures, or to improve the firmness, texture and luminosity of your skin without going through the operating room. All under a personalized medical evaluation to ensure natural, safe and lasting results.</>)}
        </p>
      </div>

      {/* Índice + collage */}
      <section className="section-x grid items-center gap-10 pb-14 md:grid-cols-[minmax(0,2fr)_minmax(0,3.6fr)] lg:pb-20">
        <nav aria-label={t("Tratamientos", "Treatments")}>
          <ol className="space-y-4 font-serif text-[28px] leading-tight text-navy lg:space-y-6 lg:text-[36px]">
            {treatments(text).map((item, i) => (
              <li key={item.id}>
                <JumpLink id={item.id} className="hover:opacity-70">
                  {number(i)}. {item.name}
                </JumpLink>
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
              {t(<>El <em>arte</em> de <br /> renovarse</>, <>The <em>art</em> of<br />renewal</>)}
            </p>
            <CroppedImage asset={estetica.detalle3} sizes="(min-width: 768px) 14vw, 22vw" />
            <CroppedImage asset={estetica.detalle4} sizes="(min-width: 768px) 14vw, 22vw" />
          </div>
        </div>
      </section>

      {/* Tratamientos */}
      <div className="section-x space-y-16 pb-16 lg:space-y-24 lg:pb-24">
        {treatments(text).map((item, i) => (
          <section key={item.id} id={item.id} className="scroll-mt-6">
            <h2 className="font-serif text-[32px] leading-tight text-navy lg:text-[42px]">
              {number(i)}. {item.title ?? item.name}
            </h2>
            <div
              className={`mt-4 grid gap-6 md:gap-8 ${i % 2 === 0 ? "md:grid-cols-[32%_1fr]" : "md:grid-cols-[1fr_32%]"}`}
            >
              <CroppedImage
                asset={item.asset}
                sizes="(min-width: 768px) 32vw, 90vw"
                className={`mx-auto w-full max-w-[420px] self-start ${i % 2 === 1 ? "md:order-2" : ""}`}
              />
              <div className="flex flex-col text-[16px] leading-snug lg:text-lg">
                <p>{item.intro}</p>
                {item.benefits && <Point title={t("Beneficios clave:", "Key benefits:")}>{item.benefits}</Point>}
                {item.zones && <Point title={t("Zonas de aplicación:", "Treatment areas:")}>{item.zones}</Point>}
                <div className={`mt-6 flex flex-wrap items-center justify-between gap-4 ${item.recovery ? "md:mt-auto md:pt-6" : ""}`}>
                  {item.recovery && (
                    <p className="flex items-center gap-3 italic">
                      <ClockIcon />
                      {item.recovery}
                    </p>
                  )}
                  <PillLink href={to("/valoracion")}>{t("Agenda una valoración", "Book an evaluation")}</PillLink>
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
            {t(<>Comienza con tu <em>renovación</em></>, <>Begin your <em>renewal</em></>)}
          </h2>
          <PillLink href={to("/valoracion")} className="mt-4 !bg-navy hover:!bg-ink">
            {t("Descubre el mejor tratamiento para ti", "Discover the best treatment for you")}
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
