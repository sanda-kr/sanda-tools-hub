"use client";
import { useState } from "react";
import { pressure, veryHigh } from "@/lib/calc/pressure";
import { Amount, Results, labels, type Props } from "./controls";

export default function Pressure({ locale }: Props) {
  const t = labels(locale);
  const [sys, setSys] = useState(118);
  const [dia, setDia] = useState(72);
  const r = pressure(sys, dia);
  const band = {
    normal: t("Normal", "정상", "正常"),
    nonElevated: t("Non-elevated", "비상승", "非上昇"),
    highNormal: t("High normal", "정상 상한", "正常高値"),
    elevated: t("Elevated", "상승", "高値"),
    stage1: t("Stage 1", "1기 고혈압", "ステージ1"),
    stage2: t("Stage 2", "2기 고혈압", "ステージ2"),
    hypertension: t("Hypertension", "고혈압", "高血圧"),
    grade1: t("Grade I", "1도 고혈압", "Ⅰ度高血圧"),
    grade2: t("Grade II", "2도 고혈압", "Ⅱ度高血圧"),
    grade3: t("Grade III", "3도 고혈압", "Ⅲ度高血圧"),
  };
  return (
    <div className="panel">
      <div className="fields">
        <Amount
          label={t("Systolic (mmHg)", "수축기 (mmHg)", "収縮期 (mmHg)")}
          value={sys}
          change={setSys}
          step={1}
          max={350}
        />
        <Amount
          label={t("Diastolic (mmHg)", "이완기 (mmHg)", "拡張期 (mmHg)")}
          value={dia}
          change={setDia}
          min={20}
          max={250}
          step={1}
        />
      </div>
      {veryHigh(sys, dia) && (
        <p className="disclaimer" role="alert">
          {t(
            "Very high reading. For chest pain, trouble breathing, weakness, vision or speech changes, call emergency services now. Otherwise recheck after at least one minute and contact a clinician immediately if still very high.",
            "매우 높은 수치입니다. 흉통, 호흡곤란, 힘 빠짐, 시야·언어 이상이 있으면 즉시 119에 연락하세요. 증상이 없으면 최소 1분 뒤 다시 측정하고 계속 높으면 즉시 의료진에게 연락하세요.",
            "非常に高い値です。胸痛、息苦しさ、脱力、視覚や言語の異常があればすぐに119番へ。症状がなければ1分以上後に再測定し、依然非常に高い場合は直ちに医療機関に連絡してください。",
          )}
        </p>
      )}
      <Results
        locale={locale}
        error={t(
          "Use whole numbers with systolic above diastolic.",
          "수축기가 이완기보다 큰 정수를 입력하세요.",
          "収縮期が拡張期より高い整数を入力してください。",
        )}
        rows={
          r && [
            ["MAP (mmHg)", r.map],
            ["PP (mmHg)", r.pp],
            [t("AHA 2017 · adult", "AHA 2017 · 성인", "AHA 2017・成人"), band[r.aha]],
            [t("ESC 2024 · home", "ESC 2024 · 가정", "ESC 2024・家庭"), band[r.esc]],
            [t("JSH 2019 · home", "JSH 2019 · 가정", "JSH 2019・家庭"), band[r.jsh]],
          ]
        }
      />
    </div>
  );
}
