"use client";
import { useEffect, useRef, useState } from "react";
import { interval, type Routine } from "@/lib/calc/interval";
import { Amount, Check, Results, labels, type Props } from "./controls";
import { Note } from "../form";

const presets = [
  { work: 20, rest: 10, rounds: 8 },
  { work: 40, rest: 20, rounds: 10 },
  { work: 180, rest: 60, rounds: 3 },
];
function clock(seconds: number) {
  return [Math.floor(seconds / 60), seconds % 60].map((v) => String(v).padStart(2, "0")).join(":");
}

function sound(ctx: AudioContext, cue: "bell" | "beep" | "finish") {
  const tone = (frequency: number, duration: number, delay = 0) => {
    const start = ctx.currentTime + delay;
    const osc = ctx.createOscillator(),
      gain = ctx.createGain();
    osc.frequency.value = frequency;
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(0.13, start + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(gain).connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration);
  };
  if (cue === "beep") tone(760, 0.16);
  else
    for (const delay of cue === "finish" ? [0, 0.35] : [0]) {
      tone(1046, 0.8, delay);
      tone(1568, 0.5, delay);
    }
}

export default function Timer({ locale }: Props) {
  const t = labels(locale);
  const [routine, setRoutine] = useState<Routine>(presets[0]);
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const [audible, setAudible] = useState(true);
  const [blocked, setBlocked] = useState(false);
  const audio = useRef<AudioContext | null>(null);
  const origin = useRef(0);
  const frame = interval(routine, elapsed);
  const locked = running || elapsed > 0;
  const phase = {
    work: t("Work", "운동", "運動"),
    rest: t("Rest", "휴식", "休憩"),
    done: t("Finished", "완료", "終了"),
  };
  const names = [t("Tabata", "타바타", "タバタ"), "HIIT", t("Boxing", "복싱", "ボクシング")];

  useEffect(
    () => () => {
      void audio.current?.close();
    },
    [],
  );
  useEffect(() => {
    if (!running) return;
    let last = interval(routine, (performance.now() - origin.current) / 1000)!;
    const id = window.setInterval(() => {
      const seconds = (performance.now() - origin.current) / 1000;
      const now = interval(routine, seconds)!;
      setElapsed(seconds);
      if (now.phase === "done") setRunning(false);
      if (audible && audio.current) {
        if (now.phase === "done") sound(audio.current, "finish");
        else if (last.phase !== now.phase || last.round !== now.round) sound(audio.current, "bell");
        else if (now.remaining <= 3 && last.remaining !== now.remaining) sound(audio.current, "beep");
      }
      last = now;
    }, 50);
    return () => window.clearInterval(id);
  }, [running, routine, audible]);

  function start() {
    if (audible) {
      try {
        const ctx = (audio.current ??= new AudioContext());
        void ctx
          .resume()
          .then(() => setBlocked(ctx.state !== "running"))
          .catch(() => setBlocked(true));
        sound(ctx, "bell");
      } catch {
        setBlocked(true);
      }
    }
    const offset = frame?.phase === "done" ? 0 : elapsed;
    origin.current = performance.now() - offset * 1000;
    setElapsed(offset);
    setRunning(true);
  }
  return (
    <div className="panel">
      <fieldset disabled={locked} className="routine">
        <div className="seg">
          {presets.map((p, i) => (
            <button key={i} aria-pressed={p === routine} onClick={() => setRoutine(p)}>
              {names[i]} · {p.work}/{p.rest}
            </button>
          ))}
        </div>
        <div className="fields">
          <Amount
            label={t("Work (1–3600 s)", "운동 (1~3600초)", "運動 (1〜3600秒)")}
            value={routine.work}
            min={1}
            max={3600}
            step={1}
            change={(work) => setRoutine({ ...routine, work })}
          />
          <Amount
            label={t("Rest (0–3600 s)", "휴식 (0~3600초)", "休憩 (0〜3600秒)")}
            value={routine.rest}
            max={3600}
            step={1}
            change={(rest) => setRoutine({ ...routine, rest })}
          />
          <Amount
            label={t("Rounds (1–100)", "라운드 (1~100)", "ラウンド (1〜100)")}
            value={routine.rounds}
            min={1}
            max={100}
            step={1}
            change={(rounds) => setRoutine({ ...routine, rounds })}
          />
        </div>
        <Check
          label={t("Bells and countdown", "벨과 카운트다운 소리", "ベルとカウント音")}
          checked={audible}
          change={setAudible}
        />
      </fieldset>
      {frame ? (
        <div className="timer-face" data-phase={frame.phase}>
          <strong aria-live="polite">
            {phase[frame.phase]} · {frame.round} / {routine.rounds}
          </strong>
          <output role="timer" aria-live="off">
            {clock(frame.remaining)}
          </output>
          <progress
            value={Math.min(elapsed, frame.total)}
            max={frame.total}
            aria-label={t("Progress", "진행률", "進捗")}
          />
          <span>
            {t("Total left", "전체 남은 시간", "残り合計")} {clock(frame.left)}
          </span>
          <div className="seg">
            <button
              className="start"
              onClick={
                running
                  ? () => {
                      setRunning(false);
                      setElapsed((performance.now() - origin.current) / 1000);
                    }
                  : start
              }
            >
              {running
                ? t("Pause", "일시 정지", "一時停止")
                : elapsed && frame.phase !== "done"
                  ? t("Resume", "재개", "再開")
                  : t("Start", "시작", "開始")}
            </button>
            <button
              onClick={() => {
                setRunning(false);
                setElapsed(0);
              }}
            >
              {t("Reset", "초기화", "リセット")}
            </button>
          </div>
        </div>
      ) : (
        <Results locale={locale} rows={null} />
      )}
      {blocked && audible && (
        <Note>
          {t(
            "Audio unavailable. Check the visual countdown.",
            "소리를 재생할 수 없어요. 화면을 확인하세요.",
            "音声を再生できません。画面をご確認ください。",
          )}
        </Note>
      )}
      <Note>
        {t(
          "Keep this tab visible and the screen awake. Reset to edit.",
          "화면을 켜고 이 탭을 유지하세요. 초기화하면 설정을 바꿀 수 있어요.",
          "画面を点灯し、このタブを表示してください。リセットで編集できます。",
        )}
      </Note>
    </div>
  );
}
