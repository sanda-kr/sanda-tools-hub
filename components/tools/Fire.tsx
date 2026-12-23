"use client";

import { useState } from "react";
import { projectFire } from "@/lib/calc/fire";
import { fmtNum } from "@/lib/format";
import { Amount, Choice, labels, Results, type Props } from "./controls";
import { currencies, useCurrency } from "./local";

export default function Fire({ locale }: Props) {
  const t = labels(locale);
  const { currency, setCurrency, format } = useCurrency(locale);
  const scale = { en: 1, ko: 1000, ja: 100 }[locale];
  const [net, setNet] = useState(100000 * scale);
  const [saving, setSaving] = useState(1000 * scale);
  const [annual, setAnnual] = useState(5);
  const [spending, setSpending] = useState(2000 * scale);
  const [withdrawal, setWithdrawal] = useState(4);
  const plan = projectFire(net, saving, annual, spending, withdrawal);
  const duration = (m: number) =>
    Math.floor(m / 12) + t(" yr ", "년 ", "年 ") + (m % 12) + t(" mo", "개월", "か月");
  const points = plan?.points ?? [];
  const last = points.at(-1);
  const floor = Math.min(0, ...points.map((p) => p.value));
  const ceiling = Math.max(plan?.target ?? 1, ...points.map((p) => p.value));
  const x = (m: number) => 8 + (484 * m) / (last?.month || 1);
  const y = (value: number) => 172 - (164 * (value - floor)) / (ceiling - floor);
  const title = t("Net worth by year", "연도별 순자산", "年ごとの純資産");
  return (
    <div className="panel">
      <div className="local-tool fire-tool">
        <div className="fields">
          <Choice
            label={t("Currency (no exchange)", "통화 (환전 없음)", "通貨（換算なし）")}
            options={currencies}
            value={currency}
            change={setCurrency}
          />
          <Amount
            label={t("Current net worth", "현재 순자산", "現在の純資産")}
            min={-Number.MAX_SAFE_INTEGER}
            value={net}
            change={setNet}
          />
          <Amount label={t("Monthly savings", "월 저축액", "毎月の貯蓄額")} value={saving} change={setSaving} />
          <Amount
            label={t("Annual return (%)", "연 수익률 (%)", "年利回り（%）")}
            min={-99.99}
            max={100}
            value={annual}
            change={setAnnual}
          />
          <Amount
            label={t("Monthly expenses", "목표 월 생활비", "目標の月間生活費")}
            value={spending}
            change={setSpending}
          />
          <Amount
            label={t("Withdrawal (3.5–4.5%)", "인출률 (3.5~4.5%)", "引出率（3.5〜4.5%）")}
            min={3.5}
            max={4.5}
            step={0.1}
            value={withdrawal}
            change={setWithdrawal}
          />
        </div>
        <Results
          locale={locale}
          rows={
            plan && [
              [t("FIRE target", "FIRE 목표액", "FIRE目標額"), format(plan.target)],
              [t("Progress", "달성률", "達成率"), fmtNum(locale, plan.progress, 2) + "%"],
              [
                t("Estimated time", "예상 기간", "予想期間"),
                plan.months === null
                  ? t("Beyond 100 years or unreachable", "100년 이내 미도달", "100年以内に未達")
                  : plan.months === 0
                    ? t("Reached", "이미 달성", "達成済み")
                    : duration(plan.months),
              ],
            ]
          }
        />
        {plan && last && (
          <div className="fire-chart">
            <h2>{title}</h2>
            <small>
              {t("Dashed line · target", "점선 · 목표액", "破線・目標額")} {format(plan.target)}
            </small>
            <svg viewBox="0 0 500 180" role="img" aria-label={title}>
              <line
                x1="8"
                x2="492"
                y1={y(plan.target)}
                y2={y(plan.target)}
                className="fire-target"
                strokeWidth="2"
                strokeDasharray="7 6"
              />
              <line x1="8" x2="492" y1={y(0)} y2={y(0)} className="fire-zero" />
              <polyline
                fill="none"
                className="fire-path"
                strokeWidth="3"
                points={points.map((p) => x(p.month) + "," + y(p.value)).join(" ")}
              />
              {points.map((p) => (
                <circle key={p.month} cx={x(p.month)} cy={y(p.value)} r="3" fill="white">
                  <title>{duration(p.month) + " · " + format(p.value)}</title>
                </circle>
              ))}
            </svg>
            <div className="row">
              <b>
                {t("Now", "현재", "現在")} · {format(net)}
              </b>
              {last.month > 0 && (
                <b>
                  {duration(last.month)} · {format(last.value)}
                </b>
              )}
            </div>
            <details>
              <summary>{t("View balances", "연도별 금액 보기", "残高を見る")}</summary>
              {points.map((p) => (
                <p key={p.month}>
                  {duration(p.month)} · {format(p.value)}
                </p>
              ))}
            </details>
          </div>
        )}
      </div>
    </div>
  );
}
