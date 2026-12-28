import Image from "next/image";
import { INSTAGRAM_URL, TIKTOK_URL, WHATSAPP_URL } from "@/lib/site";

/** White WhatsApp / Instagram / TikTok icons. */
export function SocialLinks() {
  return (
    <>
      <a href={WHATSAPP_URL} aria-label="WhatsApp">
        <Image src="/images/icons/whatsapp.svg" alt="" width={21} height={21} className="size-6" />
      </a>
      <a href={INSTAGRAM_URL} aria-label="Instagram">
        <Image src="/images/icons/instagram.svg" alt="" width={21} height={21} className="size-6" />
      </a>
      <a href={TIKTOK_URL} aria-label="TikTok">
        <Image src="/images/icons/tiktok.png" alt="" width={28} height={32} className="h-6 w-auto" />
      </a>
    </>
  );
}
