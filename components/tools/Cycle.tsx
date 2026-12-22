"use client";
import { useEffect, useState } from "react";
import { nextStart, predictCycles } from "@/lib/calc/cycle";
import { addDays, daysBetween, todayLocal } from "@/lib/calc/dates";
import { fmtDate } from "@/lib/format";
import type { Locale } from "@/lib/site";
import { Field, Note, num } from "@/components/form";

const S = {
  en: { last: "First day of last period", cycle: "Cycle length (days)", period: "Period length (days)", next: "Next period (estimated)", inDays: "in {n} days", today: "today",
    start: "Period", fertile: "Fertile window", ovulation: "Ovulation (est.)", invalid: "Cycle length must be 21–45 days and period length 1–10 days.", local: "Calculated on this device. Nothing is uploaded or saved." },
  ko: { last: "마지막 생리 시작일", cycle: "주기 길이(일)", period: "생리 기간(일)", next: "다음 생리 예정일(추정)", inDays: "{n}일 후", today: "오늘",
    start: "생리 예정", fertile: "가임기", ovulation: "배란일(추정)", invalid: "주기는 21~45일, 생리 기간은 1~10일로 입력하세요.", local: "이 기기에서만 계산해요. 업로드·저장하지 않아요." },
  ja: { last: "最後の生理の初日", cycle: "周期(日)", period: "生理の日数", next: "次の生理予定日(推定)", inDays: "{n}日後", today: "今日",
    start: "生理予定", fertile: "妊娠しやすい時期", ovulation: "排卵日(推定)", invalid: "周期は21〜45日、生理の日数は1〜10日で入力してください。", local: "この端末内で計算します。アップロード・保存はしません。" },
};

export default function Cycle({ locale }: { locale: Locale }) {
  const s = S[locale];
  const [last, setLast] = useState("");
  const [today, setToday] = useState("");
  const [cycle, setCycle] = useState("28");
  const [period, setPeriod] = useState("5");
  useEffect(() => { const t = todayLocal(); setToday(t); setLast(addDays(t, -10)); }, []);

  const list = last ? predictCycles(last, num(cycle), num(period), 6) : [];
  const next = last && today && list.length ? nextStart(last, num(cycle), today) : null;
  const until = next && today ? daysBetween(today, next) : null;

  return (
    <section className="panel">
      <div className="fields">
        <Field label={s.last}><input className="input" type="date" value={last} onChange={e => setLast(e.target.value)} /></Field>
        <Field label={s.cycle}><input className="input" type="number" inputMode="numeric" min={21} max={45} value={cycle} onChange={e => setCycle(e.target.value)} /></Field>
        <Field label={s.period}><input className="input" type="number" inputMode="numeric" min={1} max={10} value={period} onChange={e => setPeriod(e.target.value)} /></Field>
      </div>
      <div className="result" aria-live="polite">
        {list.length && next ? (
          <>
            <span className="result-label">{s.next}</span>
            <p className="result-big">{fmtDate(locale, next)}</p>
            <p style={{ marginTop: 6, color: "var(--muted)" }}>{until === 0 ? s.today : s.inDays.replace("{n}", String(until))}</p>
            <div className="table-wrap" style={{ marginTop: 16, background: "#fff" }}>
              <table>
                <thead><tr><th scope="col">{s.start}</th><th scope="col">{s.fertile}</th><th scope="col">{s.ovulation}</th></tr></thead>
                <tbody>
                  {list.map(c => (
                    <tr key={c.start}>
                      <td>{fmtDate(locale, c.start, false)} – {fmtDate(locale, c.periodEnd, false)}</td>
                      <td>{fmtDate(locale, c.fertileStart, false)} – {fmtDate(locale, c.fertileEnd, false)}</td>
                      <td>{fmtDate(locale, c.ovulation, false)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ) : <p>{s.invalid}</p>}
      </div>
      <Note>{s.local}</Note>
    </section>
  );
}
