"use client";
import { useState } from "react";
import { pay, type Shift } from "@/lib/calc/pay";
import { Amount, Check, Results, labels, type Props } from "./controls";
import { Field, Note } from "../form";

export default function Pay({ locale }: Props) {
  const t = labels(locale);
  const [s, set] = useState<Shift>({
    start: "21:00",
    end: "07:00",
    breakStart: "01:00",
    breakMinutes: 60,
    wage: 12000,
    scheduled: 40,
    attended: true,
    premiums: true,
    regularLimit: 8,
  });
  const r = pay(s);
  function clock(key: "start" | "end" | "breakStart", label: string) {
    return (
      <Field label={label}>
        <input type="time" className="input" value={s[key]} onChange={(e) => set({ ...s, [key]: e.target.value })} />
      </Field>
    );
  }
  return (
    <div className="panel">
      <div className="fields">
        <Amount
          label={t("Ordinary hourly wage (₩)", "통상시급 (원)", "通常時給 (₩)")}
          value={s.wage}
          change={(wage) => set({ ...s, wage })}
        />
        {clock("start", t("Start", "출근", "始業"))}
        {clock("end", t("End", "퇴근", "終業"))}
        <Amount
          label={t("Unpaid break (min)", "무급 휴게 (분)", "無給休憩 (分)")}
          step={1}
          value={s.breakMinutes}
          change={(breakMinutes) => set({ ...s, breakMinutes })}
        />
        {s.breakMinutes > 0 && clock("breakStart", t("Break starts", "휴게 시작", "休憩開始"))}
        <Amount
          label={t("Hours before overtime (0–8)", "연장 전 기본시간 (0~8)", "残業までの時間 (0〜8)")}
          max={8}
          value={s.regularLimit}
          change={(regularLimit) => set({ ...s, regularLimit })}
        />
        <Amount
          label={t("Contract h/week, 4-week avg (0–40)", "4주 평균 주 소정시간 (0~40)", "週所定時間の4週平均 (0〜40)")}
          max={40}
          value={s.scheduled}
          change={(scheduled) => set({ ...s, scheduled })}
        />
      </div>
      <Check
        label={t(
          "Apply night and overtime premiums (generally 5+ employees)",
          "야간·연장 가산 적용 (통상 상시 5인 이상)",
          "深夜・残業割増を適用 (原則常時5人以上)",
        )}
        checked={s.premiums}
        change={(premiums) => set({ ...s, premiums })}
      />
      <Check
        label={t(
          "Employed all week and attended all scheduled days",
          "한 주간 재직 및 소정근로일 개근",
          "1週間在籍し所定労働日を皆勤",
        )}
        checked={s.attended}
        change={(attended) => set({ ...s, attended })}
      />
      <Results
        locale={locale}
        error={t(
          "Check hours, rates and break placement within the shift.",
          "근무시간·시급과 휴게가 근무 중인지 확인하세요.",
          "時給、勤務時間と休憩の位置を確認してください。",
        )}
        rows={
          r && [
            [t("Gross per shift (₩)", "1회 세전 급여 (원)", "1勤務の総額 (₩)"), r.shift],
            [t("Paid hours", "유급 시간", "実働時間"), r.hours],
            [t("Base pay", "기본급", "基本給"), r.base],
            [t("Night hours", "야간 시간", "深夜時間"), r.night],
            [t("Night premium", "야간 가산액", "深夜割増"), r.nightPay],
            [t("Overtime hours", "연장 시간", "残業時間"), r.overtime],
            [t("Overtime premium", "연장 가산액", "残業割増"), r.extraPay],
            [t("Separate weekly rest pay (₩)", "별도 주휴수당 (주 1회, 원)", "別途の週休手当 (週1回、₩)"), r.weekly],
          ]
        }
      />
      <Note>
        <span>
          <a href="https://1350.moel.go.kr/rtmview.do?id=1000305969">
            {t("Korean labour ministry · premiums", "고용노동부 가산수당 안내", "韓国雇用労働部・割増")}
          </a>{" "}
          ·{" "}
          <a href="https://1350.moel.go.kr/rtmview.do?id=1000058972">
            {t("Weekly rest pay", "주휴수당 안내", "週休手当")}
          </a>
        </span>
      </Note>
    </div>
  );
}
