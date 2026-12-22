"use client";
import { useState } from "react";
import { bedTimes, wakeTimes } from "@/lib/calc/sleep";
import { fmtTime } from "@/lib/format";
import type { Locale } from "@/lib/site";
import { Field, Segmented, num } from "@/components/form";

const S = {
  en: { mode: "I know my", wake: "Wake-up time", bed: "Bedtime", time: "Time", latency: "Minutes to fall asleep", goBed: "Go to bed at", wakeUp: "Wake up at", cycles: "cycles", hours: "h sleep", best: "Recommended" },
  ko: { mode: "기준", wake: "기상 시각", bed: "취침 시각", time: "시각", latency: "잠드는 데 걸리는 시간(분)", goBed: "이 시각에 잠자리에 드세요", wakeUp: "이 시각에 일어나세요", cycles: "주기", hours: "시간 수면", best: "추천" },
  ja: { mode: "基準", wake: "起床時刻", bed: "就寝時刻", time: "時刻", latency: "寝付くまでの時間(分)", goBed: "この時刻に布団へ", wakeUp: "この時刻に起床", cycles: "周期", hours: "時間睡眠", best: "おすすめ" },
};

export default function Sleep({ locale }: { locale: Locale }) {
  const s = S[locale];
  const [mode, setMode] = useState<"wake" | "bed">("wake");
  const [time, setTime] = useState("07:00");
  const [latency, setLatency] = useState("15");
  const lat = Math.min(90, Math.max(0, num(latency) || 0));
  const options = mode === "wake" ? bedTimes(time, lat) : wakeTimes(time, lat);

  return (
    <section className="panel">
      <div className="fields">
        <Segmented label={s.mode} value={mode} onChange={setMode} options={[{ value: "wake", label: s.wake }, { value: "bed", label: s.bed }]} />
        <Field label={mode === "wake" ? s.wake : s.bed}><input className="input" type="time" value={time} onChange={e => setTime(e.target.value)} /></Field>
        <Field label={s.latency}><input className="input" type="number" inputMode="numeric" min={0} max={90} value={latency} onChange={e => setLatency(e.target.value)} /></Field>
      </div>
      <div className="result" aria-live="polite">
        <span className="result-label">{mode === "wake" ? s.goBed : s.wakeUp}</span>
        <div className="stats">
          {options.map(o => (
            <div className="stat" key={o.cycles} style={o.cycles === 5 || o.cycles === 6 ? { borderColor: "var(--indigo)" } : undefined}>
              <span className="result-label">{o.cycles} {s.cycles} · {o.sleepMinutes / 60}{s.hours}</span>
              <b style={{ fontSize: 24 }}>{fmtTime(locale, o.time)}</b>
              {o.cycles === 5 || o.cycles === 6 ? <span className="pill pill-ok" style={{ marginTop: 6 }}>{s.best}</span> : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
