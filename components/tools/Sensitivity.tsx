"use client";
import { useState } from "react";
import { sensitivity, games, type Game } from "@/lib/calc/sensitivity";
import { Amount, Choice, Results, labels, type Props } from "./controls";
export default function Sensitivity({ locale }: Props) {
  const t = labels(locale);
  const [from, setFrom] = useState<Game>("Valorant"),
    [to, setTo] = useState<Game>("CS2");
  const [dpi, setDpi] = useState(800),
    [fov, setFov] = useState(90),
    [value, setValue] = useState(0.35);
  const [unit, setUnit] = useState<"sens" | "cm" | "edpi">("sens");
  const r = sensitivity(from, to, dpi, unit, value, fov);
  const names = { sens: t("Sensitivity", "감도", "感度"), cm: "cm/360°", edpi: "eDPI" };
  const fmt = (n: number) => Number(n.toPrecision(7)).toString();
  return (
    <div className="panel">
      <div className="fields">
        <Choice label={t("From game", "원본 게임", "変換元")} options={games} value={from} change={setFrom} />
        <Choice label={t("To game", "대상 게임", "変換先")} options={games} value={to} change={setTo} />
        <Amount label="DPI" min={1} value={dpi} change={setDpi} />
        {[from, to].includes("PUBG PC") && (
          <Amount label="PUBG PC FOV (80–103)" min={80} max={103} value={fov} change={setFov} />
        )}
        <Choice
          label={t("Known value", "입력 기준", "入力の種類")}
          options={["sens", "cm", "edpi"] as const}
          names={Object.values(names)}
          value={unit}
          change={(u) => {
            setUnit(u);
            if (r) setValue(+(u === "sens" ? r.source : r[u]).toPrecision(10));
          }}
        />
        <Amount label={names[unit]} value={value} change={setValue} />
      </div>
      <Results
        locale={locale}
        error={t(
          "Use positive values. PUBG PC requires sensitivity 1–100 and FOV 80–103.",
          "양수를 입력하세요. PUBG PC는 감도 1~100, FOV 80~103 범위예요.",
          "正の値を入力してください。PUBG PCは感度1～100、FOV 80～103です。",
        )}
        rows={
          r && [
            [t("Target", "대상", "変換先") + " · " + to, fmt(r.target)],
            ["cm/360°", fmt(r.cm)],
            [t("Source", "원본", "変換元") + " · " + from, fmt(r.source)],
            [t("Source eDPI", "원본 eDPI", "変換元 eDPI"), fmt(r.edpi)],
            [t("Target eDPI", "대상 eDPI", "変換先 eDPI"), fmt(r.targetEdpi)],
          ]
        }
      />
    </div>
  );
}
