import type { Metadata } from "next";
import { HeroVideo } from "@/components/HeroVideo";
import { BeforeAfter } from "@/components/BeforeAfter";
import { Dots, PillLink } from "@/components/ui";
import { IMAGES } from "@/lib/images";
import { VALORACION_HREF } from "@/lib/site";

const { fullBody } = IMAGES;

export const metadata: Metadata = {
  title: "Full body",
};

const PROCEDURES = [
  {
    title: "Liposucción",
    text: "Esculpe y redefine la cintura, espalda, abdomen y flancos, eliminando los depósitos de grasa resistente para estilizar tu silueta.",
  },
  {
    title: "Abdominoplastia",
    text: "Reconstruye la pared abdominal (diástasis), retira el exceso de piel y tensa los tejidos para devolver un abdomen plano, firme y funcional.",
  },
  {
    title: "Mastopexia con o sin implantes",
    text: "Eleva, reposiciona y proyecta el busto para devolverle su forma, simetría y soporte natural tras la lactancia o la pérdida de peso.",
  },
];

export default function FullBodyPage() {
  return (
    <>
      <HeroVideo
        name="hero-full-body"
        className="aspect-[4/3] max-h-[calc(100svh-6rem)] w-full sm:aspect-[830/252]"
      />

      <section className="section-x py-10 text-center lg:py-14">
        <h1 className="font-serif text-[40px] leading-tight text-navy sm:text-5xl lg:text-[64px]">
          Transformación Corporal <em>Integral</em>
        </h1>
        <p className="mx-auto mt-3 max-w-[62rem] text-[17px] leading-snug lg:text-xl">
          Un protocolo quirúrgico personalizado que redefine tu silueta tras el
          embarazo o una pérdida de peso masiva. Diseñado por el Dr. Víctor
          Manuel Vázquez Brambila para devolver firmeza, proporción y
          naturalidad en un solo tiempo de recuperación.
        </p>
        <PillLink href={VALORACION_HREF} className="mt-6">
          Agenda una valoración
        </PillLink>
      </section>

      <section className="section-x pt-4 pb-16 lg:pb-24">
        <h2 className="font-serif text-[36px] leading-[1.05] text-navy lg:text-[44px]">
          Conoce los <em>procedimientos</em>
          <br />
          que combina:
        </h2>
        <div className="mt-8 grid items-center gap-10 md:grid-cols-2 lg:gap-14">
          <div className="sm:pl-10">
            <dl className="space-y-7">
              {PROCEDURES.map((p) => (
                <div key={p.title}>
                  <dt className="text-xl font-bold text-navy lg:text-2xl">
                    {p.title}
                  </dt>
                  <dd className="mt-1 max-w-[26rem] text-[15px] leading-snug lg:text-[17px]">
                    {p.text}
                  </dd>
                </div>
              ))}
            </dl>
            <PillLink href={VALORACION_HREF} className="mt-7">
              Agenda una valoración
            </PillLink>
          </div>
          <div>
            <BeforeAfter
              before={fullBody.antes}
              after={fullBody.despues}
              className="mx-auto w-full max-w-[560px]"
            />
            <Dots />
          </div>
        </div>
      </section>
    </>
  );
}
