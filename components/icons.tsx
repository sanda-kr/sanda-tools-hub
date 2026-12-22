import { Fuel, Grid3X3, ScanBarcode, TimerReset, Radar, Shirt, TriangleRight, CalendarClock, AudioLines, CalendarHeart, Luggage, Medal, Moon, PiggyBank, Pill, Timer, Users, Volume2, type LucideIcon } from "lucide-react";

export const TOOL_ICONS: Record<string, LucideIcon> = {
  "fasting-calculator": Timer,
  "pill-refill-calculator": Pill,
  "tuner-tone-metronome": AudioLines,
  "sleep-cycle-calculator": Moon,
  "cycle-window-estimator": CalendarHeart,
  "group-split-calculator": Users,
  "packing-checklist-builder": Luggage,
  "military-discharge-calculator": Medal,
  "decibel-safety-guide": Volume2,
  "monthly-budget-planner": PiggyBank,
  "fuel-ev-cost-calculator": Fuel,
  "quit-habit-savings-calculator": Grid3X3,
  "barcode-qr-generator": ScanBarcode,
  "tabata-hiit-timer": TimerReset,
  "subscription-burn-calculator": Radar,
  "shoe-clothing-size-converter": Shirt,
  "slope-pitch-calculator": TriangleRight,
  "shift-night-pay-calculator": CalendarClock,
};

export function ToolIcon({ slug, size = 20 }: { slug: string; size?: number }) {
  const Icon = TOOL_ICONS[slug] ?? Timer;
  return <Icon size={size} strokeWidth={2} aria-hidden="true" />;
}
