"use client";

import { useState, useEffect, useMemo } from "react";
import { clock, readSeconds, units } from "@/lib/calc/prompt";
import { Field } from "../form";
import { labels, Check, type Props } from "./controls";
import { Slider } from "./Slider";
import s from "./Studio.module.css";

export default function Prompter({ locale }: Props) {
  const t = labels(locale);
  const [text, setText] = useState(
    t(
      "Look straight into the lens.\n\nTake a breath, then tell us about the first photograph you ever took.\n\nWhere were you standing? What made you reach for the camera?",
      "렌즈를 똑바로 바라보세요.\n\n숨을 한번 고르고 처음 찍은 사진 이야기를 들려주세요.\n\n어디에 서 있었나요? 무엇을 보고 카메라를 들었나요?",
      "レンズをまっすぐ見てください。\n\nひと呼吸おいて、初めて撮った写真について聞かせてください。\n\nどこに立っていましたか？何を見てカメラを手に取りましたか？",
    ),
  );
  const [wpm, speed] = useState(locale === "en" ? 140 : 300);
  const [size, resize] = useState(32);
  const [mirror, flip] = useState(false);
  const [playing, play] = useState(false);
  const [fraction, seek] = useState(0);
  const count = useMemo(() => units(text), [text]);
  const seconds = readSeconds(count, wpm);
  function reset() {
    play(false);
    seek(0);
  }
  useEffect(() => {
    if (!playing || !seconds) return;
    let last = performance.now(),
      frame: number;
    function tick(now: number) {
      const delta = Math.max(0, now - last) / (1000 * seconds);
      last = now;
      seek((p) => Math.min(1, p + delta));
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, seconds]);
  useEffect(() => {
    if (fraction >= 1) play(false);
  }, [fraction]);
  return (
    <div className="panel">
      <div className={"local-tool " + s.deck}>
        <Field label={t("Script", "대본", "台本")}>
          <textarea
            className="input"
            rows={4}
            value={text}
            spellCheck={false}
            autoComplete="off"
            onChange={(e) => {
              reset();
              setText(e.target.value);
            }}
          />
        </Field>
        <div className="fields">
          <Slider
            label={t("Pace", "속도", "速度") + " · " + wpm + " WPM"}
            value={wpm}
            min={60}
            max={600}
            step={5}
            onChange={speed}
          />
          <Slider
            label={t("Text size", "글자 크기", "文字サイズ") + " · " + size + " px"}
            value={size}
            min={18}
            max={72}
            onChange={resize}
          />
        </div>
        <div className={s.strip}>
          <Check label={t("Mirror horizontally", "좌우 반전", "左右反転")} checked={mirror} change={flip} />
          <output>
            {t("Estimated", "예상 시간", "予想時間")} <b>{clock(seconds)}</b> · {count}{" "}
            {t("units", "단위", "単位")}
          </output>
        </div>
        <div className={s.monitor}>
          <div className={s.strip}>
            <strong className={playing ? s.live : ""}>
              {playing ? "● ON AIR" : t("Standby", "대기", "待機")}
            </strong>
            <span>
              {clock(seconds * (1 - fraction))} / {clock(seconds)}
            </span>
          </div>
          <div className={s.stage}>
            <div
              style={{
                fontSize: size,
                transform: "translateY(-" + fraction * 100 + "%) scaleX(" + (mirror ? -1 : 1) + ")",
              }}
            >
              {text.trim()}
            </div>
          </div>
          <div className={s.track}>
            <div style={{ width: fraction * 100 + "%" }} />
          </div>
        </div>
        <div className="row">
          <button
            className="btn"
            disabled={!count}
            onClick={() => {
              if (fraction === 1) seek(0);
              play(!playing);
            }}
          >
            {playing
              ? t("Pause", "일시 정지", "一時停止")
              : fraction === 1
                ? t("Replay", "다시 시작", "もう一度")
                : fraction
                  ? t("Resume", "계속", "再開")
                  : t("Start", "시작", "開始")}
          </button>
          <button className="btn btn-ghost" onClick={reset}>
            {t("Rewind", "처음으로", "先頭へ")}
          </button>
        </div>
      </div>
    </div>
  );
}
