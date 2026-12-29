import { PRIVACY_SECTIONS, PRIVACY_UPDATED } from "@/lib/aviso-privacidad";
import { PRIVACY_SECTIONS_EN, PRIVACY_UPDATED_EN } from "@/lib/privacy-notice";
import { i18n, type Lang } from "@/lib/i18n";

export function Privacy({ lang }: { lang: Lang }) {
  const { t } = i18n(lang);
  return (
    <article className="section-x py-12 text-navy lg:py-20">
      <h1 className="font-serif text-[40px] leading-tight sm:text-5xl lg:text-[64px]">
        {t(<>Aviso de <em>privacidad</em></>, <>Privacy <em>notice</em></>)}
      </h1>
      <p className="mt-2 font-open text-[15px]">{t(PRIVACY_UPDATED, PRIVACY_UPDATED_EN)}</p>

      <div className="mt-10 max-w-[68rem] space-y-10 font-open text-[15px] leading-relaxed lg:text-[17px]">
        {(lang === "en" ? PRIVACY_SECTIONS_EN : PRIVACY_SECTIONS).map((section) => (
          <section key={section.title}>
            <h2 className="font-spartan text-[22px] leading-tight font-bold lg:text-[27px]">
              {section.title}
            </h2>
            <div className="mt-4 space-y-4">
              {section.blocks.map((block, i) => {
                if (block.type === "list")
                  return (
                    <ul key={i} className="list-disc space-y-2 pl-6">
                      {block.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  );
                if (block.type === "subtitle")
                  return (
                    <h3 key={i} className="pt-2 font-bold">
                      {block.text}
                    </h3>
                  );
                return <p key={i}>{block.text}</p>;
              })}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}
