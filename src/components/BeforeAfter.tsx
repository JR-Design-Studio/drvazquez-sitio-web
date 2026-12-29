import { CroppedImage, type CroppedAsset } from "./CroppedImage";
import { i18n, type Lang } from "@/lib/i18n";

/** Side-by-side before/after photos (rounded, with drop shadow). */
export function BeforeAfter({
  lang,
  before,
  after,
  labels = false,
  className = "",
}: {
  lang: Lang;
  before: CroppedAsset;
  after: CroppedAsset;
  labels?: boolean;
  className?: string;
}) {
  const { t } = i18n(lang);
  const items = [
    { asset: before, label: t("Antes", "Before") },
    { asset: after, label: t("Después", "After") },
  ];
  return (
    <div className={`grid grid-cols-2 gap-0 ${className}`}>
      {items.map((item) => (
        <figure key={item.label} className="relative">
          <CroppedImage
            asset={item.asset}
            alt={t(`${item.label} del procedimiento`, `${item.label} the procedure`)}
            sizes="(min-width: 768px) 240px, 45vw"
            className="rounded-[10px] shadow-card"
          />
          {labels && (
            <figcaption className="absolute inset-x-0 bottom-1 text-center font-serif text-[40px] leading-none text-cream italic sm:text-[52px] lg:text-[60px]">
              {item.label}
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  );
}
