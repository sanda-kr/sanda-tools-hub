/** Shared constants and URL helpers. Relative `.ts` imports keep these files runnable by plain Node. */
export const LOCALES = ["en", "ko", "ja"] as const;
export type Locale = (typeof LOCALES)[number];
export type L = Record<Locale, string>;

/** Canonical production origin of this site (GitHub Pages project site). */
export const SITE_URL = "https://sanda-kr.github.io/sanda-tools-hub";
/** The SANDA corporate website, which hosts the official app pages. */
export const HOMEPAGE_URL = "https://sanda-kr.github.io/homepage";
export const SITE_NAME: L = { en: "SANDA Free Tools", ko: "SANDA 무료 도구", ja: "SANDA 無料ツール" };

export const HTML_LANG: Record<Locale, string> = { en: "en", ko: "ko", ja: "ja" };
export const OG_LOCALE: Record<Locale, string> = { en: "en_US", ko: "ko_KR", ja: "ja_JP" };

/** Site-relative path for a locale, e.g. localePath("ko", "/tools/x/") -> "/ko/tools/x/". */
export function localePath(locale: Locale, path = "/"): string {
  const clean = "/" + path.replace(/^\/+/, "");
  return locale === "en" ? clean : `/${locale}${clean === "/" ? "/" : clean}`;
}

export function absoluteUrl(path: string): string {
  return SITE_URL + "/" + path.replace(/^\/+/, "");
}

/** hreflang alternates for one logical path (path without a locale prefix). */
export function alternates(locale: Locale, path: string) {
  return {
    canonical: absoluteUrl(localePath(locale, path)),
    languages: {
      en: absoluteUrl(localePath("en", path)),
      ko: absoluteUrl(localePath("ko", path)),
      ja: absoluteUrl(localePath("ja", path)),
      "x-default": absoluteUrl(localePath("en", path)),
    },
  };
}

/** Official SANDA app page on the corporate website for a locale. */
export function appPageUrl(locale: Locale, slug: string): string {
  const prefix = locale === "ko" ? "" : `${locale}/`;
  return `${HOMEPAGE_URL}/${prefix}apps/${slug}/`;
}
