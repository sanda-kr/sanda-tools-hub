"use client";
import { useState } from "react";
import { fmtNum } from "@/lib/format";
import { monthlyCost, burn, type Subscription } from "@/lib/calc/burn";
import { Amount, Check, Choice, Results, labels, type Props } from "./controls";
import { Field, Note } from "../form";

const currencies = ["USD", "KRW", "JPY", "EUR", "GBP", "CAD", "AUD", "CNY", "INR"];
type Plan = Subscription & { currency: string; name: string };
const blank = (currency: string): Plan => ({ currency, amount: 0, rate: 1, months: 1, cancel: false, name: "" });

export default function Burn({ locale }: Props) {
  const t = labels(locale);
  const [base, setBase] = useState({ en: "USD", ko: "KRW", ja: "JPY" }[locale]);
  const [plans, setPlans] = useState<Plan[]>(() => [
    { ...blank(base), amount: { en: 10, ko: 12000, ja: 1200 }[locale], name: t("Music", "음악", "音楽") },
    {
      ...blank(base),
      amount: { en: 60, ko: 72000, ja: 7200 }[locale],
      name: t("Video", "영상", "動画"),
      months: 12,
      cancel: true,
    },
  ]);
  const update = (index: number, patch: Partial<Plan>) =>
    setPlans(plans.map((p, i) => (i === index ? { ...p, ...patch } : p)));
  const r = burn(plans);
  return (
    <div className="panel">
      <Choice
        label={t("Report currency", "합산 통화", "集計通貨")}
        options={currencies}
        value={base}
        change={(next) => {
          setBase(next);
          setPlans(plans.map((p) => ({ ...p, rate: p.currency === next ? 1 : NaN })));
        }}
      />
      <Note>
        {t(
          "Example amounts. Enter your own exchange rates.",
          "예시 금액입니다. 환율은 직접 입력하세요.",
          "金額は一例です。為替レートは手入力です。",
        )}
      </Note>
      {plans.map((p, i) => (
        <fieldset key={i} className="plan">
          <legend>
            {t("Subscription", "구독", "サブスク")} {i + 1}
          </legend>
          <div className="fields">
            <Field label={t("Name", "서비스명", "サービス名")}>
              <input className="input" value={p.name} onChange={(e) => update(i, { name: e.target.value })} />
            </Field>
            <Amount
              label={t("Bill", "결제 금액", "支払額")}
              value={p.amount}
              change={(amount) => update(i, { amount })}
            />
            <Choice
              label={t("Every", "결제 주기", "支払い周期")}
              options={["1", "3", "6", "12"]}
              names={["1", "3", "6", "12"].map((n) => n + t(" mo", "개월", "か月"))}
              value={String(p.months)}
              change={(v) => update(i, { months: Number(v) })}
            />
            <Choice
              label={t("Currency", "결제 통화", "支払通貨")}
              options={currencies}
              value={p.currency}
              change={(currency) => update(i, { currency, rate: currency === base ? 1 : NaN })}
            />
            {p.currency !== base && (
              <Amount label={`1 ${p.currency} → ${base}`} value={p.rate} change={(rate) => update(i, { rate })} />
            )}
          </div>
          <div className="seg">
            <Check
              label={t("Model cancellation", "해지 가정", "解約を想定")}
              checked={p.cancel}
              change={(cancel) => update(i, { cancel })}
            />
            <button onClick={() => setPlans(plans.filter((_, j) => i !== j))}>{t("Remove", "삭제", "削除")}</button>
          </div>
        </fieldset>
      ))}
      <button className="btn btn-ghost" onClick={() => setPlans([...plans, blank(base)])}>
        {t("Add subscription", "구독 추가", "追加")}
      </button>
      {r && r.monthly > 0 && Number.isFinite(r.monthly) && (
        <section className="breakdown">
          <h2 className="panel-title">{t("Share of monthly bills", "월 비용 비중", "月額の内訳")}</h2>
          {plans.map((plan, i) => {
            const portion = monthlyCost(plan),
              share = (100 * portion) / r.monthly;
            return (
              <div className="meter" key={i}>
                <span>
                  {plan.name || "#" + (i + 1)} · {fmtNum(locale, portion, 2)} {base} ({fmtNum(locale, share, 1)}%)
                  {plan.cancel && " · " + t("To cancel", "해지 가정", "解約予定")}
                </span>
                <meter min={0} max={100} value={share} aria-hidden="true" />
              </div>
            );
          })}
        </section>
      )}
      <Results
        locale={locale}
        rows={
          r && [
            [t("Monthly", "월간", "月額") + " · " + base, r.monthly],
            [t("Annual", "연간", "年額"), r.annual],
            [t("5 years", "5년", "5年"), r.fiveYears],
            [t("Saved per month", "월 절약액", "毎月の節約額"), r.saved],
            [t("Saved per year", "연 절약액", "年間の節約額"), r.saved * 12],
            [t("Saved over 5 years", "5년 절약액", "5年間の節約額"), r.saved * 60],
            [t("New monthly bill", "해지 후 월 비용", "解約後の月額"), r.remaining],
          ]
        }
      />
    </div>
  );
}
