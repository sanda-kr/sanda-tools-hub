"use client";
import { useState } from "react";
import { pitch, pitchUnits } from "@/lib/calc/pitch";
import { Amount, Choice, Results, labels, type Props } from "./controls";
import { fmtNum } from "@/lib/format";

export default function Pitch({ locale }: Props) {
  const t = labels(locale);
  const [unit, setUnit] = useState<(typeof pitchUnits)[number]>("1:N");
  const [value, setValue] = useState(12);
  const [run, setRun] = useState(6);
  const r = pitch(unit, value, run);
  return (
    <div className="panel">
      <div className="fields">
        <Choice label={t("Slope unit", "경사 단위", "勾配の単位")} options={pitchUnits} value={unit} change={setUnit} />
        <Amount label={unit === "1:N" ? "N" : unit === "x:12" ? "x" : unit} value={value} change={setValue} />
        <Amount label={t("Horizontal run (m)", "수평 거리 (m)", "水平距離 (m)")} value={run} change={setRun} />
      </div>
      {r && (
        <svg className="pitch" viewBox="0 0 300 104" aria-hidden="true">
          <path d={`M10 94 h${Math.min(280, (84 * run) / r.rise)} v-${Math.min(84, (280 * r.rise) / run)} Z`} />
        </svg>
      )}
      <Results
        locale={locale}
        rows={
          r && [
            [t("Rise (m)", "높이 차 (m)", "高低差 (m)"), r.rise],
            [t("Slope length (m)", "빗면 길이 (m)", "斜面の長さ (m)"), r.length],
            ["°", r.degrees],
            ["%", r.percent],
            ["1:N", r.ratio === null ? "—" : "1:" + fmtNum(locale, r.ratio, 3)],
            ["x:12", fmtNum(locale, r.roof, 3) + ":12"],
          ]
        }
      />
    </div>
  );
}
