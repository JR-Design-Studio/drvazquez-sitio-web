import type { Metadata } from "next";
import type { ReactNode } from "react";
import { HeroVideo } from "@/components/HeroVideo";
import { BeforeAfter } from "@/components/BeforeAfter";
import { Dots, PillLink, WideCta } from "@/components/ui";
import { CroppedImage, type CroppedAsset } from "@/components/CroppedImage";
import { IMAGES } from "@/lib/images";
import { VALORACION_HREF } from "@/lib/site";

const { abdomen } = IMAGES;

export const metadata: Metadata = {
  title: "Abdomen",
};

type Procedure = {
  id: string;
  tab: ReactNode;
  tabImage: CroppedAsset;
  title: ReactNode;
  body: ReactNode;
};

const PROCEDURES: Procedure[] = [
  {
    id: "lipoescultura",
    tab: "Lipoescultura",
    tabImage: abdomen.tabLipoescultura,
    title: <em>Lipoescultura</em>,
    body: (
      <>
        La lipoescultura se enfoca en un esculpido integral en abdomen, cintura
        y espalda donde se aplica la tecnología <strong>Microaire</strong> y{" "}
        <strong>Haus</strong> que ayuda a retirar la grasa de forma precisa y
        menos invasiva. Además, incluye un marcaje abdominal hecho al gusto del
        paciente, acordando directamente con el Dr. Vazquez para lograr el
        nivel de definición y naturalidad.
      </>
    ),
  },
  {
    id: "abdominoplastia-extendida",
    tab: (
      <>
        Abdominoplastia
        <br />
        extendida
      </>
    ),
    tabImage: abdomen.tabExtendida,
    title: (
      <>
        <em>Abdominoplastia</em> extendida
      </>
    ),
    body: (
      <>
        La abdominoplastia extendida es ideal para quienes buscan una
        transformación completa y profunda. En este procedimiento se realiza un
        triple corset interno para amarrar los músculos del abdomen,
        restaurando la firmeza muscular. Además se retira la piel sobrante,
        eliminando por completo la flacidez y permitiendo que la definición de
        la liposucción se aprecien al máximo. Existen diferentes tipos de
        abdominoplastia dependiendo del tamaño de corte, en la abdominoplastia
        extendida este corte se hace de cadera a cadera.
      </>
    ),
  },
  {
    id: "mini-abdominoplastia",
    tab: (
      <>
        Mini
        <br />
        abdominoplastia
      </>
    ),
    tabImage: abdomen.tabMini,
    title: (
      <>
        Mini <em>abdominoplastia</em>
      </>
    ),
    body: (
      <>
        Al igual que en la abdominoplastia tradicional, en la mini
        abdominoplastia realizamos un triple corsé interno para restaurar la
        firmeza de la pared muscular tras un embarazo o una pérdida
        significativa de peso. La diferencia radica en una incisión mucho más
        corta y discreta, siendo la opción ideal para pacientes que presentan
        flacidez localizada únicamente en la parte inferior del abdomen.
      </>
    ),
  },
  {
    id: "abdominoplastia-circular",
    tab: (
      <>
        Abdominoplastia
        <br />
        circular
      </>
    ),
    tabImage: abdomen.tabCircular,
    title: (
      <>
        <em>Abdominoplastia</em> circular
      </>
    ),
    body: (
      <>
        La abdominoplastia circular aborda de forma integral la flacidez en
        todo el contorno del tronco —abdomen, cintura y espalda baja—, ideal
        tras pérdidas masivas de peso. Al igual que nuestras otras técnicas,
        incluye un triple corsé interno para restaurar la firmeza estructural y
        lograr una silueta armónica en 360 grados.
      </>
    ),
  },
];

const DETAILS = [
  { title: "Ribxcar", asset: abdomen.ribxcar },
  { title: "Quantum", asset: abdomen.quantum },
  { title: "Lipobrazos", asset: abdomen.lipobrazos },
];

export default function AbdomenPage() {
  return (
    <>
      <h1 className="sr-only">Procedimientos de abdomen</h1>

      {/* Hero */}
      <HeroVideo
        name="hero-abdomen"
        className="aspect-[4/3] max-h-[calc(100svh-6rem)] w-full sm:aspect-[830/252]"
      />

      {/* Procedure tabs */}
      <nav aria-label="Procedimientos de abdomen" className="section-x pt-6">
        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {PROCEDURES.map((p) => (
            <li key={p.id}>
              <a
                href={`#${p.id}`}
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
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Procedures */}
      <div className="section-x space-y-16 py-14 lg:space-y-24 lg:py-20">
        {PROCEDURES.map((p, i) => (
          <section
            key={p.id}
            id={p.id}
            className="grid scroll-mt-6 items-center gap-8 md:grid-cols-2 lg:gap-14"
          >
            <div className={i % 2 === 1 ? "md:order-2" : ""}>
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

      {/* Detalles que perfeccionan el resultado */}
      <section className="section-x pb-12">
        <h2 className="font-serif text-[40px] leading-[1.05] lg:text-[47px]">
          Detalles que <em>perfeccionan</em>
          <br />
          el resultado
        </h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-3 lg:gap-6">
          {DETAILS.map((d) => (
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
          <WideCta />
        </div>
      </div>
    </>
  );
}
