import type { Metadata } from "next";
import Link from "next/link";
import { LOCALES, localePath } from "@/lib/site";
import { UI, LANG_LABEL } from "@/lib/ui";
import "./globals.css";

export const metadata: Metadata = { title: "404 · SANDA Tools", robots: { index: false } };

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body>
        <main id="main" className="wrap" style={{ padding: "96px 20px" }}>
          <p className="kicker">404</p>
          <h1 style={{ fontSize: 36, marginTop: 12 }}>{UI.notFound.en}</h1>
          <p style={{ marginTop: 8, color: "var(--muted)" }}>{UI.notFound.ko} · {UI.notFound.ja}</p>
          <div className="row" style={{ marginTop: 28 }}>
            {LOCALES.map(l => <Link key={l} className="btn btn-ghost" href={localePath(l, "/")} lang={l}>{LANG_LABEL[l]}</Link>)}
          </div>
        </main>
      </body>
    </html>
  );
}
