import type { ReactNode } from "react";
import { HeroVideo } from "@/components/HeroVideo";
import { BeforeAfter } from "@/components/BeforeAfter";
import { Dots, PillLink, WideCta } from "@/components/ui";
import { CroppedImage, type CroppedAsset } from "@/components/CroppedImage";
import { JumpLink } from "@/components/JumpLink";
import { IMAGES } from "@/lib/images";
import { i18n, type I18n, type Lang } from "@/lib/i18n";

const { abdomen } = IMAGES;

type Procedure = {
  id: string;
  tab: ReactNode;
  tabImage: CroppedAsset;
  title: ReactNode;
  body: ReactNode;
};

const procedures = ({ t }: I18n): Procedure[] => [
  {
    id: "lipoescultura",
    tab: t("Lipoescultura", "Liposculpture"),
    tabImage: abdomen.tabLipoescultura,
    title: <em>{t("Lipoescultura", "Liposculpture")}</em>,
    body: t(<>La lipoescultura se enfoca en un esculpido integral en abdomen, cintura y espalda donde se aplica la tecnología <strong>Microaire</strong> y{" "} <strong>Haus</strong> que ayuda a retirar la grasa de forma precisa y menos invasiva. Además, incluye un marcaje abdominal hecho al gusto del paciente, acordando directamente con el Dr. Vazquez para lograr el nivel de definición y naturalidad.</>, <>Liposculpture focuses on comprehensive sculpting of the abdomen, waist and back, using <strong>Microaire</strong> and <strong>Haus</strong> technology, which helps remove fat precisely and less invasively. It also includes abdominal etching to the patient’s taste, agreed directly with Dr. Vazquez to achieve the desired level of definition and naturalness.</>),
  },
  {
    id: "abdominoplastia-extendida",
    tab: t(<>Abdominoplastia <br /> extendida</>, <>Extended<br />tummy tuck</>),
    tabImage: abdomen.tabExtendida,
    title: t(<><em>Abdominoplastia</em> extendida</>, <>Extended <em>tummy tuck</em></>),
    body: t(<>La abdominoplastia extendida es ideal para quienes buscan una transformación completa y profunda. En este procedimiento se realiza un triple corset interno para amarrar los músculos del abdomen, restaurando la firmeza muscular. Además se retira la piel sobrante, eliminando por completo la flacidez y permitiendo que la definición de la liposucción se aprecien al máximo. Existen diferentes tipos de abdominoplastia dependiendo del tamaño de corte, en la abdominoplastia extendida este corte se hace de cadera a cadera.</>, <>The extended tummy tuck is ideal for those seeking a complete, profound transformation. In this procedure, a triple internal corset is created to tie the abdominal muscles together, restoring muscle firmness. Excess skin is also removed, completely eliminating laxity and allowing the definition from liposuction to be fully appreciated. There are different types of tummy tuck depending on the length of the incision; in the extended tummy tuck it runs from hip to hip.</>),
  },
  {
    id: "mini-abdominoplastia",
    tab: t(<>Mini <br /> abdominoplastia</>, <>Mini<br />tummy tuck</>),
    tabImage: abdomen.tabMini,
    title: t(<>Mini <em>abdominoplastia</em></>, <>Mini <em>tummy tuck</em></>),
    body: t(<>Al igual que en la abdominoplastia tradicional, en la mini abdominoplastia realizamos un triple corsé interno para restaurar la firmeza de la pared muscular tras un embarazo o una pérdida significativa de peso. La diferencia radica en una incisión mucho más corta y discreta, siendo la opción ideal para pacientes que presentan flacidez localizada únicamente en la parte inferior del abdomen.</>, <>As in the traditional tummy tuck, in the mini tummy tuck we create a triple internal corset to restore the firmness of the muscle wall after pregnancy or significant weight loss. The difference lies in a much shorter, more discreet incision, making it the ideal option for patients with laxity located only in the lower abdomen.</>),
  },
  {
    id: "abdominoplastia-circular",
    tab: t(<>Abdominoplastia <br /> circular</>, <>Circumferential<br />tummy tuck</>),
    tabImage: abdomen.tabCircular,
    title: t(<><em>Abdominoplastia</em> circular</>, <>Circumferential <em>tummy tuck</em></>),
    body: t(<>La abdominoplastia circular aborda de forma integral la flacidez en todo el contorno del tronco —abdomen, cintura y espalda baja—, ideal tras pérdidas masivas de peso. Al igual que nuestras otras técnicas, incluye un triple corsé interno para restaurar la firmeza estructural y lograr una silueta armónica en 360 grados.</>, <>The circumferential tummy tuck comprehensively addresses laxity around the entire trunk —abdomen, waist and lower back—, ideal after massive weight loss. Like our other techniques, it includes a triple internal corset to restore structural firmness and achieve a harmonious silhouette in 360 degrees.</>),
  },
];

const details = ({ t }: I18n) => [
  { title: "Ribxcar", asset: abdomen.ribxcar },
  { title: "Quantum", asset: abdomen.quantum },
  { title: t("Lipobrazos", "Arm lipo"), asset: abdomen.lipobrazos },
];

export function Abdomen({ lang }: { lang: Lang }) {
  const text = i18n(lang);
  const { t, to } = text;
  return (
    <>
      <h1 className="sr-only">{t("Procedimientos de abdomen", "Abdomen procedures")}</h1>

      {/* Hero */}
      <HeroVideo
        name="hero-abdomen"
        className="aspect-[4/3] max-h-[calc(100svh-6rem)] w-full sm:aspect-[830/252]"
      />

      {/* Procedure tabs */}
      <nav aria-label={t("Procedimientos de abdomen", "Abdomen procedures")} className="section-x pt-6">
        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {procedures(text).map((p) => (
            <li key={p.id}>
              <JumpLink
                id={p.id}
                className="group relative flex items-center justify-center overflow-hidden rounded-[5px] shadow-card"
              >
                <CroppedImage
                  asset={p.tabImage}
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="w-full"
                  imgClassName="transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute px-2 text-center font-serif text-[22px] leading-[0.95] text-cream italic drop-shadow-[0_1px_4px_rgb(0_0_0/0.3)] sm:text-[30px] xl:text-[38px]">
                  {p.tab}
                </span>
              </JumpLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Procedures */}
      <div className="section-x space-y-16 py-14 lg:space-y-24 lg:py-20">
        {procedures(text).map((p, i) => (
          <section
            key={p.id}
            id={p.id}
            className="grid scroll-mt-6 items-center gap-8 md:grid-cols-2 lg:gap-14"
          >
            <div className={i % 2 === 1 ? "md:order-2" : ""}>
              <BeforeAfter
                lang={lang}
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
              <PillLink href={to("/valoracion")} className="mt-5">
                {t("Agenda una valoración", "Book an evaluation")}
              </PillLink>
            </div>
          </section>
        ))}
      </div>

      {/* Detalles que perfeccionan el resultado */}
      <section className="section-x pb-12">
        <h2 className="font-serif text-[40px] leading-[1.05] lg:text-[47px]">
          {t(<>Detalles que <em>perfeccionan</em> <br /> el resultado</>, <>Details that <em>perfect</em><br />the result</>)}
        </h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-3 lg:gap-6">
          {details(text).map((d) => (
            <li
              key={d.title}
              className="relative overflow-hidden rounded-[5px]"
            >
              <CroppedImage
                asset={d.asset}
                sizes="(min-width: 640px) 33vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/55 via-navy/10 to-transparent" />
              <p className="absolute inset-x-0 bottom-1 text-center font-serif text-[52px] leading-none text-cream italic sm:text-[44px] lg:text-[64px]">
                {d.title}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <div className="section-x pt-2 pb-14">
        <div className="mx-auto max-w-[66rem]">
          <WideCta lang={lang} />
        </div>
      </div>
    </>
  );
}
