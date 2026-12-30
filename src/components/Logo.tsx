import Image from "next/image";

/**
 * Brand logo, white on transparent. Generated from the high-resolution
 * `logotipo.png` (black on white), inverted and cropped to the artwork.
 */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/images/brand/logo-white.png"
      alt="Victor Vazquez — cirujano plástico"
      width={650}
      height={284}
      preload
      sizes="256px"
      className={`block h-auto ${className}`}
    />
  );
}
