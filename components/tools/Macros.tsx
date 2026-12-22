"use client";
import { useState } from "react";
import { macros } from "@/lib/calc/macros";
import { Amount, Choice, Results, labels, type Props } from "./controls";

export default function Macros({ locale }: Props) {
  const t = labels(locale);
  const [sex, setSex] = useState<"female" | "male">("female");
  const [age, setAge] = useState(30);
  const [kg, setKg] = useState(65);
  const [cm, setCm] = useState(170);
  const [activity, setActivity] = useState<"sedentary" | "light" | "moderate" | "active" | "very">(
    "moderate",
  );
  const [goal, setGoal] = useState<"lose" | "maintain" | "gain">("maintain");
  const r = macros(sex, age, kg, cm, activity, goal);

  return (
    <div className="panel">
      <div className="fields">
        <Choice
          label={t("Equation coefficient", "계산식 성별 계수", "式の性別係数")}
          value={sex}
          change={setSex}
          options={["female", "male"]}
          names={[t("Female (−161)", "여성 (−161)", "女性 (−161)"), t("Male (+5)", "남성 (+5)", "男性 (+5)")]}
        />
        <Amount
          label={t("Age (19–78)", "나이 (19~78세)", "年齢 (19〜78歳)")}
          value={age}
          change={setAge}
          min={19}
          max={78}
          step={1}
        />
        <Amount
          label={t("Weight (kg)", "체중 (kg)", "体重 (kg)")}
          value={kg}
          change={setKg}
          min={35}
          max={300}
        />
        <Amount
          label={t("Height (cm)", "키 (cm)", "身長 (cm)")}
          value={cm}
          change={setCm}
          min={130}
          max={230}
        />
        <Choice
          label={t("Activity", "활동량", "活動量")}
          value={activity}
          change={setActivity}
          options={["sedentary", "light", "moderate", "active", "very"]}
          names={[
            t("Sedentary ×1.2", "좌식 ×1.2", "座位中心 ×1.2"),
            t("Light ×1.375", "가벼움 ×1.375", "軽い ×1.375"),
            t("Moderate ×1.55", "보통 ×1.55", "普通 ×1.55"),
            t("Active ×1.725", "많음 ×1.725", "高い ×1.725"),
            t("Very active ×1.9", "매우 많음 ×1.9", "非常に高い ×1.9"),
          ]}
        />
        <Choice
          label={t("Scenario", "목표", "目標")}
          value={goal}
          change={setGoal}
          options={["lose", "maintain", "gain"]}
          names={[
            t("Lose (−400 kcal)", "감량 (−400 kcal)", "減量 (−400 kcal)"),
            t("Maintain", "유지", "維持"),
            t("Gain (+300 kcal)", "증량 (+300 kcal)", "増量 (+300 kcal)"),
          ]}
        />
      </div>
      <Results
        locale={locale}
        rows={
          r && [
            ["TDEE (kcal)", r.tdee],
            ["BMR (kcal)", r.bmr],
          ]
        }
      />
      {r &&
        (r.plan ? (
          <Results
            locale={locale}
            rows={[
              [t("Daily scenario (kcal)", "하루 예시 (kcal)", "1日の例 (kcal)"), r.plan.kcal],
              [t("Protein (g)", "단백질 (g)", "たんぱく質 (g)"), r.plan.protein],
              [t("Carbs (g)", "탄수화물 (g)", "炭水化物 (g)"), r.plan.carbs],
              [t("Fat (g)", "지방 (g)", "脂質 (g)"), r.plan.fat],
            ]}
          />
        ) : (
          <p className="note">
            {t(
              "Outside the macro model. Ask a dietitian.",
              "계산 범위를 벗어납니다. 영양사와 상담하세요.",
              "試算範囲外です。管理栄養士に相談してください。",
            )}
          </p>
        ))}
    </div>
  );
}
