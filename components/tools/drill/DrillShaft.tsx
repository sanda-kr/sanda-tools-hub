import { FINISH, type Rig } from "@/lib/calc/drill";
import { ink } from "./theme";
import styles from "./Drill.module.css";

export function DrillShaft({ rig, stage }: { rig: Rig; stage: number }) {
  const hot = rig.boost > 0 && rig.heat < 90;
  const frost = rig.vent > 33;
  const glow = frost ? ink.frost : hot ? ink.boost : ink.mineral[stage];
  const offset = 100 + (116 * rig.distance) / FINISH;
  return (
    <svg
      className={styles.shaft}
      viewBox="0 0 200 280"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      data-moving={rig.running}
      data-boost={hot}
    >
      <defs>
        <linearGradient id="tungsten">
          <stop stopColor={ink.steel} />
          <stop offset=".28" stopColor={ink.highlight} />
          <stop offset=".55" stopColor={ink.alloy} />
          <stop offset=".8" stopColor={ink.shadow} />
          <stop offset="1" stopColor={ink.rim} />
        </linearGradient>
        <radialGradient id="tip-light">
          <stop stopColor={glow} stopOpacity=".9" />
          <stop offset="1" stopColor={glow} stopOpacity="0" />
        </radialGradient>
        <pattern id="vein" width="200" height="100" patternUnits="userSpaceOnUse">
          <rect width="200" height="100" fill={ink.rock[stage]} />
          <path d="M0 21L51 30 109 6 164 28 200 21V66L132 55 90 84 0 48Z" fill={ink.seam} opacity=".36" />
          <path
            d="M0 80L45 88 65 76 110 93 167 69 200 80M0 21L51 30 109 6 164 28 200 21"
            fill="none"
            stroke="white"
            opacity=".24"
            strokeWidth="2"
          />
          <path
            d="M23 0L40 21 37 43 70 65M174 50L164 69 181 92"
            fill="none"
            stroke={ink.crack}
            strokeWidth="3"
            opacity=".5"
          />
          <path
            fill={ink.mineral[stage]}
            d="M34 48l6 -11 8 9 -7 13zM48 53l6 -8 3 6 -8 7zM157 22l9 -15 6 14 -9 8zM125 79l7 -11 6 9 -9 5z"
          />
          <path fill="white" opacity=".72" d="M34 48l6 -11 1 22zM157 22l9 -15 -3 22z" />
        </pattern>
      </defs>
      <rect className={styles.walls} y="-100" width="200" height="500" fill="url(#vein)" />
      <g style={{ transform: "translateY(" + offset + "px)" }} className={styles.head}>
        <path d="M66 -240H134V-6L100 30 66-6Z" fill={ink.bore} stroke={ink.wall} strokeWidth="6" />
        <rect x="93" y="-250" width="14" height="190" fill="url(#tungsten)" />
        <circle cy="21" cx="100" r={hot || frost ? 84 : 52} fill="url(#tip-light)" />
        <path d="M73-12L100 31 127-12Z" fill="url(#tungsten)" stroke={ink.outline} strokeWidth="3" />
        <path d="M77 -2L122-11M85 9L115 3M93 20L107 17" stroke={ink.thread} strokeWidth="5" />
        <path d="M71-22V-61L82-73H118L129-61V-22Z" fill={ink.body} stroke={ink.outline} strokeWidth="3" />
        <path d="M79 -60H121V-33H79Z" fill={ink.panel} />
        {[0, 1, 2].map((n) => (
          <rect key={n} x="85" y={-55 + n * 8} width="30" height="4" rx="2" fill={glow} />
        ))}
        <path d="M68 -28H132V-12H68Z" fill="url(#tungsten)" stroke={ink.outline} strokeWidth="3" />
        <path d="M76-25L82-15M92-25L98-15M108-25L114-15" stroke={ink.outline} strokeWidth="6" />
        {rig.running && (
          <g className={styles.sparks} stroke={glow} strokeWidth="3" strokeLinecap="round">
            <path d="M82 22L59 9M88 30L72 36M115 27L139 19M120 13L152-4M99 35V44" />
          </g>
        )}
      </g>
    </svg>
  );
}
