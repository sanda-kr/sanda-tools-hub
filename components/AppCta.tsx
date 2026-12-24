import { ArrowUpRight, Monitor, Smartphone } from "lucide-react";
import { appBySlug } from "@/lib/apps";
import { appPageUrl, type Locale } from "@/lib/site";
import { UI } from "@/lib/ui";

export function AppCta({ slugs, locale }: { slugs: string[]; locale: Locale }) {
  return (
    <>
      {slugs.map(slug => {
        const app = appBySlug(slug);
        const Device = slug === "disksweep" ? Monitor : Smartphone;
        const kicker = slug === "coredrill" ? { en: "Full game preview", ko: "정식 게임 미리보기", ja: "製品版のご紹介" }[locale] : UI.ctaKicker[locale];
        return (
          <aside className="cta" key={slug} aria-label={app.name[locale]}>
            <span className="kicker"><Device size={15} aria-hidden="true" />{slug === "disksweep" ? "macOS" : kicker}</span>
            <h2>{app.name[locale]} <span style={{ fontWeight: 500, color: "#aeb6ff" }}>· {app.category[locale]}</span></h2>
            <p>{app.summary[locale]}</p>
            <a className="btn" href={appPageUrl(locale, slug)}>
              {UI.ctaButton[locale]} <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <p className="status">{UI.status[locale]}: {app.status[locale]}</p>
          </aside>
        );
      })}
    </>
  );
}
