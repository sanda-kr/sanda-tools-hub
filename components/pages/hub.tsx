import Link from "next/link";
import { ArrowRight, ChevronRight, ShieldCheck } from "lucide-react";
import { TOOLS } from "@/lib/tools";
import { GUIDES } from "@/lib/alternatives";
import { APPS, appBySlug } from "@/lib/apps";
import { SITE_NAME, SITE_URL, absoluteUrl, localePath, HTML_LANG, type Locale } from "@/lib/site";
import { UI } from "@/lib/ui";
import { ORG, pageMeta } from "@/lib/seo";
import { Shell } from "@/components/Shell";
import { JsonLd } from "@/components/JsonLd";
import { ToolIcon } from "@/components/icons";

const HUB_TITLE = {
  en: "Free calculators, barcode generator and interval timer | SANDA",
  ko: "무료 생활 계산기·바코드 생성기·인터벌 타이머 | SANDA",
  ja: "無料の生活計算機・バーコード生成・インターバルタイマー | SANDA",
};
const HUB_DESC = {
  en: `Use ${TOOLS.length} free browser tools for sleep, medication refills, tuning, fuel costs, shift pay, QR codes and more. No sign-up or installation required.`,
  ko: `수면·복약·튜닝부터 연비, 교대 수당, QR 생성까지 ${TOOLS.length}가지 무료 도구를 가입이나 설치 없이 브라우저에서 이용하세요.`,
  ja: `睡眠、服薬、チューニングから燃費、シフト手当、QR生成まで、${TOOLS.length}種類の無料ツールを登録やインストールなしで使えます。`,
};

export function hubMetadata(locale: Locale) {
  return pageMeta(locale, "/", HUB_TITLE[locale], HUB_DESC[locale], true);
}

export function HubPage({ locale }: { locale: Locale }) {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      ORG,
      { "@type": "WebSite", "@id": `${SITE_URL}/#site`, name: SITE_NAME[locale], url: absoluteUrl(localePath(locale, "/")), inLanguage: HTML_LANG[locale], publisher: { "@id": ORG["@id"] } },
      {
        "@type": "ItemList",
        name: UI.toolsHeading[locale],
        itemListElement: TOOLS.map((tool, i) => ({ "@type": "ListItem", position: i + 1, name: tool.name[locale], url: absoluteUrl(localePath(locale, `/tools/${tool.slug}/`)) })),
      },
    ],
  };
  return (
    <Shell locale={locale} path="/">
      <JsonLd data={data} />
      <section className="hero">
        <div className="wrap">
          <span className="kicker"><ShieldCheck size={15} aria-hidden="true" />{UI.heroKicker[locale]}</span>
          <h1>{UI.heroTitle[locale]}</h1>
          <p>{UI.heroLead[locale]}</p>
        </div>
      </section>
      <section className="section" id="tools" aria-labelledby="tools-h">
        <div className="wrap">
          <div className="section-head"><h2 id="tools-h">{UI.toolsHeading[locale]}</h2></div>
          <div className="grid">
            {TOOLS.map(tool => (
              <Link key={tool.slug} className="card" href={localePath(locale, `/tools/${tool.slug}/`)}>
                <span className="icon-tile"><ToolIcon slug={tool.slug} /></span>
                <h3>{tool.name[locale]}</h3>
                <p>{tool.description[locale]}</p>
                <span className="more">{tool.apps.map(a => appBySlug(a).name[locale]).join(" · ")} <ArrowRight size={15} aria-hidden="true" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="section" aria-labelledby="how-h">
        <div className="wrap">
          <div className="section-head"><h2 id="how-h">{UI.howHeading[locale]}</h2></div>
          <ol className="steps">{UI.how.map((s, i) => <li key={i}>{s[locale]}</li>)}</ol>
        </div>
      </section>
      <section className="section" id="guides" aria-labelledby="guides-h">
        <div className="wrap">
          <div className="section-head">
            <div><h2 id="guides-h">{UI.guidesHeading[locale]}</h2><p className="section-lead">{UI.guidesLead[locale]}</p></div>
          </div>
          <ul className="list-plain">
            {GUIDES.map(g => (
              <li key={g.slug}>
                <Link className="guide-link" href={localePath(locale, `/alternatives/${g.slug}/`)}>
                  <span>{g.title[locale]}</span><ChevronRight size={18} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section" aria-labelledby="apps-h">
        <div className="wrap">
          <div className="section-head">
            <div><h2 id="apps-h">{UI.appsHeading[locale]}</h2><p className="section-lead">{UI.appsLead[locale]}</p></div>
            <Link className="btn btn-ghost btn-sm" href={localePath(locale, "/apps/")}>{UI.allApps[locale]} <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
          <div className="grid">
            {APPS.slice(0, 6).map(app => (
              <Link key={app.slug} className="card" href={localePath(locale, "/apps/") + `#${app.slug}`}>
                <span className="tag">{app.category[locale]}</span>
                <h3>{app.name[locale]}</h3>
                <p>{app.summary[locale]}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Shell>
  );
}
