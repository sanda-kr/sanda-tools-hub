"use client";
import { useState } from "react";
import { wakeWindow } from "@/lib/calc/wake";
import { Amount, Results, labels, type Props } from "./controls";
import { Field } from "../form";

export default function Wake({ locale }: Props) {
  const t = labels(locale);
  const [months, setMonths] = useState(6);
  const [wake, setWake] = useState("08:00");
  const r = wakeWindow(months, wake);
  const clock = (n: number) =>
    (n >= 1440 ? t("Tomorrow ", "다음 날 ", "翌日 ") : "") +
    [Math.floor(n / 60) % 24, n % 60].map((v) => String(v).padStart(2, "0")).join(":");
  return (
    <div className="panel">
      <div className="fields">
        <Amount
          label={t("Age in months (0–24)", "월령 (0~24개월)", "月齢 (0〜24か月)")}
          value={months}
          change={setMonths}
          max={24}
          step={1}
        />
        <Field label={t("Last wake time", "마지막으로 깬 시각", "起きた時刻")}>
          <input type="time" className="input" value={wake} onChange={(e) => setWake(e.target.value)} />
        </Field>
      </div>
      <Results
        locale={locale}
        rows={
          r && [
            [
              t("Next nap window", "다음 낮잠 예상 시각", "次の昼寝の目安"),
              clock(r.earliest) + " – " + clock(r.latest),
            ],
            [t("Awake (min)", "깨시 (분)", "起きている時間 (分)"), r.low + "–" + r.high],
          ]
        }
      />
    </div>
  );
}
