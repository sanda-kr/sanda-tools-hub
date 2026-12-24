"use client";

import { useState, useEffect, useMemo } from "react";
import { solarDay, shadow } from "@/lib/calc/solar";
import { Field, Stat, Note } from "../form";
import { Amount, labels, Results, type Props } from "./controls";
import s from "./Studio.module.css";

const cities = [
  ["Asia/Seoul", 37.5665, 126.978, "Seoul", "서울", "ソウル"],
  ["Asia/Tokyo", 35.6762, 139.65, "Tokyo", "도쿄", "東京"],
  ["America/New_York", 40.7128, -74.006, "New York", "뉴욕", "ニューヨーク"],
  ["Europe/London", 51.5074, -0.1278, "London", "런던", "ロンドン"],
  ["Australia/Sydney", -33.8688, 151.2093, "Sydney", "시드니", "シドニー"],
  ["Europe/Paris", 48.8566, 2.3522, "Paris", "파리", "パリ"],
  ["America/Los_Angeles", 34.0522, -118.2437, "Los Angeles", "로스앤젤레스", "ロサンゼルス"],
  ["Atlantic/Reykjavik", 64.1466, -21.9426, "Reykjavík", "레이캬비크", "レイキャビク"],
] as const;

export default function Solar({ locale }: Props) {
  const t = labels(locale);
  const [city, choose] = useState(0);
  const [lat, latitude] = useState<number>(cities[0][1]);
  const [lng, longitude] = useState<number>(cities[0][2]);
  const [offset, utc] = useState(0);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("16:00");
  const [height, setHeight] = useState(1.8);
  useEffect(
    () => setDate(new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Seoul" }).format(new Date())),
    [],
  );
  const zone = city < 0 ? offset : cities[city][0];
  const day = useMemo(() => solarDay({ lat, lng }, date, zone), [date, zone, lat, lng]);
  const [h, m] = time.split(":").map(Number);
  const sun = day?.at(h * 60 + m);
  const length = sun && shadow(height, sun.altitude);
  const band = (span: readonly number[] | null) => span?.map(day!.time).join(" – ") ?? "—";
  const duration = day?.daylight ?? 0;
  return (
    <div className="panel">
      <div className={"local-tool " + s.sun}>
        <div className="fields">
          <Field label={t("Location", "장소", "場所")}>
            <select
              className="select"
              value={city}
              onChange={(e) => {
                const i = Number(e.target.value);
                choose(i);
                if (i >= 0) {
                  latitude(cities[i][1]);
                  longitude(cities[i][2]);
                } else if (day) utc(day.offset);
              }}
            >
              {cities.map(([id, , , en, ko, ja], i) => (
                <option key={id} value={i}>
                  {t(en, ko, ja)}
                </option>
              ))}
              <option value={-1}>{t("Custom coordinates", "직접 입력", "座標を入力")}</option>
            </select>
          </Field>
          <Field label={t("Date", "날짜", "日付")}>
            <input
              className="input"
              type="date"
              min="1901-01-01"
              max="2099-12-31"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </Field>
        </div>
        {city < 0 ? (
          <div className="fields">
            <Amount
              label={t("Latitude (° N)", "위도 (북위 +)", "緯度 (北緯 +)")}
              value={lat}
              change={latitude}
              min={-90}
              max={90}
            />
            <Amount
              label={t("Longitude (° E)", "경도 (동경 +)", "経度 (東経 +)")}
              value={lng}
              change={longitude}
              min={-180}
              max={180}
            />
            <Amount
              label={t("UTC offset (hours)", "UTC 시차 (시간)", "UTC時差 (時間)")}
              value={offset}
              change={utc}
              min={-12}
              max={14}
              step={0.25}
            />
          </div>
        ) : (
          <small>
            {zone} · {lat}°, {lng}°
          </small>
        )}
        <div className="fields">
          <Field label={t("Local time", "현지 시각", "現地時刻")}>
            <input className="input" type="time" value={time} onChange={(e) => setTime(e.target.value)} />
          </Field>
          <Amount
            label={t("Subject height (m)", "피사체 높이 (m)", "被写体の高さ (m)")}
            value={height}
            change={setHeight}
          />
        </div>
        {day && (
          <div className={s.horizon}>
            <div className={s.strip}>
              <b>
                {t("Sunrise", "일출", "日の出")} {day.time(day.am.crossing)}
              </b>
              <b>
                {t("Sunset", "일몰", "日の入り")} {day.time(day.pm.crossing)}
              </b>
            </div>
            <div className={s.light}>
              <span style={{ width: duration / 14.4 + "%" }} />
            </div>
            <div className={s.strip}>
              <span>
                {t("Day length", "낮 길이", "昼の長さ")} {Math.floor(duration / 60)}h {duration % 60}m
              </span>
              <span>
                {t("Solar noon", "남중", "南中")} {day.time(day.noon)}
              </span>
            </div>
          </div>
        )}
        {day && sun && height > 0 ? (
          <div className="fields" aria-live="polite">
            <Stat label={t("Altitude", "태양 고도", "太陽高度")} value={sun.altitude.toFixed(2) + "°"} />
            <Stat label={t("Azimuth", "방위각", "方位角")} value={sun.azimuth.toFixed(2) + "°"} />
            <Stat
              label={t("Shadow", "그림자 길이", "影の長さ")}
              value={length == null ? "—" : length.toFixed(3) + " m"}
            />
          </div>
        ) : (
          <Note>
            {t(
              "Check coordinates, date, local time and positive height.",
              "좌표, 날짜, 현지 시각과 0보다 큰 높이를 확인하세요.",
              "座標、日付、現地時刻、正の高さを確認してください。",
            )}
          </Note>
        )}
        {day && (
          <Results
            locale={locale}
            rows={[
              [t("Morning golden hour", "아침 골든아워", "朝のゴールデンアワー"), band(day.am.golden)],
              [t("Evening golden hour", "저녁 골든아워", "夕方のゴールデンアワー"), band(day.pm.golden)],
              [t("Morning blue hour", "아침 블루아워", "朝のブルーアワー"), band(day.am.blue)],
              [t("Evening blue hour", "저녁 블루아워", "夕方のブルーアワー"), band(day.pm.blue)],
            ]}
          />
        )}
        <Note>
          {t(
            "— means no crossing, light window or direct shadow. (+1) means next day.",
            "—는 해당 현상이나 직사광 그림자가 없을 때 표시해요. (+1)은 다음 날이에요.",
            "— は該当する時刻や直射日光の影がない場合です。(+1) は翌日です。",
          )}
        </Note>
      </div>
    </div>
  );
}
