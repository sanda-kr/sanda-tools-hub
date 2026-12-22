import type { Metadata, Viewport } from "next";
import { HTML_LANG, SITE_URL, type Locale } from "@/lib/site";
import "@/app/globals.css";

export const rootMetadata: Metadata = {
  metadataBase: new URL(SITE_URL + "/"),
  applicationName: "SANDA Tools",
  formatDetection: { telephone: false, email: false, address: false },
  robots: { index: true, follow: true },
};

export const rootViewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#ffffff" };

export function RootHtml({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html lang={HTML_LANG[locale]}>
      <body>{children}</body>
    </html>
  );
}
