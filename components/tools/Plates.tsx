"use client";
import { useState } from "react";
import { plates } from "@/lib/calc/plates";
import { Amount, Choice, Results, labels, type Props } from "./controls";

export default function Plates({ locale }: Props) {
  const t = labels(locale);
  const [unit, setUnit] = useState<"kg" | "lb">("kg");
  const [weight, setWeight] = useState(100);
  const [reps, setReps] = useState(5);
  const r = plates(unit, weight, reps);

  return (
    <div className="panel">
      <div className="fields">
        <Choice
          label={t("Bar and unit", "바와 단위", "バーと単位")}
          value={unit}
          change={setUnit}
          options={["kg", "lb"]}
          names={["20 kg", "45 lb"]}
        />
        <Amount
          label={t("Total lifted incl. bar", "바 포함 총중량", "バー込みの重量")}
          value={weight}
          change={setWeight}
        />
        <Amount
          label={t("Reps (1–10)", "반복 수 (1~10)", "回数 (1〜10)")}
          value={reps}
          change={setReps}
          min={1}
          max={10}
          step={1}
        />
      </div>
      {r && (
        <svg
          viewBox="-180 -64 360 128"
          width="100%"
          aria-hidden="true"
          style={{ display: "block", marginTop: 16 }}
        >
          <rect x="-178" y="-5" width="356" height="10" rx="4" fill="#94a3b8" />
          {[-1, 1].map((sign) => (
            <g key={sign} transform={"scale(" + sign + " 1)"}>
              <rect x="46" y="-11" width="8" height="22" rx="2" fill="#475569" />
              {r.side.map((size, i) => {
                const w = Math.min(18, 118 / r.side.length),
                  h = 34 + (76 * size) / (unit === "kg" ? 25 : 45);
                return (
                  <rect
                    key={i}
                    x={56 + i * w}
                    y={-h / 2}
                    width={w - 1}
                    height={h}
                    rx="2"
                    fill={size >= 20 ? "#3946cc" : size >= 10 ? "#0f766e" : "#b45309"}
                  />
                );
              })}
            </g>
          ))}
        </svg>
      )}
      {r && r.loaded !== weight && (
        <p className="note">
          {t(
            "Rounded down for available pairs. 1RM uses your entered weight.",
            "가능한 양쪽 조합으로 내림했어요. 1RM은 입력 중량 기준입니다.",
            "装着可能な重量に切り下げました。1RMは入力重量で推定します。",
          )}
        </p>
      )}
      <Results
        locale={locale}
        error={t(
          "Use 20–600 kg or 45–1,300 lb and 1–10 whole reps.",
          "20~600kg 또는 45~1,300lb, 반복 1~10회로 입력하세요.",
          "20〜600kgまたは45〜1,300lb、回数は1〜10の整数です。",
        )}
        rows={
          r && [
            [
              t("Each side", "한쪽 원판", "片側のプレート"),
              r.side.length ? r.side.join(" + ") + " " + unit : t("Bar only", "빈 바", "バーのみ"),
            ],
            [t("Loaded total", "조립 총중량", "装着重量"), r.loaded + " " + unit],
            ["Epley 1RM", r.epley.toFixed(1) + " " + unit],
            ["Brzycki 1RM", r.brzycki.toFixed(1) + " " + unit],
          ]
        }
      />
    </div>
  );
}
