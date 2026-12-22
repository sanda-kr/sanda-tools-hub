"use client";
import { useState } from "react";
import { billing } from "@/lib/calc/billing";
import { Entries } from "./Entries";
import { Amount, Choice, Results, labels, type Props } from "./controls";
export default function Billing({ locale }: Props) {
  const t = labels(locale);
  const [step, setStep] = useState("6"),
    [currency, setCurrency] = useState(t("USD", "KRW", "JPY"));
  const rate = Number(t("60", "60000", "6000"));
  const [entries, setEntries] = useState([
    { minutes: 47, breaks: 5, rate, multiplier: 1 },
    { minutes: 17, breaks: 0, rate, multiplier: 1.5 },
  ]);
  const r = billing(entries, +step, ["KRW", "JPY"].includes(currency) ? 0 : 2);
  const money = (n: number) => new Intl.NumberFormat(locale, { style: "currency", currency }).format(n);
  const session = t("Session", "작업", "作業"),
    min = t(" min", "분", "分");
  return (
    <div className="panel">
      <div className="fields">
        <Choice
          label={t("Round up (min)", "올림 단위 (분)", "切り上げ単位 (分)")}
          options={["1", "5", "6", "15"]}
          value={step}
          change={setStep}
        />
        <Choice
          label={t("Currency", "통화", "通貨")}
          options={["USD", "KRW", "JPY", "EUR", "GBP"]}
          value={currency}
          change={setCurrency}
        />
      </div>
      <Entries
        locale={locale}
        title={session}
        items={entries}
        change={setEntries}
        create={() => ({ minutes: 30, breaks: 0, rate: entries[0].rate, multiplier: 1 })}
      >
        {(d, edit) => (
          <>
            <Amount
              label={t("Elapsed (min)", "작업 시간 (분)", "経過時間 (分)")}
              max={1440}
              value={d.minutes}
              change={(minutes) => edit({ minutes })}
            />
            <Amount
              label={t("Break (min)", "휴식 (분)", "休憩 (分)")}
              value={d.breaks}
              change={(breaks) => edit({ breaks })}
            />
            <Amount
              label={t("Hourly rate", "시급", "時給") + " · " + currency}
              value={d.rate}
              change={(rate) => edit({ rate })}
            />
            <Amount
              label={t("Pay multiplier", "할증 배율", "割増倍率")}
              min={1}
              max={10}
              value={d.multiplier}
              change={(multiplier) => edit({ multiplier })}
            />
          </>
        )}
      </Entries>
      <Results
        locale={locale}
        rows={
          r && [
            [t("Invoice total", "청구 합계", "請求合計"), money(r.total)],
            [t("Net minutes", "순작업 시간 (분)", "実働 (分)"), r.actual],
            [t("Billed minutes", "청구 시간 (분)", "請求時間 (分)"), r.billed],
            ...r.lines.map((l, i): [string, string] => [
              session + " " + (i + 1),
              l.minutes + min + " · " + money(l.amount),
            ]),
          ]
        }
      />
    </div>
  );
}
