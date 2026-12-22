"use client";
import { useState } from "react";
import { reading } from "@/lib/calc/reading";
import { Amount, Results, labels, type Props } from "./controls";

export default function Reading({ locale }: Props) {
  const t = labels(locale);
  const [pages, setPages] = useState(25);
  const [minutes, setMinutes] = useState(30);
  const [total, setTotal] = useState(350);
  const [current, setCurrent] = useState(100);
  const r = reading(pages, minutes, total, current);
  const duration = (n: number) =>
    Math.floor(n / 60) + t(" h ", "시간 ", "時間 ") + (n % 60) + t(" min", "분", "分");
  return (
    <div className="panel">
      <div className="fields">
        <Amount
          label={t("Pages this session", "이번에 읽은 쪽수", "今回読んだページ数")}
          value={pages}
          change={setPages}
          min={1}
          step={1}
        />
        <Amount
          label={t("Reading time (min)", "독서 시간 (분)", "読書時間 (分)")}
          value={minutes}
          change={setMinutes}
          min={0.1}
        />
        <Amount
          label={t("Book length (pages)", "전체 쪽수", "総ページ数")}
          value={total}
          change={setTotal}
          min={1}
          step={1}
        />
        <Amount
          label={t("Pages finished in total", "지금까지 읽은 쪽수", "累計で読んだページ数")}
          value={current}
          change={setCurrent}
          min={1}
          step={1}
        />
      </div>
      <Results
        locale={locale}
        error={t(
          "Enter positive time and pages. Session pages ≤ finished pages ≤ book length.",
          "시간과 쪽수는 양수이며 이번 쪽수 ≤ 누적 쪽수 ≤ 전체 쪽수여야 합니다.",
          "正の時間とページ数を入力し、今回 ≤ 累計 ≤ 全体にしてください。",
        )}
        rows={
          r && [
            [t("Time left", "남은 시간", "残り時間"), duration(r.eta)],
            [t("Pages per hour", "시간당 쪽수", "1時間のページ数"), r.speed],
            [t("Pages left", "남은 쪽수", "残りページ数"), r.remaining],
            [
              t("Whole book at this pace", "같은 속도로 처음부터", "同じ速度で1冊を読む時間"),
              duration(r.whole),
            ],
          ]
        }
      />
    </div>
  );
}
