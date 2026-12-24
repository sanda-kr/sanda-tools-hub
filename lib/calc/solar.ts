// NOAA equations adapted from SANDA SunArc d5b5691 (src/core/astronomy.ts).
export const MS_HOUR = 3600000;
export const MS_DAY = 86400000;
const RAD = Math.PI / 180;
const sin = (d: number) => Math.sin(d * RAD);
const cos = (d: number) => Math.cos(d * RAD);
const tan = (d: number) => Math.tan(d * RAD);
const deg = (r: number) => r / RAD;
const clamp = (x: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, x));
export const norm360 = (x: number) => ((x % 360) + 360) % 360;
const norm180 = (x: number) => norm360(x + 180) - 180;

export type Coords = { lat: number; lng: number };
export type Horizontal = { altitude: number; azimuth: number };

export function julianDay(ms: number) {
  return ms / MS_DAY + 2440587.5;
}
function centuries(ms: number) {
  return (julianDay(ms) - 2451545) / 36525;
}

/** Apparent solar coordinates. eqTime is in minutes. */
export function sunCoords(ms: number) {
  const T = centuries(ms);
  const L0 = norm360(280.46646 + T * (36000.76983 + T * 0.0003032));
  const M = 357.52911 + T * (35999.05029 - 0.0001537 * T);
  const e = 0.016708634 - T * (0.000042037 + 0.0000001267 * T);
  const C =
    sin(M) * (1.914602 - T * (0.004817 + 0.000014 * T)) +
    sin(2 * M) * (0.019993 - 0.000101 * T) +
    sin(3 * M) * 0.000289;
  const omega = 125.04 - 1934.136 * T;
  const lambda = L0 + C - 0.00569 - 0.00478 * sin(omega);
  const eps0 = 23 + (26 + (21.448 - T * (46.815 + T * (0.00059 - T * 0.001813))) / 60) / 60;
  const eps = eps0 + 0.00256 * cos(omega);
  const declination = deg(Math.asin(sin(eps) * sin(lambda)));
  const y = tan(eps / 2) ** 2;
  const eqTime =
    4 *
    deg(
      y * sin(2 * L0) -
        2 * e * sin(M) +
        4 * e * y * sin(M) * cos(2 * L0) -
        0.5 * y * y * sin(4 * L0) -
        1.25 * e * e * sin(2 * M),
    );
  return { declination, eqTime, longitude: norm360(lambda), obliquity: eps };
}

function horizontal(hourAngle: number, declination: number, lat: number): Horizontal {
  const cosZ = clamp(sin(lat) * sin(declination) + cos(lat) * cos(declination) * cos(hourAngle), -1, 1);
  const altitude = 90 - deg(Math.acos(cosZ));
  const azimuth = norm360(
    deg(Math.atan2(sin(hourAngle), cos(hourAngle) * sin(lat) - tan(declination) * cos(lat))) + 180,
  );
  return { altitude, azimuth };
}

/** Geometric (unrefracted) solar altitude and azimuth, azimuth clockwise from true north. */
export function sunPosition(ms: number, { lat, lng }: Coords): Horizontal {
  const { declination, eqTime } = sunCoords(ms);
  const utcMinutes = (((ms / 60000) % 1440) + 1440) % 1440;
  const hourAngle = norm180((utcMinutes + eqTime + 4 * lng) / 4 - 180);
  return horizontal(hourAngle, clamp(declination, -89.999, 89.999), clamp(lat, -89.999, 89.999));
}

export type Zone = string | number; // IANA city zone or a custom UTC offset in hours
export function zoneClock(zone: Zone) {
  const fmt =
    typeof zone === "string"
      ? new Intl.DateTimeFormat("en-US", { timeZone: zone, timeZoneName: "longOffset" })
      : null;
  function offset(ms: number) {
    if (typeof zone === "number") return zone * MS_HOUR;
    const name = fmt!.formatToParts(ms).find((p) => p.type === "timeZoneName")!.value;
    if (name === "GMT") return 0;
    return (name[3] === "-" ? -1 : 1) * (Number(name.slice(4, 6)) * 60 + Number(name.slice(7, 9))) * 60000;
  }
  function instant(local: number) {
    let ms = local;
    for (let i = 0; i < 3; i++) ms = local - offset(ms);
    return ms;
  }
  function local(ms: number) {
    return ms + offset(ms);
  }
  return { instant, local, offset };
}

export function solarDay(coords: Coords, date: string, zone: Zone) {
  const base = Date.parse(date + "T00:00Z");
  if (
    !Number.isFinite(base) ||
    new Date(base).toISOString().slice(0, 10) !== date ||
    date < "1901-01-01" ||
    date > "2099-12-31" ||
    !(Math.abs(coords.lat) <= 90 && Math.abs(coords.lng) <= 180) ||
    (typeof zone === "number" && !(zone >= -12 && zone <= 14))
  )
    return null;
  const clock = zoneClock(zone);
  const midday = clock.instant(base + MS_DAY / 2);
  // Solve the meridian transit closest to civil noon, then work outward to either solar midnight.
  let noon = base + (720 - 4 * coords.lng) * 60000;
  noon += Math.round((midday - noon) / MS_DAY) * MS_DAY;
  const mean = noon;
  for (let i = 0; i < 4; i++) noon = mean - sunCoords(noon).eqTime * 60000;
  const altitude = (ms: number) => sunPosition(ms, coords).altitude;
  function side(direction: number) {
    const edge = noon + (direction * MS_DAY) / 2;
    // Clamp missing crossings to the edge, so partial bands still have a duration.
    function boundary(degrees: number) {
      if (altitude(noon) <= degrees) return noon;
      if (altitude(edge) >= degrees) return edge;
      let inside = noon,
        outside = edge;
      for (let i = 0; i < 24; i++) {
        const mid = (inside + outside) / 2;
        if (altitude(mid) > degrees) inside = mid;
        else outside = mid;
      }
      return (inside + outside) / 2;
    }
    const horizon = boundary(-0.833);
    const crossing = horizon === noon || horizon === edge ? null : horizon;
    function band(low: number, high: number) {
      const a = boundary(low),
        b = boundary(high);
      return a === b ? null : ([Math.min(a, b), Math.max(a, b)] as const);
    }
    return { horizon, crossing, golden: band(-4, 6), blue: band(-6, -4) };
  }
  const am = side(-1),
    pm = side(1);
  function time(ms: number | null) {
    if (ms === null) return "—";
    const value = clock.local(Math.round(ms / 60000) * 60000);
    const day = Math.floor((value - base) / MS_DAY);
    return (
      new Date(value).toISOString().slice(11, 16) + (day ? " (" + (day > 0 ? "+" : "") + day + ")" : "")
    );
  }
  function at(minutes: number) {
    if (!(minutes >= 0 && minutes < 1440)) return null;
    const local = base + minutes * 60000;
    const ms = clock.instant(local);
    if (clock.local(ms) !== local) return null;
    return sunPosition(ms, coords);
  }
  return {
    am,
    pm,
    noon,
    time,
    at,
    offset: clock.offset(noon) / MS_HOUR,
    daylight: Math.round((pm.horizon - am.horizon) / 60000),
  };
}
export function shadow(height: number, altitude: number) {
  return height > 0 && Number.isFinite(height) && altitude > 0 && altitude <= 90
    ? height / tan(altitude)
    : null;
}
