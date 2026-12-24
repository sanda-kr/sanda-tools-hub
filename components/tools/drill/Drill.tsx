"use client";

import { useEffect, useReducer, useState } from "react";
import { ChevronUp, Pause, Play, Snowflake, Zap } from "lucide-react";
import {
  CENTER,
  FINISH,
  MAX_LEVEL,
  TICK_MS,
  explore,
  initial,
  parts,
  play,
  price,
  speed,
  stageAt,
} from "@/lib/calc/drill";
import type { Locale } from "@/lib/site";
import { DrillShaft } from "./DrillShaft";
import { ink } from "./theme";
import styles from "./Drill.module.css";

const labels = {
  en: {
    stages: [
      "Crust",
      "Bedrock",
      "Upper mantle",
      "Deep magma",
      "Outer core",
      "Inner core",
      "Antipode mantle",
      "Antipode",
    ],
    layers: ["Crust", "Mantle", "Liquid outer core", "Solid inner core"],
    depth: "Depth",
    heat: "Rig heat",
    hot: "Overheated · ½ speed",
    ore: "Ore mined",
    credits: "Credits",
    temp: "Temperature",
    pressure: "Pressure",
    start: "Start auto-drill",
    pause: "Pause",
    resume: "Resume",
    replay: "Play again",
    boost: "OVERDRIVE",
    vent: "Coolant vent",
    upgrade: "Upgrade",
    drill: "Drill",
    engine: "Engine",
    cooler: "Cooler",
    perks: ["More ore", "More speed", "Less heat"],
    won: "Breakthrough!",
    center: "Center",
    goal: "Antipode",
    explorer: "Earth depth explorer",
    surface: "Nearest surface",
    sample: "Game readings",
    stage: "Game stage",
    time: "Time",
    hint: "Slide along the tunnel to see which layer you would cross. Your drill stays put.",
  },
  ko: {
    stages: ["지각", "기반암", "상부 맨틀", "심부 마그마", "외핵", "내핵", "반대편 맨틀", "대척점"],
    layers: ["지각", "맨틀", "액체 외핵", "고체 내핵"],
    depth: "굴착 깊이",
    heat: "장비 열",
    hot: "과열 · 속도 절반",
    ore: "채굴 광석",
    credits: "크레딧",
    temp: "온도",
    pressure: "압력",
    start: "자동 굴착 시작",
    pause: "일시 정지",
    resume: "계속 굴착",
    replay: "다시 도전",
    boost: "오버드라이브",
    vent: "냉각수 분사",
    upgrade: "장비 강화",
    drill: "드릴",
    engine: "엔진",
    cooler: "쿨러",
    perks: ["채굴량 증가", "속도 증가", "발열 감소"],
    won: "지구 관통 성공!",
    center: "지구 중심",
    goal: "대척점",
    explorer: "지구 깊이 탐색기",
    surface: "가까운 지표까지",
    sample: "게임 수치",
    stage: "게임 구간",
    time: "시간",
    hint: "슬라이더로 터널을 따라가며 실제 지구의 층을 살펴보세요. 굴착 위치는 바뀌지 않아요.",
  },
  ja: {
    stages: ["地殻", "岩盤", "上部マントル", "深部マグマ", "外核", "内核", "反対側のマントル", "対蹠点"],
    layers: ["地殻", "マントル", "液体の外核", "固体の内核"],
    depth: "掘削距離",
    heat: "機体の熱",
    hot: "過熱・速度半減",
    ore: "採掘した鉱石",
    credits: "クレジット",
    temp: "温度",
    pressure: "圧力",
    start: "自動掘削を開始",
    pause: "一時停止",
    resume: "再開",
    replay: "もう一度",
    boost: "オーバードライブ",
    vent: "冷却水噴射",
    upgrade: "装備強化",
    drill: "ドリル",
    engine: "エンジン",
    cooler: "クーラー",
    perks: ["採掘量アップ", "速度アップ", "発熱を抑制"],
    won: "地球貫通！",
    center: "地球の中心",
    goal: "対蹠点",
    explorer: "地球の深さを探る",
    surface: "近い方の地表まで",
    sample: "ゲーム内の値",
    stage: "ゲーム区間",
    time: "時間",
    hint: "スライダーでトンネルに沿って地球の層を調べられます。ドリルの位置は変わりません。",
  },
};

const number = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 });
const lengthText = (m: number) =>
  m < 1000 ? Math.floor(m) + " m" : number.format(Math.floor(m / 100) / 10) + " km";

function Explorer({ locale }: { locale: Locale }) {
  const l = labels[locale];
  const [km, inspect] = useState(CENTER / 1000);
  const point = explore(km * 1000);
  const stage = stageAt(km * 1000);
  return (
    <div className="panel">
      <label className="panel-title" htmlFor="earth-distance">
        {l.explorer}
      </label>
      <p className={styles.hint}>{l.hint}</p>
      <div className={styles.probe}>
        <svg width="104" height="104" viewBox="-55 -55 110 110" aria-hidden="true">
          <circle r="51" fill={ink.crust} />
          <circle r="48" fill={ink.mantle} />
          <circle r="27" fill={ink.outer} />
          <circle r="10" fill={ink.inner} />
          <path d="M-51 0H51" stroke={ink.axis} strokeWidth="2" strokeDasharray="3 2" />
          <circle
            cx={((km * 1000) / CENTER) * 50 - 50}
            r="4"
            stroke={ink.outline}
            strokeWidth="2"
            fill="white"
          />
        </svg>
        <div>
          <strong>
            {lengthText(km * 1000)} · {l.layers[point.layer]}
          </strong>
          <div>
            {l.surface} {lengthText(point.depth)}
          </div>
          <div>
            {l.stage} {stage + 1} · {l.stages[stage]}
          </div>
          <div>
            {l.sample} · {number.format(point.temperature)} °C / {point.pressure} GPa
          </div>
        </div>
      </div>
      <input
        id="earth-distance"
        className={styles.range}
        type="range"
        min="0"
        max={FINISH / 1000}
        value={km}
        aria-valuetext={lengthText(km * 1000) + " · " + l.layers[point.layer]}
        onChange={(e) => inspect(e.target.valueAsNumber)}
      />
      <div className={styles.scale}>
        <span>0 m</span>
        <span>{l.center}</span>
        <span>12,742 km</span>
      </div>
    </div>
  );
}

export default function Drill({ locale }: { locale: Locale }) {
  const l = labels[locale];
  const [rig, dispatch] = useReducer(play, initial);
  useEffect(() => {
    if (!rig.running) return;
    const timer = window.setInterval(() => dispatch("tick"), TICK_MS);
    return () => window.clearInterval(timer);
  }, [rig.running]);
  const stage = stageAt(rig.distance);
  const point = explore(rig.distance);
  const done = rig.distance === FINISH;
  const overheated = rig.heat >= 90;
  const stats = [
    [l.temp, number.format(point.temperature) + " °C"],
    [l.pressure, point.pressure + " GPa"],
    [l.ore, number.format(rig.ore)],
    [l.credits, number.format(rig.credits) + " Cr"],
  ];
  return (
    <>
      <div
        className={styles.console}
        data-rig=""
        data-distance={rig.distance}
        data-heat={rig.heat}
        data-credits={rig.credits}
      >
        <div className={styles.top}>
          <strong role="status">{done ? l.won : "0" + (stage + 1) + " / 08 · " + l.stages[stage]}</strong>
          <span>
            {l.time} {(rig.ticks / 10).toFixed(1)} s
          </span>
        </div>
        <div className={styles.screen}>
          <DrillShaft rig={rig} stage={stage} />
          <div className={styles.telemetry}>
            <div>
              {l.depth} · {rig.running ? lengthText(speed(rig)) : "0 m"}/s
            </div>
            <strong className={styles.depth}>{lengthText(rig.distance)}</strong>
            <dl>
              {stats.map(([key, value]) => (
                <div key={key}>
                  <dt>{key}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div className={styles.track}>
          <div style={{ width: (rig.distance / FINISH) * 100 + "%" }} />
        </div>
        <div className={styles.scale}>
          <span>0 m</span>
          <span>{l.center} · 6,371 km</span>
          <span>{l.goal}</span>
        </div>
        <div className={styles.heat} data-hot={overheated}>
          {overheated ? l.hot : l.heat}
          <div className={styles.track}>
            <div style={{ width: rig.heat + "%" }} />
          </div>
          {Math.floor(rig.heat)}%
        </div>
        <div className={styles.controls}>
          <button data-action="toggle" onClick={() => dispatch(done ? "replay" : "toggle")}>
            {rig.running ? <Pause size={17} /> : <Play size={17} />}
            {done ? l.replay : rig.running ? l.pause : rig.ticks ? l.resume : l.start}
          </button>
          <button
            data-action="boost"
            disabled={!rig.running || !!rig.boost || overheated}
            onClick={() => dispatch("boost")}
          >
            <Zap size={17} />
            {l.boost} {rig.boost ? (rig.boost / 10).toFixed(1) + "\u00a0s" : "×3"}
          </button>
          <button
            data-action="vent"
            disabled={!rig.running || !!rig.vent || !rig.heat}
            onClick={() => dispatch("vent")}
          >
            <Snowflake size={17} />
            {l.vent} {rig.vent ? (rig.vent / 10).toFixed(1) + "\u00a0s" : ""}
          </button>
        </div>
        <h2>{l.upgrade}</h2>
        <div className={styles.upgrades}>
          {parts.map((part, i) => (
            <button
              key={part}
              data-action={part}
              data-level={rig[part]}
              disabled={done || rig[part] >= MAX_LEVEL || rig.credits < price(rig[part])}
              onClick={() => dispatch(part)}
            >
              <span>
                {l[part]} · Lv {rig[part]}
              </span>
              <small>{l.perks[i]}</small>
              <strong>
                <ChevronUp size={15} />
                {rig[part] === MAX_LEVEL ? "MAX" : price(rig[part]) + " Cr"}
              </strong>
            </button>
          ))}
        </div>
      </div>
      <Explorer locale={locale} />
    </>
  );
}
