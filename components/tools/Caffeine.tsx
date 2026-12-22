"use client";
import { useState } from "react";
import { caffeine } from "@/lib/calc/caffeine";
import { Field } from "../form";
import { Entries } from "./Entries";
import { Amount, Choice, Results, labels, type Props } from "./controls";
export default function Caffeine({ locale }: Props) {
  const t = labels(locale);
  const [bed, setBed] = useState("23:00"),
    [kg, setKg] = useState(65);
  const [activity, setActivity] = useState("0"),
    [heat, setHeat] = useState("0");
  const [drinks, setDrinks] = useState([
    { time: "08:00", mg: 120, ml: 350 },
    { time: "14:00", mg: 75, ml: 200 },
  ]);
  const r = caffeine(drinks, bed, kg, +activity, +heat);
  const peak = Math.ceil(Math.max(1, ...(r?.curve.map((p) => p.mg) ?? [])));
  const label = t("Caffeine at bedtime (mg)", "취침 시 카페인 (mg)", "就寝時のカフェイン (mg)");
  return (
    <div className="panel">
      <div className="fields">
        <Field label={t("Bedtime", "취침 시각", "就寝時刻")}>
          <input className="input" type="time" value={bed} onChange={(e) => setBed(e.target.value)} />
        </Field>
        <Amount
          label={t("Weight (kg)", "체중 (kg)", "体重 (kg)")}
          value={kg}
          min={20}
          max={300}
          change={setKg}
        />
        <Choice
          label={t("Activity adjustment (ml)", "활동량 보정 (ml)", "活動量の補正 (ml)")}
          value={activity}
          change={setActivity}
          options={["0", "300", "600"]}
        />
        <Choice
          label={t("Heat adjustment (ml)", "더위 보정 (ml)", "暑さの補正 (ml)")}
          value={heat}
          change={setHeat}
          options={["0", "200", "400"]}
        />
      </div>
      <Entries
        locale={locale}
        items={drinks}
        title={t("Drink", "음료", "飲み物")}
        change={setDrinks}
        create={() => ({ time: "16:00", ml: 250, mg: 0 })}
      >
        {(d, edit) => (
          <>
            <Field label={t("Time", "마신 시각", "飲んだ時刻")}>
              <input
                type="time"
                className="input"
                value={d.time}
                onChange={(e) => edit({ time: e.target.value })}
              />
            </Field>
            <Amount
              label={t("Volume (ml)", "용량 (ml)", "量 (ml)")}
              value={d.ml}
              change={(ml) => edit({ ml })}
            />
            <Amount
              label={t("Caffeine (mg)", "카페인 (mg)", "カフェイン (mg)")}
              value={d.mg}
              change={(mg) => edit({ mg })}
            />
          </>
        )}
      </Entries>
      <Results
        locale={locale}
        rows={
          r && [
            [label, r.remaining],
            [t("Daily goal (ml)", "하루 목표 (ml)", "1日の目標 (ml)"), r.goal],
            [t("Logged (ml)", "마신 양 (ml)", "飲んだ量 (ml)"), r.intake],
            [t("Left to goal (ml)", "목표까지 (ml)", "目標まで (ml)"), r.shortfall],
          ]
        }
      />
      {r && (
        <svg
          role="img"
          aria-label={label + " · " + r.remaining.toFixed(1)}
          viewBox="0 0 320 160"
          width="100%"
        >
          <path stroke="var(--line-strong)" d="M8 24V132H312" fill="none" />
          <polyline
            fill="none"
            stroke="var(--indigo)"
            strokeWidth="2"
            points={r.curve
              .map((p) => [8 + (p.at / 1440) * 304, 132 - (p.mg / peak) * 106].join(","))
              .join(" ")}
          />
          <g fontSize="13" fill="currentColor">
            <text x="8" y="16">
              {peak} mg
            </text>
            <text x="8" y="151">
              −24 h
            </text>
            <text x="160" y="151" textAnchor="middle">
              −12 h
            </text>
            <text x="312" y="151" textAnchor="end">
              {bed}
            </text>
          </g>
        </svg>
      )}
    </div>
  );
}
