import { CroppedImage, type CroppedAsset } from "./CroppedImage";
import { PillLink } from "./ui";
import { i18n, type Lang } from "@/lib/i18n";

/** "Sobre el cirujano" block, shared by Inicio and Sobre el cirujano. */
export function DoctorIntro({
  lang,
  ctaLabel,
  ctaHref,
  photo,
  as: Heading = "h2",
}: {
  lang: Lang;
  photo: CroppedAsset;
  ctaLabel: string;
  ctaHref: string;
  as?: "h1" | "h2";
}) {
  const { t } = i18n(lang);
  return (
    <div className="grid items-center gap-8 md:grid-cols-[minmax(0,300px)_1fr] lg:gap-14">
      <CroppedImage
        asset={photo}
        alt="Dr. Victor Manuel Vázquez Brambila"
        sizes="300px"
        className="mx-auto w-full max-w-[300px] rounded-[10px] shadow-card"
      />

      <div>
        <p className="text-lg">{t("Sobre el cirujano", "About the surgeon")}</p>
        <Heading className="mt-1 font-serif text-[32px] leading-tight sm:text-[40px] lg:text-[45px]">
          Dr. Victor Manuel <em>Vázquez</em> Brambila
        </Heading>
        <p className="text-lg font-bold">CMCPER 2479</p>

        <div className="mt-5 space-y-0 text-[15px] leading-[1.45] lg:text-base">
          <p>
            {t(<>Para el Dr. Victor Manuel Vázquez Brambila, cada cuerpo tiene una escencia única y merece una planeación a su medida. Como cirujano plástico certificado <strong>CMCPER #2479</strong>, dedica su práctica a perfeccionar el contorno corporal, priorizando siempre la armonia estética y la seguridad en cada intervención.</>, <>For Dr. Victor Manuel Vázquez Brambila, every body has a unique essence and deserves planning tailored to it. As a certified plastic surgeon, <strong>CMCPER #2479</strong>, he dedicates his practice to perfecting body contour, always prioritizing aesthetic harmony and safety in every procedure.</>)}
          </p>
          <p>
            {t(<>Realiza procedimientos en Guadalajara y Tijuana con su consultorio principal en <strong> Hospital Puerta de Hierro Andares, brindando acompañamiento integral y estándares hospitalarios de primer nivel en </strong> cada etapa de tu transformación.</>, <>He performs procedures in Guadalajara and Tijuana, with his main office at <strong>Hospital Puerta de Hierro Andares, providing comprehensive support and first-class hospital standards at</strong> every stage of your transformation.</>)}
          </p>
        </div>

        <PillLink href={ctaHref} className="mt-5">
          {ctaLabel}
        </PillLink>
      </div>
    </div>
  );
}
