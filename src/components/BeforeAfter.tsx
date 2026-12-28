import { CroppedImage, type CroppedAsset } from "./CroppedImage";

/** Side-by-side before/after photos (rounded, with drop shadow). */
export function BeforeAfter({
  before,
  after,
  labels = false,
  className = "",
}: {
  before: CroppedAsset;
  after: CroppedAsset;
  labels?: boolean;
  className?: string;
}) {
  const items = [
    { asset: before, label: "Antes" },
    { asset: after, label: "Después" },
  ];
  return (
    <div className={`grid grid-cols-2 gap-0 ${className}`}>
      {items.map((item) => (
        <figure key={item.label} className="relative">
          <CroppedImage
            asset={item.asset}
            alt={`${item.label} del procedimiento`}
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
