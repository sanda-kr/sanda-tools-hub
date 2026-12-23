"use client";

import { useEffect, useState } from "react";
import { activities, week, type Activity, type Entry } from "@/lib/calc/mood";
import { fmtDate, fmtNum } from "@/lib/format";
import { Check, labels, type Props } from "./controls";
import { useToday } from "./local";

const key = "sanda-tools-hub.mood.v1";

export default function Mood({ locale }: Props) {
  const t = labels(locale);
  const today = useToday();
  const [entries, setEntries] = useState<Entry[]>([]);
  const [chosen, setChosen] = useState("");
  const [mood, setMood] = useState(3);
  const [energy, setEnergy] = useState(3);
  const [tags, setTags] = useState<Activity[]>([]);
  const [memoryOnly, setMemoryOnly] = useState(false);
  const [saved, setSaved] = useState(false);
  const day = chosen || today;
  const names = {
    walk: t("Walk", "산책", "散歩"),
    exercise: t("Exercise", "운동", "運動"),
    sleep: t("Restful sleep", "숙면", "快眠"),
    friends: t("Friends", "친구 만남", "友人と会う"),
    reading: t("Reading", "독서", "読書"),
    work: t("Overtime", "야근", "残業"),
  };
  const moodLabel = t("Mood", "기분", "気分");
  const energyLabel = t("Energy", "에너지", "エネルギー");
  const selectDay = (date: string, rows: Entry[]) => {
    const e = rows.find((row) => row.day === date);
    setChosen(date);
    setMood(e?.mood ?? 3);
    setEnergy(e?.energy ?? 3);
    setTags(e?.tags ?? []);
    setSaved(false);
  };
  useEffect(() => {
    if (!today) return;
    let rows: Entry[] = [];
    try {
      rows = week(JSON.parse(sessionStorage.getItem(key) ?? "[]"), today).log;
      if (rows.length) sessionStorage.setItem(key, JSON.stringify(rows));
      else sessionStorage.removeItem(key);
    } catch {
      setMemoryOnly(true);
    }
    setEntries(rows);
    selectDay(today, rows);
  }, [today]);
  const summary = today ? week(entries, today) : null;
  const commit = (rows: Entry[]) => {
    setEntries(rows);
    try {
      if (rows.length) sessionStorage.setItem(key, JSON.stringify(rows));
      else sessionStorage.removeItem(key);
    } catch {
      setMemoryOnly(true);
    }
  };
  const scale = (label: string, value: number, set: (n: number) => void) => (
    <fieldset className="routine">
      <legend>
        {label} · {value}/5
      </legend>
      <div className="score-buttons">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            className="chip"
            aria-pressed={n === value}
            onClick={() => {
              set(n);
              setSaved(false);
            }}
          >
            {n}
          </button>
        ))}
      </div>
    </fieldset>
  );
  return (
    <div className="panel">
      <div className="local-tool mood-tool">
        <h2>{day && fmtDate(locale, day)}</h2>
        <div className="fields">
          <div className="rows">
            {scale(moodLabel, mood, setMood)}
            {scale(energyLabel, energy, setEnergy)}
            <span>{t("1 low, 3 neutral, 5 high", "1 낮음, 3 보통, 5 높음", "1 低い、3 普通、5 高い")}</span>
          </div>
          <div>
            <div
              className="mood-map"
              role="img"
              aria-label={moodLabel + " " + mood + ", " + energyLabel + " " + energy}
            >
              {[
                t("Tense", "긴장", "緊張"),
                t("Lively", "활기", "活気"),
                t("Low", "침체", "低調"),
                t("Calm", "평온", "穏やか"),
              ].map((label) => (
                <span key={label}>{label}</span>
              ))}
              <i style={{ left: 10 + (mood - 1) * 20 + "%", bottom: 16 + (energy - 1) * 17 + "%" }} />
            </div>
            <small>
              {moodLabel} → · {energyLabel} ↑
            </small>
          </div>
        </div>
        <fieldset className="routine">
          <legend>{t("Activities that day", "그날의 활동", "その日の活動")}</legend>
          <div className="row">
            {activities.map((tag) => (
              <Check
                key={tag}
                label={names[tag]}
                checked={tags.includes(tag)}
                change={(on) => {
                  setTags(on ? [...tags, tag] : tags.filter((x) => x !== tag));
                  setSaved(false);
                }}
              />
            ))}
          </div>
        </fieldset>
        <div className="row">
          <button
            className="btn"
            disabled={!summary}
            onClick={() => {
              commit(week([...entries, { day, mood, energy, tags }], today).log);
              setSaved(true);
            }}
          >
            {t("Save check-in", "기록 저장", "記録を保存")}
          </button>
          {entries.some((e) => e.day === day) && (
            <button
              className="btn btn-ghost"
              onClick={() => {
                commit(entries.filter((e) => e.day !== day));
                selectDay(day, []);
              }}
            >
              {t("Delete this day", "이 날짜 삭제", "この日を削除")}
            </button>
          )}
          {saved && <span role="status">{t("Saved", "저장했어요", "保存しました")}</span>}
        </div>
        <small>
          {memoryOnly
            ? t(
                "Tab storage unavailable. Reloading clears new entries.",
                "세션 저장이 막혀 새로고침하면 새 기록이 사라져요.",
                "セッション保存が使えません。再読み込みで新しい記録が消えます。",
              )
            : t(
                "Stored in this tab’s session only. Select a date below to edit.",
                "이 탭의 세션에만 저장해요. 아래 날짜를 골라 수정하세요.",
                "このタブのセッション内だけに保存します。下の日付から編集できます。",
              )}
        </small>
        <h2>
          {t("Last 7 days", "최근 7일", "直近7日間")} · {moodLabel} / {energyLabel}
        </h2>
        {summary && (
          <>
            <div className="week-log">
              {summary.days.map((d) => {
                const row = entries.find((e) => e.day === d);
                return (
                  <button key={d} aria-pressed={day === d} onClick={() => selectDay(d, entries)}>
                    {d.slice(5).replace("-", "/")}
                    <b>{row ? row.mood + " / " + row.energy : "—"}</b>
                  </button>
                );
              })}
            </div>
            {summary.mood !== null && summary.energy !== null && (
              <>
                <b>
                  {t("Daily averages", "일평균", "1日平均")} ({entries.length}/7) · {moodLabel}{" "}
                  {fmtNum(locale, summary.mood, 2)} / {energyLabel} {fmtNum(locale, summary.energy, 2)}
                </b>
                {summary.comparisons.length > 0 && (
                  <div className="rows">
                    <h2>
                      {t(
                        "Average mood with / without activity",
                        "활동한 날 / 안 한 날 평균 기분",
                        "活動あり／なしの平均気分",
                      )}
                    </h2>
                    {summary.comparisons.map((c) => (
                      <div key={c.tag}>
                        {names[c.tag]} ({c.count}/{entries.length}) · {fmtNum(locale, c.withMean, 2)} /{" "}
                        {c.withoutMean === null ? "—" : fmtNum(locale, c.withoutMean, 2)}
                      </div>
                    ))}
                    <small>
                      {t(
                        "A dash means no comparison days. Patterns cannot show cause.",
                        "비교할 날이 없으면 —로 표시해요. 인과관계는 알 수 없어요.",
                        "比較する日がない場合は—です。因果関係はわかりません。",
                      )}
                    </small>
                  </div>
                )}
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
