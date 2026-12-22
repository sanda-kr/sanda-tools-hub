import type { Locale } from "@/lib/site";
export function Sources({ locale, sources }: { locale: Locale; sources?: Record<string, string> }) {
  if (!sources) return null;
  return (
    <div className="sources">
      <h3>{{ en: "Sources", ko: "참고 자료", ja: "参考資料" }[locale]}</h3>
      <ul>
        {Object.entries(sources).map(([name, url]) => (
          <li key={url}>
            <a href={url}>{name}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}
