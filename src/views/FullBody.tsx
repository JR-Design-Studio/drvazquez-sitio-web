import { HeroVideo } from "@/components/HeroVideo";
import { BeforeAfter } from "@/components/BeforeAfter";
import { Dots, PillLink } from "@/components/ui";
import { IMAGES } from "@/lib/images";
import { i18n, type I18n, type Lang } from "@/lib/i18n";

const { fullBody } = IMAGES;

const procedures = ({ t }: I18n) => [
  {
    title: t("Liposucción", "Liposuction"),
    text: t("Esculpe y redefine la cintura, espalda, abdomen y flancos, eliminando los depósitos de grasa resistente para estilizar tu silueta.", "Sculpts and redefines the waist, back, abdomen and flanks, removing stubborn fat deposits to refine your silhouette."),
  },
  {
    title: t("Abdominoplastia", "Tummy tuck"),
    text: t("Reconstruye la pared abdominal (diástasis), retira el exceso de piel y tensa los tejidos para devolver un abdomen plano, firme y funcional.", "Reconstructs the abdominal wall (diastasis), removes excess skin and tightens the tissues to restore a flat, firm and functional abdomen."),
  },
  {
    title: t("Mastopexia con o sin implantes", "Breast lift with or without implants"),
    text: t("Eleva, reposiciona y proyecta el busto para devolverle su forma, simetría y soporte natural tras la lactancia o la pérdida de peso.", "Lifts, repositions and projects the bust to restore its natural shape, symmetry and support after breastfeeding or weight loss."),
  },
];

export function FullBody({ lang }: { lang: Lang }) {
  const text = i18n(lang);
  const { t, to } = text;
  return (
    <>
      <HeroVideo
        name="hero-full-body"
        className="aspect-[4/3] max-h-[calc(100svh-6rem)] w-full sm:aspect-[830/252]"
      />

      <section className="section-x py-10 text-center lg:py-14">
        <h1 className="font-serif text-[40px] leading-tight text-navy sm:text-5xl lg:text-[64px]">
          {t(<>Transformación Corporal <em>Integral</em></>, <><em>Complete</em> Body Transformation</>)}
        </h1>
        <p className="mx-auto mt-3 max-w-[62rem] text-[17px] leading-snug lg:text-xl">
          {t("Un protocolo quirúrgico personalizado que redefine tu silueta tras el embarazo o una pérdida de peso masiva. Diseñado por el Dr. Víctor Manuel Vazquez Brambila para devolver firmeza, proporción y naturalidad en un solo tiempo de recuperación.", "A personalized surgical protocol that redefines your silhouette after pregnancy or massive weight loss. Designed by Dr. Víctor Manuel Vazquez Brambila to restore firmness, proportion and naturalness in a single recovery period.")}
        </p>
        <PillLink href={to("/valoracion")} className="mt-6">
          {t("Agenda una valoración", "Book an evaluation")}
        </PillLink>
      </section>

      <section className="section-x pt-4 pb-16 lg:pb-24">
        <h2 className="font-serif text-[36px] leading-[1.05] text-navy lg:text-[44px]">
          {t(<>Conoce los <em>procedimientos</em> <br /> que combina:</>, <>Discover the <em>procedures</em><br />it combines:</>)}
        </h2>
        <div className="mt-8 grid items-center gap-10 md:grid-cols-2 lg:gap-14">
          <div className="sm:pl-10">
            <dl className="space-y-7">
              {procedures(text).map((p) => (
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
            <PillLink href={to("/valoracion")} className="mt-7">
              {t("Agenda una valoración", "Book an evaluation")}
            </PillLink>
          </div>
          <div>
            <BeforeAfter
              lang={lang}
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
