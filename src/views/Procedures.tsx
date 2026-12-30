import Link from "next/link";
import { WideCta } from "@/components/ui";
import { CroppedImage } from "@/components/CroppedImage";
import { IMAGES } from "@/lib/images";
import { SIZES } from "@/lib/hero-images";
import { i18n, type I18n, type Lang } from "@/lib/i18n";

const { procedimientos } = IMAGES;

const areas = ({ t, to }: I18n) => [
  {
    title: t("Abdomen", "Abdomen"),
    href: to("/procedimientos/abdomen"),
    asset: procedimientos.abdomen,
    text: t("Un abdomen plano y definido comienza con una planeación anatómica a tu medida. Mediante diferentes procedimientos, buscamos estilizar el contorno, mejorar la definición y entregar resultados proporcionados.", "A flat, defined abdomen starts with anatomical planning tailored to you. Through different procedures, we seek to refine the contour, improve definition and deliver proportionate results."),
  },
  {
    title: t("Senos", "Breast"),
    href: to("/procedimientos/senos"),
    asset: procedimientos.senos,
    text: t("Realzar tu escote con volumen, firmeza y proporción mediante una valoración anatómica personalizada. Redefinimos la posición y el contorno de los senos para lograr un resultado armónico, equilibrado y natural con el resto de tu silueta.", "Enhance your neckline with volume, firmness and proportion through a personalized anatomical evaluation. We redefine the position and contour of the breasts for a harmonious, balanced and natural result with the rest of your silhouette."),
  },
  {
    title: t("Full body", "Full body"),
    href: to("/procedimientos/full-body"),
    asset: procedimientos.fullBody,
    text: t("Renueva tu figura con una combinación de procedimientos diseñada especialmente para restaurar la firmeza y el contorno de tu cuerpo después de la maternidad.", "Renew your figure with a combination of procedures designed especially to restore your body’s firmness and contour after motherhood."),
  },
];

const tech = ({ t }: I18n) => [
  {
    name: "Heus",
    text: t("Facilita el desprendimiento de la grasa localizada para favorecer el moldeado y la definición corporal, complementando el procedimiento quirúrgico con mayor precisión y armonía.", "Helps loosen localized fat to support body shaping and definition, complementing the surgical procedure with greater precision and harmony."),
  },
  {
    name: "Microaire",
    text: t("Tecnología de liposucción asistida por potencia que permite extraer la grasa con mayor precisión y suavidad, favoreciendo un moldeado uniforme y una recuperación más amable para el tejido.", "Power-assisted liposuction technology that removes fat with greater precision and smoothness, supporting even shaping and a gentler recovery for the tissue."),
  },
  {
    name: t("Ultrasonido", "Ultrasound"),
    text: t("Permite visualizar los planos anatómicos en tiempo real durante la transferencia de grasa (BBL), priorizando la seguridad y la precisión del resultado.", "Allows the anatomical planes to be seen in real time during fat transfer (BBL), prioritizing safety and precision in the result."),
  },
];

export function Procedures({ lang }: { lang: Lang }) {
  const text = i18n(lang);
  const { t } = text;
  return (
    <>
      {/* Hero */}
      <section className="relative flex max-h-[calc(100svh-6rem)] items-center justify-center overflow-hidden">
        <CroppedImage
          asset={procedimientos.hero}
          preload
          sizes={SIZES.procedures}
          className="w-full shrink-0"
        />
        <div className="absolute inset-0 bg-white/15" />
        <div className="absolute px-6 text-center text-ink">
          <h1 className="font-serif text-[clamp(30px,5vw,88px)] leading-none">
            VV Body Design
          </h1>
          <p className="mt-1 pl-[20%] text-[clamp(11px,1.2vw,22px)] font-bold text-navy">
            {t("Tu mejor versión, creado con precisión", "Your best self, created with precision")}
          </p>
        </div>
      </section>

      <div className="section-x py-12">
      <p className="mx-auto max-w-[62rem] text-center text-[17px] leading-snug text-navy lg:text-xl">
        {t("VV Body Design es el conjunto de procedimientos, técnicas y tecnologías que selecciona el Dr Victor Vazquez para cada una de sus pacientes, tomando en cuenta sus antecedentes, anatomía única y objetivos. Todo desde una perspectiva de naturalidad, armonía y seguridad.", "VV Body Design is the set of procedures, techniques and technologies that Dr. Victor Vazquez selects for each of his patients, taking into account their medical history, unique anatomy and goals. All from a perspective of naturalness, harmony and safety.")}
      </p>
      </div>

      {/* Áreas */}
      <section className="section-x">
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {areas(text).map((area) => (
            <li key={area.title}>
              <Link
                href={area.href}
                className="group relative block overflow-hidden rounded-[5px] shadow-card"
              >
                <CroppedImage
                  asset={area.asset}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  imgClassName="transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />
                <div className="absolute inset-x-0 top-[44%] bottom-0 flex flex-col px-5 pb-4 text-white">
                  <h2 className="font-serif text-[46px] leading-none italic">
                    {area.title}
                  </h2>
                  <p className="mt-2 text-[14px] leading-snug">{area.text}</p>
                  <p className="mt-auto text-right font-spartan text-[17px] font-bold">
                    {t("Ver más...", "See more...")}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <div className="section-x py-12">
        <div className="mx-auto max-w-[66rem]">
          <WideCta lang={lang} />
        </div>
      </div>

      {/* Tecnología */}
      <section className="section-x grid gap-10 pb-16 md:grid-cols-2 md:items-center lg:gap-14">
        <div>
          <h2 className="font-serif text-[40px] leading-[1.05] lg:text-[47px]">
            {t(<>Tecnología que <br /> <em>potencia resultados</em></>, <>Technology that<br /><em>enhances results</em></>)}
          </h2>
          <CroppedImage
            asset={procedimientos.tecnologia}
            alt={t("Quirófano con equipo médico de vanguardia", "Operating room with state-of-the-art medical equipment")}
            sizes="(min-width: 768px) 45vw, 100vw"
            className="mt-5 rounded-[10px] shadow-card"
          />
        </div>
        <dl className="space-y-7">
          {tech(text).map((t) => (
            <div key={t.name}>
              <dt className="font-serif text-[30px] leading-tight font-bold text-navy">
                {t.name}
              </dt>
              <dd className="mt-1 text-[15px] leading-snug">{t.text}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
