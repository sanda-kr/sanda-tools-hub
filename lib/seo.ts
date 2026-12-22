import type { Metadata } from "next";
import { LOCALES, OG_LOCALE, SITE_NAME, SITE_URL, alternates, absoluteUrl, localePath, type Locale } from "./site.ts";

export function pageMeta(locale: Locale, path: string, title: string, description: string, absolute = false): Metadata {
  const alt = alternates(locale, path);
  const fullTitle = absolute ? title : `${title} | ${SITE_NAME[locale]}`;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: alt,
    openGraph: {
      type: "website",
      siteName: SITE_NAME[locale],
      title: fullTitle,
      description,
      url: alt.canonical,
      locale: OG_LOCALE[locale],
      alternateLocale: LOCALES.filter(l => l !== locale).map(l => OG_LOCALE[l]),
    },
    twitter: { card: "summary", title: fullTitle, description },
  };
}

export const ORG = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#org`,
  name: "SANDA",
  url: "https://sanda-kr.github.io/homepage/",
};

export function breadcrumb(locale: Locale, items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, item: absoluteUrl(localePath(locale, item.path)) })),
  };
}

export function faqPage(qa: { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: qa.map(x => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
  };
}
