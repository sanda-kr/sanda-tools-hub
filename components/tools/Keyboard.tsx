"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";
import { Check, Delete, CornerDownLeft, Volume2, VolumeX } from "lucide-react";
import { switches, synthesize, typingSpeed, type SwitchId } from "@/lib/calc/keyboard";
import { LOCALES, type Locale } from "@/lib/site";
import styles from "./Keyboard.module.css";

const samples = {
  en: "soft rain taps on the window.",
  ko: "창가에 빗방울이 톡톡 떨어져요.",
  ja: "窓に雨粒がぽつぽつと落ちる。",
};
const names = {
  cream: ["크림축", "クリーミー"], blue: ["청축", "青軸"], brown: ["갈축", "茶軸"], red: ["적축", "静音赤軸"],
  black: ["흑축", "黒軸"], topre: ["무접점 45g", "静電容量式 45g"], vintage: ["타자기", "タイプライター"], glass: ["크리스탈", "クリスタル"],
};
const colors = { cream: "#ffdb98", blue: "#62b8ff", brown: "#bf845d", red: "#fd706e", black: "#33353e", topre: "#ae9bf6", vintage: "#80caaa", glass: "#b3ebff" };
const keycaps = [..."qwertyuiopasdfghjkl;zxcvbnm,./", "Backspace", " ", "Enter"];
const codes: Record<string, string> = { " ": "Space", ",": "Comma", ".": "Period", "/": "Slash", ";": "Semicolon" };

function createPlayer() {
  const context = new AudioContext({ latencyHint: "interactive" });
  const output = context.createGain();
  output.gain.value = 0;
  output.connect(context.destination);
  const cache = new Map<string, AudioBuffer>();
  return {
    volume(value: number) {
      output.gain.setTargetAtTime(value / 100, context.currentTime, .004);
    },
    play(profile: SwitchId, key: string) {
      if (context.state !== "running") void context.resume();
      const bell = profile === "vintage" && key === "Enter";
      const id = bell ? "bell" : profile;
      let buffer = cache.get(id);
      if (!buffer) {
        const data = synthesize(profile, context.sampleRate, bell);
        buffer = context.createBuffer(1, data.length, context.sampleRate);
        buffer.copyToChannel(data, 0);
        cache.set(id, buffer);
      }
      const source = context.createBufferSource();
      source.buffer = buffer;
      source.playbackRate.value = key === " " ? .77 : bell ? 1 : .98 + Math.random() * .04;
      source.connect(output);
      source.start();
    },
    close() { void context.close(); },
  };
}

export default function Keyboard({ locale }: { locale: Locale }) {
  const t = (en: string, ko: string, ja: string) => ({ en, ko, ja })[locale];
  const [profile, setProfile] = useState<SwitchId>("cream");
  const [volume, setVolume] = useState(45);
  const [muted, setMuted] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const [language, setLanguage] = useState(locale);
  const [text, setText] = useState("");
  const [count, setCount] = useState(0);
  const [start, setStart] = useState<number | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [held, setHeld] = useState<string[]>([]);
  const player = useRef<ReturnType<typeof createPlayer> | null>(null);
  const field = useRef<HTMLTextAreaElement>(null);
  const sample = samples[language];
  const complete = text === sample;
  const mismatch = [...text].findIndex((char, i) => char !== sample[i]);
  const matched = mismatch === -1 ? text.length : mismatch;
  const { wpm, cpm } = typingSpeed(text, elapsed);

  useEffect(() => () => { player.current?.close(); player.current = null; }, []);
  useEffect(() => { player.current?.volume(muted ? 0 : volume); }, [volume, muted]);
  useEffect(() => {
    if (start === null || complete) return;
    const timer = setInterval(() => setElapsed(performance.now() - start), 250);
    return () => clearInterval(timer);
  }, [start, complete]);

  function play(key: string, id = profile) {
    if (muted || !volume || unavailable) return;
    try {
      player.current ??= createPlayer();
      player.current.volume(volume);
      player.current.play(id, key);
    } catch {
      setUnavailable(true);
    }
  }

  function strike(key: string) {
    play(key);
    setCount(n => n + 1);
    setStart(prev => prev ?? performance.now());
  }

  function update(value: string) {
    setText(value);
    if (value === sample && start !== null) setElapsed(performance.now() - start);
  }

  function insert(key: string) {
    const el = field.current!;
    const from = el.selectionStart;
    const to = el.selectionEnd;
    const deleteOne = key === "Backspace" && from === to;
    const left = text.slice(0, from);
    const index = deleteOne ? Array.from(left).slice(0, -1).join("").length : from;
    el.setRangeText(key === "Backspace" ? "" : key === "Enter" ? "\n" : key, index, to, "end");
    update(el.value);
  }

  const down = useEffectEvent((e: KeyboardEvent) => {
    if (e.defaultPrevented || e.ctrlKey || e.altKey || e.metaKey || e.repeat) return;
    const editing = e.target === field.current;
    if (!editing && e.target !== document.body) {
      if (!(e.target instanceof HTMLElement && e.target.closest(".local-tool"))) return;
      if (e.target instanceof HTMLButtonElement && ["Enter", " "].includes(e.key)) return;
      if (e.target instanceof HTMLInputElement && e.key.length !== 1) return;
    }
    const key = e.key;
    if (key.length !== 1 && !["Enter", "Backspace", "Process"].includes(key)) return;
    strike(key);
    setHeld(keys => [...keys, e.code]);
    if (!editing && !e.isComposing && key !== "Process") {
      e.preventDefault();
      insert(key);
    }
  });
  useEffect(() => {
    const press = (e: KeyboardEvent) => down(e);
    const release = (e: KeyboardEvent) => setHeld(keys => keys.filter(code => code !== e.code));
    const clear = () => setHeld([]);
    window.addEventListener("keydown", press);
    window.addEventListener("keyup", release);
    window.addEventListener("blur", clear);
    return () => {
      window.removeEventListener("keydown", press);
      window.removeEventListener("keyup", release);
      window.removeEventListener("blur", clear);
    };
  }, []);

  function reset() {
    setText("");
    setCount(0);
    setStart(null);
    setElapsed(0);
  }

  return (
    <div className="panel">
      <div className={`local-tool ${styles.studio}`} onClick={e => {
        // After pointer input, Space and Enter should type instead of reactivating a button.
        if (e.detail && e.target instanceof Element) e.target.closest("button")?.blur();
      }}>
        <h2>{t("Pick a switch", "스위치 선택", "スイッチを選ぶ")}</h2>
        <div className={styles.profiles}>
          {(Object.keys(switches) as SwitchId[]).map(id => (
            <button key={id} type="button" aria-pressed={id === profile} title={switches[id].name}
              onClick={() => { setProfile(id); play("a", id); }}>
              <span style={{ backgroundColor: colors[id] }} />
              {t(switches[id].name, names[id][0], names[id][1])}
              {id === profile && <Check size={15} aria-hidden />}
            </button>
          ))}
        </div>
        <div className={styles.sound}>
          <button type="button" className="chip" aria-pressed={muted} onClick={() => setMuted(!muted)}>
            {muted ? <VolumeX size={18} aria-hidden /> : <Volume2 size={18} aria-hidden />}
            {muted ? t("Unmute", "소리 켜기", "音を出す") : t("Mute", "음소거", "消音")}
          </button>
          <input type="range" aria-label={t("Volume", "음량", "音量")} value={volume} min="0" max="100"
            onChange={e => setVolume(Number(e.target.value))} />
          <span>{volume}%</span>
        </div>
        {unavailable && <p role="status">{t("Audio unavailable in this browser.", "이 브라우저에서 소리를 재생할 수 없어요.", "このブラウザでは音を再生できません。")}</p>}
        <div className={styles.meter}>
          {[[wpm, "WPM"], [cpm, "CPM"], [count, t("Keys", "타수", "打鍵数")]].map(([value, label]) =>
            <div key={label}><strong>{value}</strong>{label}</div>)}
        </div>
        <div className={styles.actions}>
          <div className="seg">
            {LOCALES.map(l => <button key={l} type="button" aria-pressed={l === language}
              onClick={() => { if (language !== l) { setLanguage(l); reset(); } }}>{l.toUpperCase()}</button>)}
          </div>
          <button className="chip" type="button" onClick={reset}>{t("Reset", "초기화", "リセット")}</button>
        </div>
        <div>
          <label htmlFor="practice" className={styles.prompt} lang={language}>
            <span>{sample.slice(0, matched)}</span>{sample.slice(matched)}
          </label>
          <textarea id="practice" ref={field} className="input" value={text} rows={2} spellCheck={false}
            autoCorrect="off" autoCapitalize="none" autoComplete="off"
            placeholder={t("Type the sentence or freestyle", "예문을 따라 쓰거나 자유롭게 입력하세요", "例文や好きな文を入力")}
            onChange={e => {
              // Some mobile keyboards only deliver input events.
              const kind = (e.nativeEvent as InputEvent).inputType;
              if (!held.length && ["insertText", "insertCompositionText", "insertLineBreak", "deleteContentBackward"].includes(kind)) {
                strike(kind === "insertLineBreak" ? "Enter" : "");
              }
              update(e.target.value);
            }} />
          <p role="status" className={styles.feedback}>
            {complete ? t("Sentence complete!", "예문을 완성했어요!", "例文が完成しました！")
              : mismatch !== -1 ? t("Free typing", "자유 입력 중", "自由入力中")
              : `${text.length} / ${sample.length}`}
          </p>
        </div>
        <div className={styles.board}>
          {keycaps.map(key => {
            const code = codes[key] ?? (key.length === 1 ? "Key" + key.toUpperCase() : key);
            return <button type="button" key={key} data-code={code} data-down={held.includes(code)}
              aria-label={code === "Space" ? t("Space", "공백", "スペース") : key === "Backspace" ? t("Backspace", "지우기", "削除") : key.toUpperCase()}
              onClick={() => { strike(key); insert(key); }}>
              {key === "Enter" ? <CornerDownLeft size={19} /> : key === "Backspace" ? <Delete size={19} /> : key === " " ? "Space" : key.toUpperCase()}
            </button>;
          })}
        </div>
      </div>
    </div>
  );
}
