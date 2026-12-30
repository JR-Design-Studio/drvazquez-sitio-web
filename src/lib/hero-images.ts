import { getImageProps } from "next/image";
import { croppedSizes } from "@/components/CroppedImage";
import type { WarmImage } from "@/components/ImageWarmup";
import { IMAGES } from "./images";

/** Rendered width of the main photo of each page. */
export const SIZES = {
  photoHero: "(max-width: 639px) 250vw, 100vw",
  procedures: "(min-width: 1320px) 1240px, 100vw",
  contact: "(min-width: 768px) 100vw, 250vw",
  evaluation: "(min-width: 768px) 700px, 90vw",
  booking: "78vw",
};

const optimized = (src: string, sizes: string): WarmImage => {
  const { props } = getImageProps({ src, alt: "", fill: true, sizes });
  return { src: props.src, srcSet: props.srcSet, sizes: props.sizes };
};

const { procedimientos, sobre, valoracion } = IMAGES;

/** Main photo of every page, in the same version the page will ask for. */
export const heroImages = (): WarmImage[] => [
  ...["inicio", "abdomen", "senos", "full-body"].map((name) => ({ src: `/videos/hero-${name}-poster.jpg` })),
  optimized(procedimientos.hero.src, croppedSizes(procedimientos.hero, SIZES.procedures)),
  optimized(sobre.doctor.src, croppedSizes(sobre.doctor, "300px")),
  optimized("/images/estetica/hero.png", SIZES.photoHero),
  optimized("/images/turismo/hero.png", SIZES.photoHero),
  optimized(procedimientos.hero.src, SIZES.contact),
  optimized(valoracion.modelo.src, croppedSizes(valoracion.modelo, SIZES.evaluation)),
];
