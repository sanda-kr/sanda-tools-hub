"use client";
import { useState } from "react";
import { trip, fuelUnits } from "@/lib/calc/trip";
import { Amount, Choice, Results, labels, type Props } from "./controls";

export default function Trip({ locale }: Props) {
  const t = labels(locale);
  const [unit, setUnit] = useState<(typeof fuelUnits)[number]>("km/L");
  const [economy, setEconomy] = useState(12);
  const [km, setKm] = useState(300);
  const [gas, setGas] = useState({ en: 1.5, ko: 1700, ja: 170 }[locale]);
  const [ev, setEv] = useState(5);
  const [power, setPower] = useState({ en: 0.25, ko: 320, ja: 32 }[locale]);
  const r = trip(unit, economy, km, gas, ev, power);
  return (
    <div className="panel">
      <div className="fields">
        <Amount label={t("Distance (km)", "주행 거리 (km)", "距離 (km)")} value={km} change={setKm} />
        <Choice label={t("Fuel unit", "연비 단위", "燃費単位")} options={fuelUnits} value={unit} change={setUnit} />
        <Amount label={unit} value={economy} change={setEconomy} />
        <Amount label={t("Price per litre", "리터당 가격", "1 Lの価格")} value={gas} change={setGas} />
        <Amount label="EV (km/kWh)" value={ev} change={setEv} />
        <Amount label={t("Price per kWh", "kWh당 요금", "1 kWhの料金")} value={power} change={setPower} />
      </div>
      <Results
        locale={locale}
        rows={
          r && [
            [t("Fuel cost − EV cost", "유류비 − 충전비", "燃料費 − 充電費"), r.difference],
            [t("Fuel cost", "유류비", "燃料費"), r.fuel],
            [t("EV cost", "충전비", "充電費"), r.ev],
            ["L", r.litres],
            ["kWh", r.kwh],
            ["km/L", r.kmL],
            ["MPG (US)", r.mpg],
            ["L/100 km", r.per100],
          ]
        }
      />
    </div>
  );
}
