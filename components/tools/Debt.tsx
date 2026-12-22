"use client";
import { useState } from "react";
import { debt } from "@/lib/calc/debt";
import { Entries } from "./Entries";
import { Amount, Results, labels, type Props } from "./controls";
import { Field } from "../form";
export default function Debt({ locale }: Props) {
  const t = labels(locale);
  const [loans, setLoans] = useState([
    { balance: 950, apr: 7, minimum: 40 },
    { balance: 4800, apr: 19, minimum: 120 },
  ]);
  const [extra, setExtra] = useState(100),
    [start, setStart] = useState("");
  const r = debt(loans, extra);
  const month = (n: number) => {
    if (!/^[1-9]\d{3}-(0[1-9]|1[0-2])$/.test(start))
      return t("Month ", "상환 ", "返済 ") + n + t("", "개월차", "か月目");
    const [y, m] = start.split("-").map(Number);
    return new Date(Date.UTC(y, m + n - 2, 1)).toISOString().slice(0, 7);
  };
  const loan = t("Loan", "대출", "ローン"),
    snow = t("Snowball", "눈덩이", "スノーボール"),
    av = t("Avalanche", "눈사태", "アバランチ");
  const result = (name: string, plan: NonNullable<typeof r>["snowball"]): [string, string | number][] => [
    [name + " · " + t("Interest", "이자", "利息"), plan.interest],
    [name + " · " + t("Final payment", "완납", "完済"), month(plan.months)],
    ...plan.paid.map((n, i): [string, string] => [name + " · " + loan + " " + (i + 1), month(n)]),
  ];
  return (
    <div className="panel">
      <div className="fields">
        <Amount
          label={t("Extra per month", "월 추가 상환액", "毎月の追加返済額")}
          value={extra}
          change={setExtra}
        />
        <Field label={t("First payment (optional)", "첫 납입월 (선택)", "初回返済月（任意）")}>
          <input className="input" type="month" value={start} onChange={(e) => setStart(e.target.value)} />
        </Field>
      </div>
      <Entries
        locale={locale}
        title={loan}
        items={loans}
        change={setLoans}
        create={() => ({ balance: 1000, apr: 5, minimum: 50 })}
      >
        {(d, edit) => (
          <>
            <Amount
              label={t("Balance", "잔액", "残高")}
              value={d.balance}
              min={0.01}
              change={(balance) => edit({ balance })}
            />
            <Amount
              label={t("APR (%)", "연이율 (%)", "年利 (%)")}
              value={d.apr}
              max={100}
              change={(apr) => edit({ apr })}
            />
            <Amount
              label={t("Monthly minimum", "월 최소 납입액", "月の最低返済額")}
              value={d.minimum}
              min={0.01}
              change={(minimum) => edit({ minimum })}
            />
          </>
        )}
      </Entries>
      <Results
        locale={locale}
        error={t(
          "Check balances and minimums. Both plans must finish within 1,200 months.",
          "잔액과 최소 납입액을 확인하세요. 두 방식 모두 1,200개월 내 완납 가능해야 합니다.",
          "残高と最低返済額を確認してください。両方式で1,200か月以内に完済できる条件が必要です。",
        )}
        rows={
          r && [
            [
              r.difference === 0
                ? t("Same interest", "이자 동일", "利息は同額")
                : (r.difference > 0 ? av : snow) + t(" savings", " 이자 절감액", "の節約額"),
              Math.abs(r.difference),
            ],
            [t("Monthly budget", "월 예산", "月の予算"), r.budget],
            ...result(snow, r.snowball),
            ...result(av, r.avalanche),
          ]
        }
      />
    </div>
  );
}
