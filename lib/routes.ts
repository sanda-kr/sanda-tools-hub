import { TOOLS } from "./tools.ts";
import { GUIDES } from "./alternatives.ts";
import { LOCALES, localePath, type Locale } from "./site.ts";

/** Every logical (locale-free) page path on the site. */
export function logicalPaths(): string[] {
  return ["/", "/apps/", ...TOOLS.map(t => `/tools/${t.slug}/`), ...GUIDES.map(g => `/alternatives/${g.slug}/`)];
}

export function allRoutes(): { locale: Locale; path: string; route: string }[] {
  return logicalPaths().flatMap(path => LOCALES.map(locale => ({ locale, path, route: localePath(locale, path) })));
}
