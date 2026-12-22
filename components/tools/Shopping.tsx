"use client";
import { useState } from "react";
import { TABLES, equivalents, checkout, type System } from "@/lib/calc/shopping";
import { Amount, Choice, Check, Results, labels, type Props } from "./controls";
import { Note } from "../form";

export default function Shopping({ locale }: Props) {
  const t = labels(locale);
  const names = [
    t("Men’s shoes", "남성 신발", "メンズ靴"),
    t("Women’s shoes", "여성 신발", "レディース靴"),
    t("Kids’ shoes", "아동 신발", "子供靴"),
    t("Men’s tops", "남성 상의", "メンズトップス"),
    t("Women’s tops", "여성 상의", "レディーストップス"),
    t("Men’s bottoms", "남성 하의", "メンズボトムス"),
    t("Women’s bottoms", "여성 하의", "レディースボトムス"),
  ];
  const [id, setId] = useState(TABLES[0].id);
  const [system, setSystem] = useState<System>("US");
  const [size, setSize] = useState("9");
  const table = TABLES.find((a) => a.id === id)!;
  const column = table.systems.indexOf(system);
  const options = [...new Set(table.rows.map((row) => row[column]))];
  const rows = equivalents(table, system, size);
  const measure = {
    foot: t("Shoe label", "신발 표기", "靴の表示"),
    chest: t("Chest", "가슴둘레", "胸囲"),
    bust: t("Bust", "가슴둘레", "バスト"),
    waist: t("Waist", "허리둘레", "ウエスト"),
  };
  const [price, setPrice] = useState(100);
  const [vat, setVat] = useState(10);
  const [tip, setTip] = useState(15);
  const [included, setIncluded] = useState(false);
  const r = checkout(price, vat, tip, included);
  return (
    <>
      <div className="panel">
        <div className="fields">
          <Choice
            label={t("Item", "품목", "種類")}
            options={TABLES.map((a) => a.id)}
            names={names}
            value={id}
            change={(next) => {
              setId(next);
              setSize(TABLES.find((a) => a.id === next)!.rows[0][column]);
            }}
          />
          <Choice
            label={t("From", "기준 국가·단위", "元の規格")}
            options={table.systems}
            value={system}
            change={(next) => {
              setSystem(next);
              setSize(rows[0][table.systems.indexOf(next)]);
            }}
          />
          <Choice label={t("Size", "사이즈", "サイズ")} value={size} options={options} change={setSize} />
        </div>
        {rows.map((row) => (
          <Results
            key={row[0]}
            locale={locale}
            rows={table.systems.map((s, i) => [s === "CM" ? measure[table.measure] + " (cm)" : s, row[i]])}
          />
        ))}
        <Note>
          {t(
            "Approximate only. Check the brand chart before ordering.",
            "참고용입니다. 주문 전 브랜드 표를 확인하세요.",
            "目安です。購入前にブランドの表をご確認ください。",
          )}
        </Note>
      </div>
      <div className="panel">
        <h2 className="panel-title">{t("Travel bill", "여행 경비", "旅行中の会計")}</h2>
        <div className="fields">
          <Amount label={t("Price", "표시 가격", "表示価格")} value={price} change={setPrice} />
          <Amount label="VAT (%)" value={vat} change={setVat} />
          <Amount label={t("Tip (%)", "팁 (%)", "チップ (%)")} value={tip} change={setTip} />
        </div>
        <Check
          label={t("Price includes VAT", "부가세 포함 가격", "税込価格")}
          checked={included}
          change={setIncluded}
        />
        <Results
          locale={locale}
          rows={
            r && [
              [t("Total", "합계", "合計"), r.total],
              [t("Before VAT", "세전", "税抜"), r.net],
              ["VAT", r.tax],
              [t("Tip", "팁", "チップ"), r.gratuity],
            ]
          }
        />
      </div>
    </>
  );
}
