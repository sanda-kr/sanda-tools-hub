"use client";
import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { buildChecklist, itemCount, type Activity, type Climate, type PackingGroup } from "@/lib/calc/packing";
import type { Locale } from "@/lib/site";
import { Field, Segmented, num } from "@/components/form";

const S = {
  en: { days: "Trip length (days)", climate: "Climate", activities: "Activities", laundry: "Laundry available", yes: "Yes", no: "No", packed: "packed", copy: "Copy list", copied: "Copied",
    climates: { hot: "Hot", mild: "Mild", cold: "Cold", rainy: "Rainy" }, acts: { business: "Business", beach: "Beach", hiking: "Hiking", city: "City", kids: "With kids" },
    groups: { documents: "Documents & money", clothes: "Clothes", toiletries: "Toiletries", tech: "Tech", health: "Health", extras: "Extras" } },
  ko: { days: "여행 일수", climate: "날씨", activities: "활동", laundry: "세탁 가능", yes: "예", no: "아니요", packed: "챙김", copy: "목록 복사", copied: "복사됨",
    climates: { hot: "더움", mild: "선선함", cold: "추움", rainy: "비" }, acts: { business: "출장", beach: "바다", hiking: "등산", city: "도시 여행", kids: "아이 동반" },
    groups: { documents: "서류·결제", clothes: "옷", toiletries: "세면도구", tech: "전자기기", health: "건강", extras: "기타" } },
  ja: { days: "旅行日数", climate: "気候", activities: "アクティビティ", laundry: "洗濯できる", yes: "はい", no: "いいえ", packed: "準備済み", copy: "リストをコピー", copied: "コピーしました",
    climates: { hot: "暑い", mild: "穏やか", cold: "寒い", rainy: "雨" }, acts: { business: "出張", beach: "海", hiking: "登山", city: "街歩き", kids: "子連れ" },
    groups: { documents: "書類・お金", clothes: "衣類", toiletries: "洗面用具", tech: "電子機器", health: "健康", extras: "その他" } },
};

export default function Packing({ locale }: { locale: Locale }) {
  const s = S[locale];
  const [days, setDays] = useState("5");
  const [climate, setClimate] = useState<Climate>("mild");
  const [acts, setActs] = useState<Activity[]>(["city"]);
  const [laundry, setLaundry] = useState<"yes" | "no">("no");
  const [done, setDone] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState(false);

  const groups: PackingGroup[] = buildChecklist({ days: num(days) || 1, climate, activities: acts, laundry: laundry === "yes" });
  const total = itemCount(groups);
  const packed = groups.flatMap(g => g.items).filter(i => done[i.id]).length;

  async function copy() {
    const text = groups.map(g => `## ${s.groups[g.id]}\n` + g.items.map(i => `- [${done[i.id] ? "x" : " "}] ${i.label[locale]}${i.qty > 1 ? ` × ${i.qty}` : ""}`).join("\n")).join("\n\n");
    try { await navigator.clipboard.writeText(text); setCopied(true); window.setTimeout(() => setCopied(false), 1800); } catch { /* clipboard unavailable */ }
  }

  return (
    <>
      <section className="panel">
        <div className="fields">
          <Field label={s.days}><input className="input" type="number" inputMode="numeric" min={1} max={60} value={days} onChange={e => setDays(e.target.value)} /></Field>
          <Segmented label={s.laundry} value={laundry} onChange={setLaundry} options={[{ value: "no", label: s.no }, { value: "yes", label: s.yes }]} />
        </div>
        <div style={{ marginTop: 16 }}>
          <Segmented label={s.climate} value={climate} onChange={setClimate} options={(Object.keys(s.climates) as Climate[]).map(c => ({ value: c, label: s.climates[c] }))} />
        </div>
        <div className="field" style={{ marginTop: 16 }}>
          <span className="field-label">{s.activities}</span>
          <div className="seg">
            {(Object.keys(s.acts) as Activity[]).map(a => (
              <button key={a} type="button" aria-pressed={acts.includes(a)} onClick={() => setActs(acts.includes(a) ? acts.filter(x => x !== a) : [...acts, a])}>{s.acts[a]}</button>
            ))}
          </div>
        </div>
      </section>
      <section className="panel" aria-live="polite">
        <div className="row" style={{ justifyContent: "space-between" }}>
          <div>
            <span className="result-label">{packed} / {total} {s.packed}</span>
            <div className="bar" style={{ width: 200, marginTop: 6 }}><span style={{ width: `${total ? (packed / total) * 100 : 0}%` }} /></div>
          </div>
          <button type="button" className="btn btn-ghost btn-sm" onClick={copy}>
            {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}{copied ? s.copied : s.copy}
          </button>
        </div>
        <div className="grid" style={{ marginTop: 16, gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 260px), 1fr))" }}>
          {groups.map(g => (
            <div key={g.id}>
              <h3 className="panel-title" style={{ marginBottom: 6 }}>{s.groups[g.id]}</h3>
              <ul className="check-list">
                {g.items.map(i => (
                  <li key={i.id}>
                    <label>
                      <input type="checkbox" checked={!!done[i.id]} onChange={e => setDone({ ...done, [i.id]: e.target.checked })} />
                      <span className={done[i.id] ? "done" : undefined}>{i.label[locale]}</span>
                      {i.qty > 1 ? <span className="qty">× {i.qty}</span> : null}
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
