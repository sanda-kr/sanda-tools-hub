"use client";
import { useState } from "react";
import { KR_FLOOR_NOISE, SOUNDS, loudnessRatio, noiseDose, riskLevel, safeExposureHours, type Risk } from "@/lib/calc/decibel";
import { fmtNum } from "@/lib/format";
import type { Locale } from "@/lib/site";
import { Field, Note, Stat } from "@/components/form";

const S = {
  en: { level: "Sound level", hours: "Exposure (hours per day)", limit: "Safe daily limit", dose: "Daily noise dose", vs: "vs. normal conversation (60 dB)", louder: "× as loud", quieter: "× as quiet",
    noLimit: "No limit", table: "Everyday sounds", min: "min", h: "h", source: "Limits follow the NIOSH recommended exposure limit (85 dBA over 8 h, 3 dB exchange rate). Levels are typical values, not measurements.",
    risk: { quiet: "Quiet", moderate: "Moderate", loud: "Loud: limit time", danger: "Dangerous: protect your hearing" },
    sounds: { breathing: "Breathing", whisper: "Whisper", library: "Quiet library", fridge: "Refrigerator hum", conversation: "Normal conversation", vacuum: "Vacuum cleaner", traffic: "Heavy traffic", motorcycle: "Motorcycle", headphonesMax: "Headphones at max", concert: "Rock concert", siren: "Siren up close" } },
  ko: { level: "소음 레벨", hours: "하루 노출 시간(시간)", limit: "하루 안전 한도", dose: "하루 소음 노출량", vs: "일상 대화(60dB) 대비", louder: "배 크게 느껴짐", quieter: "배 작게 느껴짐",
    noLimit: "제한 없음", table: "생활 소음 비교", min: "분", h: "시간", source: "한도는 NIOSH 권고 노출 기준(8시간 85dBA, 3dB 교환율)을 따라요. 레벨은 측정값이 아닌 일반적인 수치예요.",
    risk: { quiet: "조용함", moderate: "보통", loud: "시끄러움: 노출 시간 제한", danger: "위험: 청력 보호 필요" },
    sounds: { breathing: "숨소리", whisper: "속삭임", library: "조용한 도서관", fridge: "냉장고 소리", conversation: "일상 대화", vacuum: "진공청소기", traffic: "혼잡한 도로", motorcycle: "오토바이", headphonesMax: "이어폰 최대 볼륨", concert: "록 콘서트", siren: "가까운 사이렌" } },
  ja: { level: "音のレベル", hours: "1日の暴露時間(時間)", limit: "1日の安全上限", dose: "1日の騒音暴露量", vs: "普通の会話(60dB)と比べて", louder: "倍うるさく感じる", quieter: "倍静かに感じる",
    noLimit: "制限なし", table: "生活音の比較", min: "分", h: "時間", source: "上限はNIOSHの推奨暴露基準(8時間85dBA、3dB交換率)に基づきます。レベルは測定値ではなく一般的な値です。",
    risk: { quiet: "静か", moderate: "普通", loud: "うるさい：時間を制限", danger: "危険：聴力の保護が必要" },
    sounds: { breathing: "呼吸音", whisper: "ささやき声", library: "静かな図書館", fridge: "冷蔵庫の音", conversation: "普通の会話", vacuum: "掃除機", traffic: "交通量の多い道路", motorcycle: "バイク", headphonesMax: "イヤホン最大音量", concert: "ロックコンサート", siren: "近くのサイレン" } },
};

const TONE: Record<Risk, string> = { quiet: "pill-ok", moderate: "pill-ok", loud: "pill-warn", danger: "pill-bad" };

export default function Decibel({ locale }: { locale: Locale }) {
  const s = S[locale];
  const [db, setDb] = useState(85);
  const [hours, setHours] = useState("2");
  const limit = safeExposureHours(db);
  const h = Math.max(0, Number(hours) || 0);
  const ratio = loudnessRatio(db, 60);
  const fmtLimit = (x: number) => (!isFinite(x) ? s.noLimit : x >= 1 ? `${fmtNum(locale, x, 1)} ${s.h}` : `${fmtNum(locale, x * 60, x * 60 < 1 ? 1 : 0)} ${s.min}`);
  const risk = riskLevel(db);

  return (
    <>
      <section className="panel">
        <div className="fields">
          <Field label={`${s.level}: ${db} dB`}><input type="range" min={10} max={130} value={db} onChange={e => setDb(Number(e.target.value))} /></Field>
          <Field label={s.hours}><input className="input" type="number" inputMode="decimal" min={0} max={24} step={0.5} value={hours} onChange={e => setHours(e.target.value)} /></Field>
        </div>
        <div className="result" aria-live="polite">
          <span className={`pill ${TONE[risk]}`}>{s.risk[risk]}</span>
          <p className="result-big" style={{ marginTop: 10 }}>{db} dB</p>
          <div className="stats">
            <Stat label={s.limit} value={fmtLimit(limit)} />
            <Stat label={s.dose} value={isFinite(limit) ? `${fmtNum(locale, noiseDose(db, h), 1)}%` : "0%"} />
            <Stat label={s.vs} value={ratio >= 1 ? `${fmtNum(locale, ratio, 1)}${s.louder}` : `${fmtNum(locale, 1 / ratio, 1)}${s.quieter}`} />
          </div>
        </div>
      </section>
      <section className="panel" aria-label={s.table}>
        <h2 className="panel-title">{s.table}</h2>
        <div className="table-wrap">
          <table>
            <thead><tr><th scope="col">{s.table}</th><th scope="col" className="num">dB</th><th scope="col" className="num">{s.limit}</th></tr></thead>
            <tbody>
              {SOUNDS.map(x => (
                <tr key={x.id} style={x.db === db ? { background: "var(--indigo-soft)" } : undefined}>
                  <td><button type="button" onClick={() => setDb(x.db)} style={{ border: 0, background: "none", padding: 0, color: "var(--indigo)", cursor: "pointer", textAlign: "left", fontWeight: 600 }}>{s.sounds[x.id as keyof typeof s.sounds]}</button></td>
                  <td className="num">{x.db}</td>
                  <td className="num">{fmtLimit(safeExposureHours(x.db))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {locale === "ko" ? (
          <Note>
            공동주택 층간소음 기준(직접충격 소음, 2023년 1월 강화): 1분 등가소음도 주간 {KR_FLOOR_NOISE.dayLeq}dB · 야간 {KR_FLOOR_NOISE.nightLeq}dB, 최고소음도 주간 {KR_FLOOR_NOISE.dayMax}dB · 야간 {KR_FLOOR_NOISE.nightMax}dB. 분쟁 시에는 공인 측정을 받으세요.
          </Note>
        ) : null}
        <Note>{s.source}</Note>
      </section>
    </>
  );
}
