"use client";
import { useState, useEffect } from "react";
import { examPlan } from "@/lib/calc/exam";
import { Amount, Results, labels, type Props } from "./controls";
import { Field } from "../form";
import { addDays, todayLocal } from "@/lib/calc/dates";

export default function Exam({ locale }: Props) {
  const t = labels(locale);
  const [start, setStart] = useState("");
  useEffect(() => setStart(addDays(todayLocal(), 0)), []);
  const [exam, setExam] = useState("");
  useEffect(() => setExam(addDays(todayLocal(), 30)), []);
  const [cards, setCards] = useState(300);
  const r = examPlan(start, exam, cards);

  return (
    <div className="panel">
      <div className="fields">
        <Field label={t("Study from", "학습 시작일", "学習開始日")}>
          <input type="date" className="input" value={start} onChange={(e) => setStart(e.target.value)} />
        </Field>
        <Field label={t("Exam date", "시험일", "試験日")}>
          <input type="date" className="input" value={exam} onChange={(e) => setExam(e.target.value)} />
        </Field>
        <Amount
          label={t("Unseen cards", "새 카드 수", "未学習カード数")}
          value={cards}
          change={setCards}
          min={1}
          max={1000000}
          step={1}
        />
      </div>
      <Results
        locale={locale}
        error={t(
          "Choose an exam 1–3,650 days later and 1–1,000,000 whole cards.",
          "시험까지 1~3,650일, 카드 1~100만 장을 입력하세요.",
          "試験まで1〜3,650日、カード1〜100万枚で入力してください。",
        )}
        rows={
          r && [
            [t("New per day (up to)", "하루 신규 카드 (최대)", "1日の新規カード上限"), r.daily],
            [t("Study days", "학습 일수", "学習日数"), "D-" + r.days],
            [t("Reviews per day · mean", "하루 평균 복습", "1日の平均復習枚数"), r.average],
            [t("Peak reviews per day", "하루 최대 복습", "1日の最大復習枚数"), r.peak],
            [t("Reviews before exam", "시험 전 총 복습", "試験前の総復習枚数"), r.total],
          ]
        }
      />
    </div>
  );
}
