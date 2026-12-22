"use client";
import { useEffect, useRef, useState } from "react";
import { Hand, Play, Square, Volume2 } from "lucide-react";
import { A4_MAX, A4_MIN, BPM_MAX, BPM_MIN, TUNINGS, beatInterval, bpmFromTaps, clamp, tuningFrequencies, type TuningKey } from "@/lib/calc/tuning";
import type { Locale } from "@/lib/site";
import { Field } from "@/components/form";

const S = {
  en: {
    tones: "Reference tones", instrument: "Instrument / tuning", a4: "A4 calibration", play: "Tap a string to play its pitch for 2.5 s.",
    metronome: "Metronome", bpm: "BPM", beats: "Beats per bar", start: "Start", stop: "Stop", tap: "Tap tempo", sound: "Tip: turn off silent mode on iPhone.",
    tunings: { guitar: "Guitar · standard", guitarDropD: "Guitar · Drop D", guitarHalfDown: "Guitar · half-step down", bass: "Bass · 4-string", ukulele: "Ukulele · GCEA", violin: "Violin · GDAE" },
  },
  ko: {
    tones: "기준음", instrument: "악기·튜닝", a4: "A4 기준 주파수", play: "현을 누르면 해당 음이 2.5초 동안 울려요.",
    metronome: "메트로놈", bpm: "BPM", beats: "마디당 박자", start: "시작", stop: "정지", tap: "탭 템포", sound: "iPhone은 무음 모드를 꺼 주세요.",
    tunings: { guitar: "기타 · 표준", guitarDropD: "기타 · Drop D", guitarHalfDown: "기타 · 반음 다운", bass: "베이스 · 4현", ukulele: "우쿨렐레 · GCEA", violin: "바이올린 · GDAE" },
  },
  ja: {
    tones: "基準音", instrument: "楽器・チューニング", a4: "A4の基準周波数", play: "弦をタップすると、その音が2.5秒鳴ります。",
    metronome: "メトロノーム", bpm: "BPM", beats: "1小節の拍数", start: "開始", stop: "停止", tap: "タップテンポ", sound: "iPhoneは消音モードをオフにしてください。",
    tunings: { guitar: "ギター · 標準", guitarDropD: "ギター · Drop D", guitarHalfDown: "ギター · 半音下げ", bass: "ベース · 4弦", ukulele: "ウクレレ · GCEA", violin: "バイオリン · GDAE" },
  },
};

type Ctx = AudioContext;

export default function Tuner({ locale }: { locale: Locale }) {
  const s = S[locale];
  const ctxRef = useRef<Ctx | null>(null);
  const [tuning, setTuning] = useState<TuningKey>("guitar");
  const [a4, setA4] = useState(440);
  const [playing, setPlaying] = useState<string | null>(null);
  const [bpm, setBpm] = useState(100);
  const [beatsPerBar, setBeatsPerBar] = useState(4);
  const [running, setRunning] = useState(false);
  const [beat, setBeat] = useState(-1);
  const taps = useRef<number[]>([]);
  const timer = useRef<number | null>(null);
  const nextTime = useRef(0);
  const beatIndex = useRef(0);

  function ctx(): Ctx {
    if (!ctxRef.current) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      ctxRef.current = new AC();
    }
    if (ctxRef.current.state === "suspended") void ctxRef.current.resume();
    return ctxRef.current;
  }

  function playTone(note: string, hz: number) {
    const c = ctx();
    const t0 = c.currentTime;
    const gain = c.createGain();
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(0.35, t0 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 2.5);
    gain.connect(c.destination);
    // A fundamental plus two quiet harmonics sounds closer to a string and is easier to hear at low pitches.
    [1, 2, 3].forEach((mult, i) => {
      const osc = c.createOscillator();
      const g = c.createGain();
      osc.type = i === 0 ? "triangle" : "sine";
      osc.frequency.value = hz * mult;
      g.gain.value = [1, 0.35, 0.15][i];
      osc.connect(g).connect(gain);
      osc.start(t0);
      osc.stop(t0 + 2.6);
    });
    setPlaying(note);
    window.setTimeout(() => setPlaying(p => (p === note ? null : p)), 2500);
  }

  function click(time: number, accent: boolean) {
    const c = ctx();
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.frequency.value = accent ? 1500 : 1000;
    g.gain.setValueAtTime(accent ? 0.5 : 0.3, time);
    g.gain.exponentialRampToValueAtTime(0.0001, time + 0.05);
    osc.connect(g).connect(c.destination);
    osc.start(time);
    osc.stop(time + 0.06);
  }

  // Lookahead scheduler: audio clock timing, UI updates via timeouts.
  const settings = useRef({ bpm, beatsPerBar });
  settings.current = { bpm, beatsPerBar };
  function schedule() {
    const c = ctx();
    while (nextTime.current < c.currentTime + 0.12) {
      const i = beatIndex.current % settings.current.beatsPerBar;
      click(nextTime.current, i === 0);
      const delay = Math.max(0, (nextTime.current - c.currentTime) * 1000);
      window.setTimeout(() => setBeat(i), delay);
      nextTime.current += beatInterval(settings.current.bpm) / 1000;
      beatIndex.current++;
    }
  }
  function start() {
    const c = ctx();
    nextTime.current = c.currentTime + 0.05;
    beatIndex.current = 0;
    timer.current = window.setInterval(schedule, 25);
    setRunning(true);
  }
  function stop() {
    if (timer.current !== null) window.clearInterval(timer.current);
    timer.current = null;
    setRunning(false);
    setBeat(-1);
  }
  useEffect(() => () => { if (timer.current !== null) window.clearInterval(timer.current); void ctxRef.current?.close(); }, []);

  function tap() {
    const now = performance.now();
    taps.current = [...taps.current.filter(t => now - t < 10_000), now];
    const v = bpmFromTaps(taps.current);
    if (v) setBpm(v);
  }

  const strings = tuningFrequencies(tuning, a4);

  return (
    <>
      <section className="panel" aria-label={s.tones}>
        <h2 className="panel-title">{s.tones}</h2>
        <div className="fields">
          <Field label={s.instrument}>
            <select className="select" value={tuning} onChange={e => setTuning(e.target.value as TuningKey)}>
              {(Object.keys(TUNINGS) as TuningKey[]).map(k => <option key={k} value={k}>{s.tunings[k]}</option>)}
            </select>
          </Field>
          <Field label={`${s.a4}: ${a4} Hz`}>
            <input type="range" min={A4_MIN} max={A4_MAX} step={1} value={a4} onChange={e => setA4(clamp(Number(e.target.value), A4_MIN, A4_MAX))} />
          </Field>
        </div>
        <div className="seg" style={{ marginTop: 10 }}>
          {[415, 432, 440, 442].map(v => <button key={v} type="button" aria-pressed={a4 === v} onClick={() => setA4(v)}>{v} Hz</button>)}
        </div>
        <div className="strings" style={{ marginTop: 16 }}>
          {strings.map((str, i) => (
            <button key={`${str.note}-${i}`} type="button" className="string-btn" aria-pressed={playing === str.note} onClick={() => playTone(str.note, str.hz)}>
              <b>{str.note.replace("b", "♭")}</b><span>{str.hz.toFixed(2)} Hz</span>
            </button>
          ))}
        </div>
        <p className="note"><Volume2 size={16} aria-hidden="true" />{s.play} {s.sound}</p>
      </section>

      <section className="panel" aria-label={s.metronome}>
        <h2 className="panel-title">{s.metronome}</h2>
        <div className="row" style={{ justifyContent: "space-between", alignItems: "flex-end" }}>
          <div>
            <span className="result-label">{s.bpm}</span>
            <p className="bpm" aria-live="polite">{bpm}</p>
            <div className="beats" aria-hidden="true">{Array.from({ length: beatsPerBar }, (_, i) => <span key={i} data-on={beat === i} />)}</div>
          </div>
          <div className="row">
            <button type="button" className="btn btn-ghost" onClick={tap}><Hand size={17} aria-hidden="true" />{s.tap}</button>
            <button type="button" className="btn" onClick={running ? stop : start}>
              {running ? <Square size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}{running ? s.stop : s.start}
            </button>
          </div>
        </div>
        <div className="fields" style={{ marginTop: 16 }}>
          <Field label={`${s.bpm} (${BPM_MIN}–${BPM_MAX})`}>
            <input type="range" min={BPM_MIN} max={BPM_MAX} value={bpm} onChange={e => setBpm(Number(e.target.value))} />
          </Field>
          <div className="field">
            <span className="field-label">{s.beats}</span>
            <div className="seg">{[2, 3, 4, 6].map(n => <button key={n} type="button" aria-pressed={beatsPerBar === n} onClick={() => setBeatsPerBar(n)}>{n}</button>)}</div>
          </div>
        </div>
        <div className="seg" style={{ marginTop: 12 }}>
          {[-5, -1, 1, 5].map(d => <button key={d} type="button" onClick={() => setBpm(b => clamp(b + d, BPM_MIN, BPM_MAX))}>{d > 0 ? `+${d}` : d}</button>)}
        </div>
      </section>
    </>
  );
}
