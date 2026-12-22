"use client";
import { useEffect, useState } from "react";
import { refillPlan } from "@/lib/calc/refill";
import { todayLocal } from "@/lib/calc/dates";
import { fmtDate, fmtNum } from "@/lib/format";
import type { Locale } from "@/lib/site";
import { Field, Note, Stat, num } from "@/components/form";

const S = {
  en: {
    stock: "Units on hand", perDay: "Doses per day", perDose: "Units per dose", buffer: "Refill margin (days)", today: "Today",
    refillBy: "Reorder by", runOut: "Runs out on", lastDay: "Last full day", days: "Days covered", daily: "Daily use", left: "Left over",
    ok: "Plenty of time", soon: "Reorder this week", now: "Reorder now", invalid: "Enter positive numbers to calculate.",
    note: "Today's doses are counted as not yet taken.", unitDays: "days",
  },
  ko: {
    stock: "남은 수량(정·캡슐·ml)", perDay: "하루 복용 횟수", perDose: "1회 복용량", buffer: "리필 여유(일)", today: "오늘",
    refillBy: "리필 권장일", runOut: "소진일", lastDay: "온전히 복용 가능한 마지막 날", days: "남은 일수", daily: "하루 사용량", left: "남는 양",
    ok: "여유 있어요", soon: "이번 주에 리필하세요", now: "지금 리필하세요", invalid: "0보다 큰 숫자를 입력하세요.",
    note: "오늘 복용분은 아직 먹지 않은 것으로 계산해요.", unitDays: "일",
  },
  ja: {
    stock: "手持ち数(錠・カプセル・ml)", perDay: "1日の服用回数", perDose: "1回量", buffer: "補充の余裕(日)", today: "今日",
    refillBy: "補充推奨日", runOut: "なくなる日", lastDay: "全量を服用できる最後の日", days: "残り日数", daily: "1日の使用量", left: "余り",
    ok: "余裕があります", soon: "今週中に補充", now: "今すぐ補充", invalid: "0より大きい数を入力してください。",
    note: "今日の分はまだ服用していないものとして計算します。", unitDays: "日",
  },
};

export default function Refill({ locale }: { locale: Locale }) {
  const s = S[locale];
  const [stock, setStock] = useState("60");
  const [perDay, setPerDay] = useState("2");
  const [perDose, setPerDose] = useState("1");
  const [buffer, setBuffer] = useState("7");
  const [today, setToday] = useState("");
  useEffect(() => setToday(todayLocal()), []);

  const plan = today ? refillPlan({ stock: num(stock), dosesPerDay: num(perDay), unitsPerDose: num(perDose), bufferDays: num(buffer), today }) : null;
  const tone = plan?.status === "now" ? "pill-bad" : plan?.status === "soon" ? "pill-warn" : "pill-ok";

  return (
    <section className="panel">
      <div className="fields">
        <Field label={s.stock}><input className="input" type="number" inputMode="decimal" min={0} value={stock} onChange={e => setStock(e.target.value)} /></Field>
        <Field label={s.perDay}><input className="input" type="number" inputMode="numeric" min={1} max={12} value={perDay} onChange={e => setPerDay(e.target.value)} /></Field>
        <Field label={s.perDose}><input className="input" type="number" inputMode="decimal" min={0.25} step={0.25} value={perDose} onChange={e => setPerDose(e.target.value)} /></Field>
        <Field label={s.buffer}><input className="input" type="number" inputMode="numeric" min={0} max={60} value={buffer} onChange={e => setBuffer(e.target.value)} /></Field>
        <Field label={s.today}><input className="input" type="date" value={today} onChange={e => setToday(e.target.value)} /></Field>
      </div>
      <div className="result" aria-live="polite">
        {plan ? (
          <>
            <span className="result-label">{s.refillBy}</span>
            <p className="result-big">{fmtDate(locale, plan.refillBy)}</p>
            <p style={{ marginTop: 8 }}><span className={`pill ${tone}`}>{s[plan.status]}</span></p>
            <div className="stats">
              <Stat label={s.runOut} value={fmtDate(locale, plan.runOutDate)} />
              <Stat label={s.lastDay} value={fmtDate(locale, plan.lastFullDay)} />
              <Stat label={s.days} value={`${fmtNum(locale, plan.daysCovered)} ${s.unitDays}`} />
              <Stat label={s.daily} value={fmtNum(locale, plan.dailyUse, 2)} />
              <Stat label={s.left} value={fmtNum(locale, plan.leftover, 2)} />
            </div>
          </>
        ) : <p>{s.invalid}</p>}
      </div>
      <Note>{s.note}</Note>
    </section>
  );
}
