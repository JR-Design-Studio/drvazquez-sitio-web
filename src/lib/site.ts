export const NAV_LINKS = [
  { href: "/sobre-el-cirujano", label: "Sobre el cirujano" },
  { href: "/procedimientos", label: "Procedimientos" },
  { href: "/estetica-avanzada", label: "Estética avanzada" },
  { href: "/turismo-medico", label: "Turismo médico" },
  { href: "/blog", label: "Blog" },
  { href: "/contacto", label: "Contacto" },
] as const;

export const FOOTER_LINKS = [
  { href: "/sobre-el-cirujano", label: "Sobre el cirujano" },
  { href: "/procedimientos", label: "Procedimientos" },
  { href: "/estetica-avanzada", label: "Estética avanzada" },
  { href: "/turismo-medico", label: "Pacientes foráneos" },
  { href: "/blog", label: "Blog" },
  { href: "/contacto", label: "Contacto" },
] as const;

export const INSTAGRAM_URL = "https://www.instagram.com/drvazquezplastic/";
export const TIKTOK_URL = "https://www.tiktok.com/@drvazquezplastic";

/** Every "agenda / consulta" call to action lands here first. */
export const VALORACION_HREF = "/valoracion";

export const CONTACT_EMAIL = "contacto@drvazquezplasticsurgery.com";
export const CONTACT_PHONE = "+52 331796 0044";
export const WHATSAPP_URL = "https://wa.me/523317960044";

/** WhatsApp chat with a prefilled message. */
export function whatsappUrl(message: string) {
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
}
