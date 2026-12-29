/** `en` labels are shown on the English pages (/en/…). */
export const NAV_LINKS = [
  { href: "/sobre-el-cirujano", label: "Sobre el cirujano", en: "About the surgeon" },
  { href: "/procedimientos", label: "Procedimientos", en: "Procedures" },
  { href: "/estetica-avanzada", label: "Estética avanzada", en: "Advanced aesthetics" },
  { href: "/turismo-medico", label: "Turismo médico", en: "Medical tourism" },
  { href: "/blog", label: "Blog", en: "Blog" },
  { href: "/contacto", label: "Contacto", en: "Contact" },
] as const;

export const FOOTER_LINKS = [
  { href: "/sobre-el-cirujano", label: "Sobre el cirujano", en: "About the surgeon" },
  { href: "/procedimientos", label: "Procedimientos", en: "Procedures" },
  { href: "/estetica-avanzada", label: "Estética avanzada", en: "Advanced aesthetics" },
  { href: "/turismo-medico", label: "Pacientes foráneos", en: "Out-of-town patients" },
  { href: "/blog", label: "Blog", en: "Blog" },
  { href: "/contacto", label: "Contacto", en: "Contact" },
] as const;

export const INSTAGRAM_URL = "https://www.instagram.com/drvazquezplastic/";
export const TIKTOK_URL = "https://www.tiktok.com/@drvazquezplastic";

export const CONTACT_EMAIL = "contacto@drvazquezplasticsurgery.com";
export const CONTACT_PHONE = "+52 331796 0044";
export const WHATSAPP_URL = "https://wa.me/523317960044";

/** WhatsApp chat with a prefilled message. */
export function whatsappUrl(message: string) {
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
}
