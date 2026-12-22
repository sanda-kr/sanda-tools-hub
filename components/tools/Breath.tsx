"use client";
import { useRef, useEffect, useState } from "react";
import { breathPhase, patterns } from "@/lib/calc/breath";
import { labels, Choice, Check, type Props } from "./controls";
export default function Breath({ locale }: Props) {
  const t = labels(locale);
  const [mode, setMode] = useState<keyof typeof patterns>("box");
  const [running, run] = useState(false);
  const [sound, setSound] = useState(false);
  const [failed, fail] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const elapsed = useRef(0);
  const audio = useRef<AudioContext | null>(null);
  const current = breathPhase(mode, seconds);
  const phase = [
    t("Inhale", "들숨", "吸う"),
    t("Hold", "멈춤", "止める"),
    t("Exhale", "날숨", "吐く"),
    t("Rest", "쉬기", "休む"),
  ][current.phase];
  function enable() {
    try {
      const ctx = (audio.current ??= new AudioContext());
      void ctx
        .resume()
        .then(() => fail(false))
        .catch(() => fail(true));
    } catch {
      fail(true);
    }
  }
  useEffect(
    () => () => {
      void audio.current?.close();
      audio.current = null;
    },
    [],
  );
  useEffect(() => {
    if (!running) return;
    const origin = performance.now() - elapsed.current * 1000;
    let id: number;
    function tick() {
      elapsed.current = (performance.now() - origin) / 1000;
      setSeconds(elapsed.current);
      id = requestAnimationFrame(tick);
    }
    tick();
    return () => cancelAnimationFrame(id);
  }, [running]);
  useEffect(() => {
    const ctx = audio.current;
    if (!running || !sound || !ctx) return;
    const osc = ctx.createOscillator(),
      gain = ctx.createGain(),
      now = ctx.currentTime;
    osc.frequency.value = [528, 440, 330, 392][current.phase];
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.08, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.56);
    return () => {
      osc.disconnect();
      gain.disconnect();
    };
  }, [current.phase, current.cycle, running, sound]);
  function reset() {
    run(false);
    elapsed.current = 0;
    setSeconds(0);
  }
  return (
    <div className="panel">
      <Choice
        label={t("Pattern (seconds)", "호흡 패턴 (초)", "呼吸パターン (秒)")}
        value={mode}
        options={["box", "relax", "resonance"]}
        names={[
          t("Box", "박스", "ボックス") + " · 4–4–4–4",
          "4–7–8",
          t("Resonance", "공명", "共鳴") + " · 5.5–5.5",
        ]}
        change={(m) => {
          reset();
          setMode(m);
        }}
      />
      <div className="breath-dial">
        <span aria-hidden="true" style={{ transform: "scale(" + (0.6 + 0.4 * current.expansion) + ")" }} />
        <strong aria-live="polite">{phase}</strong>
        <b>{(Math.ceil(current.remaining * 10) / 10).toFixed(1)} s</b>
      </div>
      <div className="row">
        <button
          className="btn"
          onClick={() => {
            if (!running && sound) enable();
            run(!running);
          }}
        >
          {running
            ? t("Pause", "일시정지", "一時停止")
            : seconds
              ? t("Resume", "계속", "再開")
              : t("Start", "시작", "開始")}
        </button>
        <button className="btn btn-ghost" onClick={reset}>
          {t("Reset", "초기화", "リセット")}
        </button>
        <span>
          {t("Cycles", "완료 횟수", "完了回数")} · {current.cycle}
        </span>
      </div>
      <Check
        label={t("Chime at each phase", "단계가 바뀔 때 차임", "切り替え音")}
        checked={sound}
        change={(on) => {
          if (on) enable();
          setSound(on);
        }}
      />
      {failed && sound && (
        <p role="status">
          {t(
            "Sound unavailable. Follow the circle.",
            "소리를 사용할 수 없어 원을 따라 진행하세요.",
            "音声が使えません。円に合わせてください。",
          )}
        </p>
      )}
    </div>
  );
}
