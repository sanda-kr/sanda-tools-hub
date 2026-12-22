"use client";
import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { BEVERAGES, PROTOCOLS, currentPhase, dailyWaterGoal, fastProgress, fastingWindow, hydrationSummary, type Activity, type Beverage, type DrinkEntry, type PhaseKey, type Protocol } from "@/lib/calc/fasting";
import { fmtDateTime, fmtNum, toLocalInput } from "@/lib/format";
import type { Locale } from "@/lib/site";
import { Field, Note, Segmented, Stat, num } from "@/components/form";

const S = {
  en: {
    protocol: "Protocol", lastMeal: "Last meal finished", ends: "Fast ends", eatUntil: "Eating window closes", progress: "Progress now",
    phases: "Fasting phases", drinks: "Drink log", drink: "Drink", ml: "Amount (ml)", add: "Add", raw: "Total drunk", eff: "Effective water",
    kept: "Fast kept", broken: "Breaks the fast", weight: "Body weight (kg)", activity: "Activity", goal: "Daily water goal", ofGoal: "of goal",
    low: "Low", moderate: "Moderate", high: "High", remove: "Remove", empty: "No drinks added yet.", elapsed: "h elapsed", hoursFast: "h fast",
    factorNote: "Hydration factors are approximate, commonly used values for comparison.",
  },
  ko: {
    protocol: "단식 방식", lastMeal: "마지막 식사 종료", ends: "단식 종료", eatUntil: "식사 가능 시간 종료", progress: "현재 진행률",
    phases: "단식 단계", drinks: "음료 기록", drink: "음료", ml: "양(ml)", add: "추가", raw: "마신 양", eff: "실제 수분량",
    kept: "단식 유지", broken: "단식 해제", weight: "체중(kg)", activity: "활동량", goal: "하루 수분 목표", ofGoal: "달성",
    low: "적음", moderate: "보통", high: "많음", remove: "삭제", empty: "아직 추가한 음료가 없어요.", elapsed: "시간 경과", hoursFast: "시간 단식",
    factorNote: "수분 환산 계수는 비교를 위해 흔히 쓰는 근삿값이에요.",
  },
  ja: {
    protocol: "断食方式", lastMeal: "最後の食事の終了", ends: "断食終了", eatUntil: "食事可能時間の終了", progress: "現在の進捗",
    phases: "断食の段階", drinks: "飲み物の記録", drink: "飲み物", ml: "量(ml)", add: "追加", raw: "飲んだ量", eff: "実質水分量",
    kept: "断食継続", broken: "断食終了", weight: "体重(kg)", activity: "活動量", goal: "1日の水分目標", ofGoal: "達成",
    low: "少ない", moderate: "普通", high: "多い", remove: "削除", empty: "まだ飲み物がありません。", elapsed: "時間経過", hoursFast: "時間断食",
    factorNote: "水分換算係数は比較のための一般的な概算値です。",
  },
};

const PHASE_LABEL: Record<Locale, Record<PhaseKey, string>> = {
  en: { digest: "Digesting", stable: "Blood sugar settles", switch: "Switching to fat burning", ketosis: "Ketosis begins", deep: "Deeper ketosis" },
  ko: { digest: "소화 중", stable: "혈당 안정", switch: "지방 연소 전환", ketosis: "케토시스 진입", deep: "깊은 케토시스" },
  ja: { digest: "消化中", stable: "血糖が安定", switch: "脂肪燃焼へ切り替え", ketosis: "ケトーシス開始", deep: "深いケトーシス" },
};

const DRINK_LABEL: Record<Locale, Record<Beverage, string>> = {
  en: { water: "Water", sparkling: "Sparkling water", electrolyte: "Electrolyte water", herbal_tea: "Herbal tea", green_tea: "Green tea", black_coffee: "Black coffee", milk: "Milk", juice: "Juice", soda: "Sugary soda" },
  ko: { water: "물", sparkling: "탄산수", electrolyte: "전해질 음료(무가당)", herbal_tea: "허브차", green_tea: "녹차", black_coffee: "블랙커피", milk: "우유", juice: "주스", soda: "탄산음료(가당)" },
  ja: { water: "水", sparkling: "炭酸水", electrolyte: "電解質水(無糖)", herbal_tea: "ハーブティー", green_tea: "緑茶", black_coffee: "ブラックコーヒー", milk: "牛乳", juice: "ジュース", soda: "炭酸飲料(加糖)" },
};

export default function Fasting({ locale }: { locale: Locale }) {
  const s = S[locale];
  const [protocol, setProtocol] = useState<Protocol>("16:8");
  const [meal, setMeal] = useState("");
  const [now, setNow] = useState<Date | null>(null);
  const [drinks, setDrinks] = useState<DrinkEntry[]>([{ beverage: "water", ml: 500 }, { beverage: "black_coffee", ml: 250 }]);
  const [bev, setBev] = useState<Beverage>("water");
  const [ml, setMl] = useState("300");
  const [weight, setWeight] = useState("65");
  const [activity, setActivity] = useState<Activity>("moderate");

  useEffect(() => {
    const d = new Date();
    d.setHours(d.getHours() - 3, 0, 0, 0);
    setMeal(toLocalInput(d));
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(id);
  }, []);

  const mealDate = meal ? new Date(meal) : null;
  const win = mealDate && !Number.isNaN(mealDate.getTime()) ? fastingWindow(mealDate, protocol) : null;
  const progress = win && now ? fastProgress(win, now) : 0;
  const elapsed = win && now ? Math.max(0, (now.getTime() - win.start.getTime()) / 3_600_000) : 0;
  const hyd = hydrationSummary(drinks);
  const goal = dailyWaterGoal(num(weight), activity);

  return (
    <>
      <section className="panel" aria-label={s.protocol}>
        <div className="fields">
          <Segmented label={s.protocol} value={protocol} onChange={setProtocol}
            options={(Object.keys(PROTOCOLS) as Protocol[]).map(p => ({ value: p, label: p === "omad" ? "OMAD" : p }))} />
          <Field label={s.lastMeal}>
            <input className="input" type="datetime-local" value={meal} onChange={e => setMeal(e.target.value)} />
          </Field>
        </div>
        {win ? (
          <div className="result" aria-live="polite">
            <span className="result-label">{s.ends} · {win.fastHours}{s.hoursFast}</span>
            <p className="result-big">{fmtDateTime(locale, win.end)}</p>
            <div className="stats">
              <Stat label={s.eatUntil} value={fmtDateTime(locale, win.eatingEnd)} />
              <Stat label={s.progress} value={`${Math.round(progress * 100)}% · ${fmtNum(locale, elapsed, 1)}${s.elapsed}`} />
            </div>
            <div className="bar" style={{ marginTop: 14 }} role="progressbar" aria-valuenow={Math.round(progress * 100)} aria-valuemin={0} aria-valuemax={100}>
              <span style={{ width: `${progress * 100}%` }} />
            </div>
            <p style={{ marginTop: 10, fontWeight: 650 }}>{PHASE_LABEL[locale][currentPhase(elapsed)]}</p>
            <h3 className="panel-title" style={{ marginTop: 18, marginBottom: 0 }}>{s.phases}</h3>
            <ul className="timeline">
              {win.milestones.map(m => (
                <li key={m.key}><b>+{Math.round((m.at.getTime() - win.start.getTime()) / 3_600_000)}h</b><span>{PHASE_LABEL[locale][m.key]} · {fmtDateTime(locale, m.at)}</span></li>
              ))}
            </ul>
          </div>
        ) : null}
      </section>

      <section className="panel" aria-label={s.drinks}>
        <h2 className="panel-title">{s.drinks}</h2>
        <div className="row">
          <select className="select" aria-label={s.drink} value={bev} onChange={e => setBev(e.target.value as Beverage)}>
            {(Object.keys(BEVERAGES) as Beverage[]).map(b => (
              <option key={b} value={b}>{DRINK_LABEL[locale][b]} · {Math.round(BEVERAGES[b].factor * 100)}%</option>
            ))}
          </select>
          <input className="input" type="number" inputMode="numeric" min={0} step={50} aria-label={s.ml} value={ml} onChange={e => setMl(e.target.value)} style={{ maxWidth: 140 }} />
          <button type="button" className="btn" onClick={() => { const v = num(ml); if (v > 0) setDrinks([...drinks, { beverage: bev, ml: v }]); }}>
            <Plus size={17} aria-hidden="true" />{s.add}
          </button>
        </div>
        <ul className="timeline">
          {drinks.length === 0 ? <li><span /><span>{s.empty}</span></li> : drinks.map((d, i) => (
            <li key={i} style={{ alignItems: "center" }}>
              <b>{d.ml} ml</b>
              <span className="row" style={{ justifyContent: "space-between" }}>
                <span>
                  {DRINK_LABEL[locale][d.beverage]} → {Math.round(d.ml * BEVERAGES[d.beverage].factor)} ml{" "}
                  <span className={`pill ${BEVERAGES[d.beverage].breaksFast ? "pill-bad" : "pill-ok"}`}>{BEVERAGES[d.beverage].breaksFast ? s.broken : s.kept}</span>
                </span>
                <button type="button" className="icon-btn" aria-label={s.remove} onClick={() => setDrinks(drinks.filter((_, j) => j !== i))}><Trash2 size={16} /></button>
              </span>
            </li>
          ))}
        </ul>
        <div className="fields" style={{ marginTop: 16 }}>
          <Field label={s.weight}><input className="input" type="number" inputMode="decimal" min={20} max={250} value={weight} onChange={e => setWeight(e.target.value)} /></Field>
          <Segmented label={s.activity} value={activity} onChange={setActivity}
            options={[{ value: "low", label: s.low }, { value: "moderate", label: s.moderate }, { value: "high", label: s.high }]} />
        </div>
        <div className="result" aria-live="polite">
          <div className="stats" style={{ marginTop: 0 }}>
            <Stat label={s.raw} value={`${fmtNum(locale, hyd.rawMl)} ml`} />
            <Stat label={s.eff} value={`${fmtNum(locale, hyd.effectiveMl)} ml`} />
            <Stat label={s.goal} value={goal ? `${fmtNum(locale, goal)} ml · ${Math.round((hyd.effectiveMl / goal) * 100)}% ${s.ofGoal}` : "—"} />
          </div>
          <p style={{ marginTop: 12 }}>
            <span className={`pill ${hyd.breaksFast ? "pill-bad" : "pill-ok"}`}>{hyd.breaksFast ? `${s.broken}: ${hyd.breakers.map(b => DRINK_LABEL[locale][b]).join(", ")}` : s.kept}</span>
          </p>
        </div>
        <Note>{s.factorNote}</Note>
      </section>
    </>
  );
}
