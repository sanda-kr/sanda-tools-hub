import Link from "next/link";
import { LOCALES, HOMEPAGE_URL, localePath, type Locale } from "@/lib/site";
import { UI, LANG_LABEL, LANG_SHORT } from "@/lib/ui";
import { withBase } from "@/lib/format";

/** Page chrome. `path` is the logical path without locale prefix, used by the language switcher. */
export function Shell({ locale, path, children, prefetch }: { locale: Locale; path: string; children: React.ReactNode; prefetch?: boolean }) {
  const homepage = locale === "ko" ? `${HOMEPAGE_URL}/` : `${HOMEPAGE_URL}/en/apps/`;
  return (
    <>
      <a className="skip" href="#main">{UI.skip[locale]}</a>
      <header className="site-header">
        <div className="wrap">
          <Link prefetch={prefetch} className="brand" href={localePath(locale, "/")}>
            <span className="brand-mark" aria-hidden="true">S</span>
            {UI.brand[locale]}
          </Link>
          <nav className="nav" aria-label={UI.brand[locale]}>
            <Link prefetch={prefetch} href={localePath(locale, "/") + "#tools"}>{UI.navTools[locale]}</Link>
            <Link prefetch={prefetch} href={localePath(locale, "/") + "#guides"}>{UI.navGuides[locale]}</Link>
            <Link prefetch={prefetch} href={localePath(locale, "/apps/")}>{UI.navApps[locale]}</Link>
          </nav>
          <div className="lang" role="group" aria-label={UI.language[locale]}>
            {LOCALES.map(l => (
              <Link prefetch={prefetch} key={l} href={localePath(l, path)} hrefLang={l} lang={l} aria-current={l === locale ? "true" : undefined} title={LANG_LABEL[l]}>
                {LANG_SHORT[l]}
              </Link>
            ))}
          </div>
        </div>
      </header>
      <main id="main">{children}</main>
      <footer className="site-footer">
        <div className="wrap">
          <p>{UI.footerAbout[locale]}</p>
          <nav aria-label="Footer">
            <Link prefetch={prefetch} href={localePath(locale, "/")}>{UI.home[locale]}</Link>
            <Link prefetch={prefetch} href={localePath(locale, "/apps/")}>{UI.appsHeading[locale]}</Link>
            <a href={homepage}>{UI.footerCompany[locale]}</a>
            <a href={withBase("/llms.txt")}>llms.txt</a>
          </nav>
          <p>© {new Date().getFullYear()} SANDA</p>
        </div>
      </footer>
    </>
  );
}
