"use client";
import { useState } from "react";
import { savings } from "@/lib/calc/savings";
import { Amount, Choice, Results, labels, type Props } from "./controls";

export default function Savings({ locale }: Props) {
  const t = labels(locale);
  const habits = [
    t("Smoking", "흡연", "たばこ"),
    t("Alcohol", "음주", "お酒"),
    t("Coffee", "커피", "コーヒー"),
    t("Delivery", "배달", "デリバリー"),
  ];
  const [habit, setHabit] = useState(habits[2]);
  const [cost, setCost] = useState({ en: 4, ko: 4500, ja: 450 }[locale]);
  const [weekly, setWeekly] = useState(5);
  const [days, setDays] = useState(365);
  const [rate, setRate] = useState(4);
  const r = savings(cost, weekly, days, rate);
  return (
    <div className="panel">
      <div className="fields">
        <Choice label={t("Habit", "줄일 습관", "減らす習慣")} options={habits} value={habit} change={setHabit} />
        <Amount label={t("Cost per purchase", "한 번에 쓰는 금액", "1回の費用")} value={cost} change={setCost} />
        <Amount
          label={t("Purchases avoided per week", "일주일에 줄이는 횟수", "週に減らす回数")}
          value={weekly}
          change={setWeekly}
        />
        <Amount
          label={t("Days (1–36,500)", "기간 (1~36,500일)", "期間 (1〜36,500日)")}
          min={1}
          max={36500}
          step={1}
          value={days}
          change={setDays}
        />
        <Amount
          label={t("Assumed annual return (%)", "가정 연 수익률 (%)", "想定年利 (%)")}
          min={-99.99}
          max={100}
          value={rate}
          change={setRate}
        />
      </div>
      <div className="seg">
        {[30, 90, 365, 1825].map((n) => (
          <button key={n} aria-pressed={days === n} onClick={() => setDays(n)}>
            {n}
            {t(" days", "일", "日")}
          </button>
        ))}
      </div>
      <Results
        locale={locale}
        rows={
          r && [
            [habit + " · " + t("Cash saved", "누적 절약액", "節約額"), r.principal],
            [t("If invested", "복리 투자 시", "複利運用時"), r.balance],
            [t("Gain or loss", "투자 손익", "運用損益"), r.growth],
          ]
        }
      />
    </div>
  );
}
