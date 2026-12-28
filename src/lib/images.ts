import type { CroppedAsset } from "@/components/CroppedImage";

/*
 * Every photo with the exact crop it has in Figma ("Website Production").
 * crop = [x, y, w, h] of the source image (fractions) that the Figma mask
 * shows; aspect = width / height of that mask. Values were derived from the
 * mask and image-fill geometry of each node (node ids in comments).
 */

const img = (
  src: string,
  width: number,
  height: number,
  crop: CroppedAsset["crop"],
  aspect: number,
): CroppedAsset => ({ src, width, height, crop, aspect });

const PORTRAIT = [2731, 4096] as const; // most studio photos

export const IMAGES = {
  inicio: {
    // 118:242 / 118:232 / 118:237
    categoriaAbdomen: img("/images/inicio/categoria-abdomen.png", ...PORTRAIT, [0.2436, 0.4799, 0.5884, 0.1989], 244.2 / 82.55),
    categoriaSenos: img("/images/inicio/categoria-senos.png", ...PORTRAIT, [0.0665, 0.3531, 0.8567, 0.2762], 244.2 / 82.55),
    categoriaPiel: img("/images/inicio/categoria-piel.png", 308, 473, [0, 0.3103, 1, 0.2202], 244.2 / 82.55),
    // 118:248
    doctor: img("/images/sobre/doctor.png", 157, 236, [0, 0, 1, 0.7193], 206.8 / 223.7),
    // 118:294 / 118:299
    antes: img("/images/inicio/antes.png", 251, 334, [0.019, 0, 0.9621, 1], 160.9 / 222.9),
    despues: img("/images/inicio/despues.png", 253, 450, [0.196, 0.2254, 0.5822, 0.5505], 160.9 / 222.9),
    // 118:307 / 118:312
    ctaValoracion: img("/images/inicio/cta-valoracion.png", 2730, 4096, [0.1144, 0.5746, 0.7686, 0.2611], 413.7 / 175.6),
    ctaPreguntas: img("/images/inicio/cta-preguntas.png", 2926, 4096, [0.225, 0.6528, 0.4914, 0.167], 413.7 / 175.6),
  },
  sobre: {
    // 118:675
    doctor: img("/images/sobre/doctor.png", 157, 236, [0.0393, 0, 0.9214, 0.7193], 206.8 / 242.8),
    // 118:681 / 118:696 / 118:686 / 118:691
    udg: img("/images/sobre/udg.png", 134, 134, [0, 0, 1, 1], 1),
    totalsafe: img("/images/sobre/totalsafe.png", 343, 134, [0.3053, 0, 0.3894, 1], 1),
    cmcper: img("/images/sobre/cmcper.png", 113, 113, [0, 0, 1, 1], 1),
    // 118:707
    vvBodyDesign: img("/images/sobre/vv-body-design.png", 2926, 4096, [0.1373, 0.0197, 0.7252, 0.7849], 249.3 / 377.6),
    // 118:723
    hospital: img("/images/sobre/hospital.png", 253, 450, [0, 0.2779, 1, 0.4442], 324.7 / 255.9),
  },
  procedimientos: {
    // 118:837 (object-contain fill, converted to image fractions)
    hero: img("/images/procedimientos/hero.png", 4096, 2731, [0.0191, 0.0272, 0.9802, 0.446], 829.7 / 251.8),
    // 118:850 / 118:899 / 118:905
    abdomen: img("/images/procedimientos/abdomen.png", ...PORTRAIT, [0.0871, 0, 0.7846, 0.7661], 243.1 / 296.7),
    senos: img("/images/inicio/categoria-senos.png", ...PORTRAIT, [0, 0.0423, 1, 0.9154], 243.1 / 296.7),
    fullBody: img("/images/procedimientos/full-body.png", ...PORTRAIT, [0.2221, 0.273, 0.5327, 0.4338], 243.1 / 296.7),
    // 118:919
    tecnologia: img("/images/procedimientos/tecnologia.png", 486, 324, [0, 0.0662, 1, 0.8676], 323.9 / 186.9),
  },
  abdomen: {
    // 118:420 / 118:430 / 118:440 / 118:450
    tabLipoescultura: img("/images/inicio/cta-preguntas.png", 2926, 4096, [0.1495, 0.6497, 0.6568, 0.1835], 194.4 / 76.01),
    tabExtendida: img("/images/procedimientos/abdomen.png", ...PORTRAIT, [0.1776, 0.32, 0.5291, 0.2073], 194.4 / 76.01),
    tabMini: img("/images/abdomen/mini-abdominoplastia.png", ...PORTRAIT, [0.1261, 0.8165, 0.6084, 0.1586], 194.4 / 76.01),
    tabCircular: img("/images/abdomen/abdominoplastia-circular.png", ...PORTRAIT, [0.3331, 0.5171, 0.3262, 0.085], 194.4 / 76.01),
    // 118:460 / 118:465 (same pair repeated on every procedure)
    antes: img("/images/abdomen/antes.png", 113, 150, [0, 0.0687, 1, 0.8625], 160.9 / 185),
    despues: img("/images/inicio/despues.png", 253, 450, [0.185, 0.2636, 0.6044, 0.4742], 160.9 / 185),
    // 118:504 (object-contain fill) / 118:509 / 118:514
    ribxcar: img("/images/abdomen/ribxcar.png", ...PORTRAIT, [0.1525, 0.3175, 0.6775, 0.356], 262.8 / 207.2),
    quantum: img("/images/abdomen/quantum.png", 2926, 4096, [0.2732, 0.3779, 0.5148, 0.2899], 262.8 / 207.2),
    lipobrazos: img("/images/abdomen/lipobrazos.png", ...PORTRAIT, [0.2065, 0.2799, 0.6512, 0.3422], 262.8 / 207.2),
  },
  senos: {
    // 141:1210 / 141:1205
    tabImplantes: img("/images/inicio/cta-preguntas.png", 2926, 4096, [0, 0.3537, 0.987, 0.1459], 398.98 / 82.55),
    tabMastopexia: img("/images/procedimientos/full-body.png", ...PORTRAIT, [0.0005, 0.363, 0.7445, 0.1105], 370.76 / 82.55),
  },
  fullBody: {
    // 141:26 / 141:31
    antes: img("/images/inicio/antes.png", 251, 334, [0.019, 0, 0.9621, 1], 203.43 / 281.93),
    despues: img("/images/turismo/paciente.jpg", ...PORTRAIT, [0.0934, 0.2364, 0.798, 0.737], 203.43 / 281.93),
  },
  turismo: {
    // 141:406 (exported already cropped) / 141:415
    valoracionInicial: img("/images/turismo/valoracion-inicial-hd.png", 769, 467, [0, 0, 1, 1], 769 / 467),
    paciente: img("/images/turismo/paciente.jpg", ...PORTRAIT, [0.2977, 0.0456, 0.3784, 0.9544], 271.7 / 1028.2),
  },
  valoracion: {
    // 141:582 (blog/checklist-viaje-hd.jpg without its background)
    modelo: img("/images/valoracion/modelo-hd.png", 1600, 2400, [0, 0.2854, 1, 0.6797], 538.44 / 548.9),
  },
  /*
   * PROVISIONAL = low-resolution stand-in taken from the Figma render. Crops
   * are relative to the original photo, so dropping the original in at the
   * same path is enough to finish it.
   */
  blog: {
    // 141:616
    quantum: img("/images/abdomen/quantum.png", 2926, 4096, [0.0931, 0.244, 0.8251, 0.465], 384.1 / 304.9),
    // 141:640 / 141:651 / 141:662 / 141:690
    lipoRibxcar: img("/images/blog/lipo-o-ribxcar-hd.jpg", 1800, 2700, [0, 0.3235, 1, 0.4221], 249.46 / 158),
    guiaImplantes: img("/images/blog/guia-implantes-hd.jpg", 1800, 2699, [0, 0.16, 1, 0.4221], 249.46 / 158),
    checklistViaje: img("/images/blog/checklist-viaje-hd.jpg", 1800, 2700, [0, 0.397, 1, 0.4212], 249.46 / 158),
    tiposAbdominoplastia: img("/images/blog/tipos-abdominoplastia-hd.jpg", 1800, 2520, [0, 0.2348, 1, 0.4497], 249.46 / 158),
    // 141:701 / 141:712
    cicatriz: img("/images/turismo/paciente.jpg", ...PORTRAIT, [0, 0.3496, 1, 0.4212], 249.46 / 158),
    lipoBrazos: img("/images/abdomen/lipobrazos.png", ...PORTRAIT, [0, 0.1403, 1, 0.4212], 249.46 / 158),
  },
  estetica: {
    // 141:845 / 141:850 / 141:855 / 141:860 / 141:865 (PROVISIONAL)
    rostro: img("/images/estetica/rostro.jpg", 555, 835, [0, 0.138, 1, 0.7236], 277.66 / 302.1),
    detalle1: img("/images/estetica/detalle-1.jpg", 211, 211, [0, 0.095, 1, 0.809], 105.6 / 85.4),
    detalle2: img("/images/estetica/detalle-2.jpg", 211, 317, [0, 0.23, 1, 0.539], 105.6 / 85.4),
    detalle3: img("/images/estetica/detalle-3.jpg", 458, 571, [0.209, 0.526, 0.461, 0.4385], 105.6 / 125.3),
    detalle4: img("/images/estetica/detalle-4.jpg", 211, 262, [0, 0.0222, 1, 0.955], 105.6 / 125.3),
    // 141:870 / 141:897 / 141:941 and 141:892 / 141:936 / 141:980 (PROVISIONAL)
    laser: img("/images/estetica/laser.jpg", 489, 652, [0, 0.1234, 1, 0.7526], 244.45 / 245.2),
    toxina: img("/images/estetica/laser.jpg", 489, 652, [0, 0.075, 1, 0.8493], 244.45 / 276.7),
    hydrafacial: img("/images/estetica/laser.jpg", 489, 652, [0, 0.1563, 1, 0.6866], 244.45 / 223.7),
    morpheus: img("/images/estetica/morpheus.jpg", 537, 537, [0.0546, 0, 0.8898, 1], 238.7 / 268.27),
    morpheusAlto: img("/images/estetica/morpheus.jpg", 537, 537, [0.118, 0, 0.7635, 1], 238.7 / 312.6),
  },
} as const;
