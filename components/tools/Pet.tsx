"use client";
import { useState } from "react";
import { petFood } from "@/lib/calc/pet";
import { Amount, Choice, Results, labels, type Props } from "./controls";

export default function Pet({ locale }: Props) {
  const t = labels(locale);
  const [species, setSpecies] = useState<"dog" | "cat">("dog");
  const [kg, setKg] = useState(8);
  const [activity, setActivity] = useState<"low" | "neutered" | "intact">("neutered");
  const [density, setDensity] = useState(3800);
  const r = petFood(species, kg, activity, density);

  return (
    <div className="panel">
      <div className="fields">
        <Choice
          label={t("Adult pet", "성체 반려동물", "成犬・成猫")}
          value={species}
          change={setSpecies}
          options={["dog", "cat"]}
          names={[t("Dog", "반려견", "犬"), t("Cat", "반려묘", "猫")]}
        />
        <Amount
          label={t("Weight (kg)", "체중 (kg)", "体重 (kg)")}
          value={kg}
          change={setKg}
          min={0.5}
          max={150}
        />
        <Choice
          label={t("Activity factor", "활동 계수", "活動係数")}
          value={activity}
          change={setActivity}
          options={["low", "neutered", "intact"]}
          names={[
            t("Low · obesity prone", "저활동·비만 경향", "低活動・太りやすい"),
            t("Neutered adult", "중성화 성체", "避妊・去勢済み"),
            t("Intact adult", "미중성화 성체", "未避妊・未去勢"),
          ]}
        />
        <Amount
          label={t("Food energy (kcal/kg)", "사료 열량 (kcal/kg)", "フードの熱量 (kcal/kg)")}
          value={density}
          change={setDensity}
          min={100}
          max={10000}
        />
      </div>
      <Results
        locale={locale}
        rows={
          r && [
            [t("Food (g/day)", "하루 사료량 (g)", "1日のフード量 (g)"), r.grams],
            ["RER (kcal)", r.rer],
            ["DER (kcal)", r.der],
            ["DER / RER", r.der / r.rer],
          ]
        }
      />
    </div>
  );
}
