"use client";
import { useState, useEffect } from "react";
import { watering } from "@/lib/calc/plant";
import { Choice, Results, labels, type Props } from "./controls";
import { Field } from "../form";
import { addDays, todayLocal } from "@/lib/calc/dates";
import { fmtDate } from "@/lib/format";
export default function Plant({ locale }: Props) {
  const t = labels(locale);
  const [plant, setPlant] = useState<"fern" | "pothos" | "monstera" | "succulent" | "cactus">("pothos");
  const [season, setSeason] = useState<"spring" | "summer" | "autumn" | "winter">("spring");
  const [pot, setPot] = useState<"terracotta" | "ceramic" | "plastic">("ceramic");
  const [last, setLast] = useState("");
  useEffect(() => setLast(addDays(todayLocal(), 0)), []);
  const r = watering(plant, season, pot, last);

  return (
    <div className="panel">
      <div className="fields">
        <Choice
          label={t("Plant", "식물 유형", "植物の種類")}
          value={plant}
          change={setPlant}
          options={["fern", "pothos", "monstera", "succulent", "cactus"]}
          names={[
            t("Fern", "고사리", "シダ"),
            t("Pothos", "스킨답서스", "ポトス"),
            t("Monstera", "몬스테라", "モンステラ"),
            t("Succulent", "다육식물", "多肉植物"),
            t("Cactus", "선인장", "サボテン"),
          ]}
        />
        <Choice
          label={t("Local season", "현재 계절", "今の季節")}
          value={season}
          change={setSeason}
          options={["spring", "summer", "autumn", "winter"]}
          names={[
            t("Spring", "봄", "春"),
            t("Summer", "여름", "夏"),
            t("Autumn", "가을", "秋"),
            t("Winter", "겨울", "冬"),
          ]}
        />
        <Choice
          label={t("Pot", "화분 재질", "鉢の材質")}
          value={pot}
          change={setPot}
          options={["terracotta", "ceramic", "plastic"]}
          names={[
            t("Terracotta", "토분", "素焼き"),
            t("Glazed ceramic", "유약 세라믹", "陶器（釉薬あり）"),
            t("Plastic", "플라스틱", "プラスチック"),
          ]}
        />
        <Field label={t("Last watered", "마지막으로 물 준 날", "前回の水やり")}>
          <input type="date" className="input" value={last} onChange={(e) => setLast(e.target.value)} />
        </Field>
      </div>
      <Results
        locale={locale}
        rows={
          r && [
            [t("Check soil on", "흙을 확인할 날", "土を確認する日"), fmtDate(locale, r.next)],
            [t("Adjusted days", "보정 주기 (일)", "調整後の日数"), r.days],
            [t("Base days", "기본 주기 (일)", "基本日数"), r.base],
          ]
        }
      />
    </div>
  );
}
