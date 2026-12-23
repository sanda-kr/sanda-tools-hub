"use client";

import { useState } from "react";
import { CheckCircle2, Circle } from "lucide-react";
import { quitSavings } from "@/lib/calc/quit";
import { fmtDate, fmtNum } from "@/lib/format";
import { Field } from "../form";
import { Amount, Choice, Results, labels, type Props } from "./controls";
import { currencies, useCurrency, useToday } from "./local";

export default function Quit({ locale }: Props) {
  const t = labels(locale);
  const today = useToday();
  const [start, setStart] = useState<string>();
  const [cost, setCost] = useState({ en: 5, ko: 5000, ja: 500 }[locale]);
  const [minutes, setMinutes] = useState(30);
  const { currency, setCurrency, format } = useCurrency(locale);
  const plan = quitSavings(cost, minutes, start ?? today, today);
  const periods = [
    t("1 week", "1주", "1週間"),
    t("1 month", "1개월", "1か月"),
    t("1 year", "1년", "1年"),
    t("5 years", "5년", "5年"),
  ];
  const duration = (n: number) =>
    fmtNum(locale, Math.floor(n / 60)) + t(" h ", "시간 ", "時間 ") + (n % 60) + t(" min", "분", "分");
  return (
    <div className="panel">
      <div className="local-tool quit-tool">
        <div className="fields">
          <Field label={t("Start date", "시작일", "開始日")}>
            <input
              className="input"
              type="date"
              max={today}
              value={start ?? today}
              onChange={(e) => setStart(e.target.value)}
            />
          </Field>
          <Choice
            label={t("Currency", "통화", "通貨")}
            value={currency}
            options={currencies}
            change={setCurrency}
          />
          <Amount label={t("Daily spending", "하루 지출액", "1日の支出")} value={cost} change={setCost} />
          <Amount
            label={t("Minutes per day", "하루 소비 시간(분)", "1日の時間（分）")}
            value={minutes}
            max={1440}
            step={1}
            change={setMinutes}
          />
        </div>
        {today &&
          (!plan ? (
            <Results locale={locale} rows={null} />
          ) : (
            <>
              <Results
                locale={locale}
                rows={[
                  [t("Saved so far", "지금까지 절약한 금액", "これまでの節約額"), format(plan.current.money)],
                  [t("Full days", "경과 일수", "経過日数"), plan.current.days],
                  [t("Time regained", "확보한 시간", "取り戻した時間"), duration(plan.current.minutes)],
                ]}
              />
              <h2>{t("From your start date", "시작일 기준 예상 절약량", "開始日からの見込み")}</h2>
              <div className="fields">
                {plan.projections.map((p, i) => (
                  <div className="stat" key={p.date}>
                    <span>{periods[i]}</span>
                    <b>{format(p.money)}</b>
                    {duration(p.minutes)}
                  </div>
                ))}
              </div>
              <h2>
                {t("Recovery milestones", "회복 이정표", "回復の節目")} ·{" "}
                {plan.milestones.filter((m) => m.reached).length}/10
              </h2>
              <ol className="milestones">
                {plan.milestones.map((m) => (
                  <li key={m.date} data-reached={m.reached}>
                    {m.reached ? (
                      <CheckCircle2 aria-label={t("Reached", "달성", "達成")} />
                    ) : (
                      <Circle aria-label={t("Upcoming", "예정", "予定")} />
                    )}
                    <div>
                      <b>
                        {m.days}
                        {t(" days", "일", "日")}
                      </b>{" "}
                      · {fmtDate(locale, m.date, false)}
                      <br />
                      {format(m.money)} · {duration(m.minutes)}
                    </div>
                  </li>
                ))}
              </ol>
            </>
          ))}
      </div>
    </div>
  );
}
