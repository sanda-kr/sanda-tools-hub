import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { APPS } from "@/lib/apps";
import { toolBySlug } from "@/lib/tools";
import { absoluteUrl, appPageUrl, localePath, type Locale } from "@/lib/site";
import { UI } from "@/lib/ui";
import { ORG, breadcrumb, pageMeta } from "@/lib/seo";
import { Shell } from "@/components/Shell";
import { JsonLd } from "@/components/JsonLd";

const TITLE = {
  en: "SANDA Apps: Offline, No-Account Utility Apps for Fasting, Medication, Music, Sleep & More",
  ko: "SANDA 앱 목록: 계정 없이 기기에 기록하는 단식·복약·음악·수면 앱",
  ja: "SANDAアプリ一覧：アカウント不要で端末に記録する断食・服薬・音楽・睡眠アプリ",
};
const DESC = {
  en: `Directory of ${APPS.length} SANDA apps with honest release status, what each app stores on your device, and the free web tool that goes with it.`,
  ko: `계정 없이 기록을 기기에 저장하는 SANDA 앱 ${APPS.length}종의 출시 상태, 저장하는 정보, 함께 쓰는 무료 웹 도구를 정직하게 정리했어요.`,
  ja: `アカウント不要で記録を端末に保存するSANDAアプリ${APPS.length}種について、提供状況、保存する情報、対応する無料Webツールを正直にまとめました。`,
};

export function appsMetadata(locale: Locale) {
  return pageMeta(locale, "/apps/", TITLE[locale], DESC[locale], true);
}

export function AppsPage({ locale }: { locale: Locale }) {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ItemList",
        name: UI.appsHeading[locale],
        url: absoluteUrl(localePath(locale, "/apps/")),
        itemListElement: APPS.map((app, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: { "@type": "SoftwareApplication", name: app.name[locale], identifier: app.identifier, url: appPageUrl(locale, app.slug), description: app.summary[locale], publisher: ORG },
        })),
      },
      breadcrumb(locale, [{ name: UI.home[locale], path: "/" }, { name: UI.appsHeading[locale], path: "/apps/" }]),
    ],
  };
  return (
    <Shell locale={locale} path="/apps/">
      <JsonLd data={data} />
      <div className="wrap">
        <header className="page-head" style={{ paddingTop: 40 }}>
          <h1>{UI.appsHeading[locale]}</h1>
          <p>{UI.appsLead[locale]}</p>
        </header>
        <div className="grid">
          {APPS.map(app => {
            const tool = app.tool ? toolBySlug(app.tool) : undefined;
            return (
              <article key={app.slug} id={app.slug} className="card">
                <span className="tag">{app.category[locale]}</span>
                <h2 style={{ fontSize: 19 }}>{app.name[locale]}</h2>
                <p>{app.summary[locale]}</p>
                <p style={{ fontSize: 13.5 }}><b>{UI.status[locale]}:</b> {app.status[locale]}</p>
                <div className="row" style={{ marginTop: "auto" }}>
                  <a className="btn btn-sm" href={appPageUrl(locale, app.slug)}>{UI.openApp[locale]} <ArrowUpRight size={15} aria-hidden="true" /></a>
                  {tool ? <Link className="btn btn-ghost btn-sm" href={localePath(locale, `/tools/${tool.slug}/`)}>{UI.tryTool[locale]} <ArrowRight size={15} aria-hidden="true" /></Link> : null}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </Shell>
  );
}
