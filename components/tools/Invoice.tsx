"use client";
import { useState } from "react";
import { invoice, currencies } from "@/lib/calc/invoice";
import { Amount, Choice, Results, labels, type Props } from "./controls";

export default function Invoice({ locale }: Props) {
  const t = labels(locale);
  const [currency, setCurrency] = useState<(typeof currencies)[number]>("USD");
  const [amount, setAmount] = useState(1000);
  const [hours, setHours] = useState(12);
  const [discount, setDiscount] = useState(10);
  const [tax, setTax] = useState(10);
  const r = invoice(currency, amount, hours, discount, tax);
  const money = (n: number) =>
    new Intl.NumberFormat(locale, { style: "currency", currency, currencyDisplay: "code" }).format(n);
  return (
    <div className="panel">
      <div className="fields">
        <Choice
          label={t("Currency", "통화", "通貨")}
          value={currency}
          change={setCurrency}
          options={currencies}
        />
        <Amount
          label={t("Quote before tax", "세전 견적 금액", "税抜見積額")}
          value={amount}
          change={setAmount}
        />
        <Amount
          label={t("Hours worked", "작업 시간", "作業時間")}
          value={hours}
          change={setHours}
          min={0.01}
        />
        <Amount
          label={t("Discount (%)", "할인율 (%)", "割引率 (%)")}
          value={discount}
          change={setDiscount}
          max={100}
          step={0.01}
        />
        <Amount
          label={t("VAT / GST (%)", "부가세율 (%)", "消費税率 (%)")}
          value={tax}
          change={setTax}
          max={100}
          step={0.01}
        />
      </div>
      <Results
        locale={locale}
        error={t(
          "Use positive hours and amounts, whole yen or won, and rates from 0 to 100% with up to two decimals.",
          "금액과 시간은 양수, 엔·원은 정수, 비율은 0~100%로 소수 둘째 자리까지 입력하세요.",
          "時間と金額は正数、円とウォンは整数、率は0〜100%で小数第2位までです。",
        )}
        rows={
          r && [
            [t("Invoice total", "청구 총액", "請求総額"), money(r.total)],
            [t("Discount", "할인액", "割引額"), money(r.saving)],
            [t("Net quote", "할인 후 공급가", "割引後の税抜額"), money(r.net)],
            ["VAT / GST", money(r.vat)],
            [t("Hourly before tax", "세전 환산 시급", "税抜時給"), money(r.hourly)],
          ]
        }
      />
    </div>
  );
}
