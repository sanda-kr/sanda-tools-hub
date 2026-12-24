"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import { demoTone, parseWav, encodeWav, trimWav, maxBytes, type PCM } from "@/lib/calc/wav";
import { labels, type Props } from "./controls";
import { Slider } from "./Slider";
import { Field, Note } from "../form";
import s from "./Studio.module.css";

function peaks(pcm: PCM) {
  const data = new Float32Array(800);
  for (let i = 0; i < pcm.samples.length; i++) {
    const x = Math.floor((i * data.length) / pcm.samples.length);
    data[x] = Math.max(data[x], Math.abs(pcm.samples[i]) / 32768);
  }
  return data;
}

export default function Wav({ locale }: Props) {
  const t = labels(locale);
  const [pcm, load] = useState(demoTone);
  const [name, rename] = useState("");
  const frames = pcm.samples.length / pcm.channels;
  const [start, setStart] = useState(0),
    [end, setEnd] = useState(frames);
  const [fadeIn, attack] = useState(0),
    [fadeOut, release] = useState(0);
  const [gain, volume] = useState(0),
    [speed, rate] = useState(1);
  const [playing, play] = useState(false),
    [error, fail] = useState("");
  const [busy, setBusy] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const movingStart = useRef(false);
  const audio = useRef<AudioContext | null>(null);
  const source = useRef<AudioBufferSourceNode | null>(null);
  const data = useMemo(() => peaks(pcm), [pcm]);
  const seconds = (f: number) => (f / pcm.rate).toFixed(4) + " s";
  const format = t(
    "16-bit PCM WAV · mono/stereo · 8–96 kHz · ≤32 MiB",
    "16비트 PCM WAV · 모노/스테레오 · 8~96 kHz · 최대 32 MiB",
    "16ビットPCM WAV・モノ/ステレオ・8〜96 kHz・最大32 MiB",
  );
  function stop() {
    if (source.current) {
      source.current.onended = null;
      source.current.stop();
      source.current = null;
    }
    play(false);
  }
  useEffect(
    () => () => {
      if (source.current) source.current.onended = null;
      void audio.current?.close();
    },
    [],
  );
  useEffect(() => {
    const ctx = canvas.current?.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#11282f";
    ctx.fillRect(0, 0, 800, 220);
    const left = (start / frames) * 800,
      right = (end / frames) * 800;
    ctx.fillStyle = "#1a4350";
    ctx.fillRect(left, 0, right - left, 220);
    const scale = 100 / Math.max(0.01, Math.max(...data));
    data.forEach((peak, x) => {
      ctx.fillStyle = x >= left && x < right ? "#73f5d2" : "#7e909e";
      ctx.fillRect(x, 110 - peak * scale, 1, Math.max(1, peak * scale * 2));
    });
    ctx.fillStyle = "#ffbd61";
    for (const x of [left, right]) ctx.fillRect(Math.min(794, x), 0, 6, 220);
  }, [data, start, end, frames]);
  function replace(next: PCM, title: string) {
    stop();
    load(next);
    rename(title);
    setStart(0);
    setEnd(next.samples.length / next.channels);
    attack(0);
    release(0);
    volume(0);
    rate(1);
    fail("");
  }
  async function open(file: File) {
    setBusy(true);
    stop();
    try {
      if (file.size > maxBytes) throw new Error();
      replace(parseWav(await file.arrayBuffer()), file.name);
    } catch {
      fail(
        t(
          "Could not load. Current clip unchanged.",
          "파일을 열 수 없어 기존 오디오를 유지했어요.",
          "読み込めなかったため元の音声を保持しています。",
        ) +
          " " +
          format,
      );
    } finally {
      setBusy(false);
    }
  }
  const render = () => trimWav(pcm, { start, end, fadeIn, fadeOut, gain });
  async function preview() {
    if (playing) {
      stop();
      return;
    }
    try {
      const ctx = (audio.current ??= new AudioContext());
      const node = ctx.createBufferSource();
      const clip = render();
      const buf = ctx.createBuffer(clip.channels, end - start, clip.rate);
      for (let c = 0; c < clip.channels; c++) {
        const channel = buf.getChannelData(c);
        for (let i = 0; i < channel.length; i++) channel[i] = clip.samples[i * clip.channels + c] / 32768;
      }
      node.buffer = buf;
      node.playbackRate.value = speed;
      node.connect(ctx.destination);
      source.current = node;
      node.onended = () => {
        source.current = null;
        play(false);
      };
      play(true);
      node.start();
      await ctx.resume();
    } catch {
      stop();
      fail(
        t(
          "Preview unavailable. You can still download.",
          "미리 듣기가 지원되지 않아도 저장할 수 있어요.",
          "試聴できない場合も保存できます。",
        ),
      );
    }
  }
  function download() {
    const url = URL.createObjectURL(new Blob([encodeWav(render())], { type: "audio/wav" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "trimmed.wav";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  }
  function pick(x: number, begin: boolean) {
    const rect = canvas.current!.getBoundingClientRect();
    const f = Math.round(Math.max(0, Math.min(1, (x - rect.left) / rect.width)) * frames);
    if (begin) movingStart.current = f < (start + end) / 2;
    if (movingStart.current) setStart(Math.min(f, end - 1));
    else setEnd(Math.max(f, start + 1));
    stop();
  }
  return (
    <div className="panel">
      <div className={"local-tool " + s.deck} onChangeCapture={stop}>
        <Field label={t("Open local WAV", "기기에서 WAV 열기", "端末のWAVを開く")} hint={format}>
          <input
            className={"input " + s.file}
            type="file"
            disabled={busy}
            accept=".wav,audio/wav"
            onChange={(e) => {
              const file = e.target.files?.[0];
              e.target.value = "";
              if (file) void open(file);
            }}
          />
        </Field>
        <div className="row">
          <button className="btn btn-ghost" disabled={busy} onClick={() => replace(demoTone(), "")}>
            {t("Load demo tone", "데모 음 불러오기", "デモ音を読み込む")}
          </button>
          <small>
            {name || t("Test tone", "테스트 음", "テスト音")} · {pcm.rate} Hz · {pcm.channels} ch
          </small>
        </div>
        {error && <p role="alert">{error}</p>}
        <div className={s.monitor}>
          <div className={s.strip}>
            <b>{t("Selection", "선택 구간", "選択範囲")}</b>
            <output>{seconds(end - start)}</output>
          </div>
          <canvas
            ref={canvas}
            width={800}
            height={220}
            className={s.wave}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              pick(e.clientX, true);
            }}
            onPointerMove={(e) => {
              if (e.currentTarget.hasPointerCapture(e.pointerId)) pick(e.clientX, false);
            }}
            aria-label={t("Audio waveform", "오디오 파형", "音声波形")}
          />
          <small>
            {t(
              "Tap to move the nearest edge.",
              "파형을 누르면 가까운 경계가 이동해요.",
              "タップすると近い方の端が移動します。",
            )}
          </small>
        </div>
        <div className="fields">
          <Slider
            label={t("Start", "시작", "開始") + " · " + seconds(start)}
            min={0}
            max={frames}
            value={start}
            onChange={(n) => setStart(Math.min(n, end - 1))}
          />
          <Slider
            label={t("End", "끝", "終了") + " · " + seconds(end)}
            min={0}
            max={frames}
            value={end}
            onChange={(n) => setEnd(Math.max(n, start + 1))}
          />
          <Slider
            label={t("Fade in", "페이드 인", "フェードイン") + " · " + fadeIn + " ms"}
            min={0}
            max={3000}
            step={10}
            value={fadeIn}
            onChange={attack}
          />
          <Slider
            label={t("Fade out", "페이드 아웃", "フェードアウト") + " · " + fadeOut + " ms"}
            min={0}
            max={3000}
            step={10}
            value={fadeOut}
            onChange={release}
          />
          <Slider
            label={t("Gain", "게인", "ゲイン") + " · " + gain + " dB"}
            min={-24}
            max={12}
            value={gain}
            onChange={volume}
          />
          <Slider
            label={t("Preview speed", "미리 듣기 속도", "試聴速度") + " · " + speed + "×"}
            min={0.5}
            max={2}
            step={0.25}
            value={speed}
            onChange={rate}
          />
        </div>
        <div className="row">
          <button className="btn" disabled={busy} onClick={preview}>
            {playing ? t("Stop", "정지", "停止") : t("Play preview", "미리 듣기", "試聴")}
          </button>
          <button className="btn btn-ghost" disabled={busy} onClick={download}>
            {t("Download WAV", "WAV 저장", "WAVを保存")}
          </button>
        </div>
        <Note>
          {t(
            "Speed only affects preview. High gain can clip peaks.",
            "속도는 미리 듣기에만 적용돼요. 게인이 높으면 소리가 찌그러질 수 있어요.",
            "速度は試聴専用です。ゲインを上げすぎると音が歪むことがあります。",
          )}
        </Note>
      </div>
    </div>
  );
}
