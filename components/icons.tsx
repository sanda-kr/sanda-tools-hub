import { KeyRound, Sunrise, Smile, ChartSpline, GlassWater, Coffee, Backpack, Coins, Clock, Wheat, Link2, Crosshair, Baby, PawPrint, Wind, Utensils, Dumbbell, Brain, Receipt, HeartPulse, Sprout, BookOpen, Fuel, Grid3X3, ScanBarcode, TimerReset, Radar, Shirt, TriangleRight, CalendarClock, AudioLines, CalendarHeart, Luggage, Medal, Moon, PiggyBank, Pill, Timer, Users, Volume2, type LucideIcon } from "lucide-react";

export const TOOL_ICONS: Record<string, LucideIcon> = {
  "totp-tester": KeyRound,
  "quit-savings": Sunrise,
  "mood-checkin": Smile,
  "fire-calculator": ChartSpline,
  "caffeine-halflife-hydration-calculator": GlassWater,
  "coffee-brew-ratio-calculator": Coffee,
  "ultralight-pack-weight-calculator": Backpack,
  "debt-snowball-avalanche-calculator": Coins,
  "billable-hours-rounding-calculator": Clock,
  "bakers-percentage-recipe-scaler": Wheat,
  "url-phishing-tracker-cleaner": Link2,
  "game-edpi-cm360-converter": Crosshair,
  "baby-wake-window-calculator": Baby,
  "pet-food-rer-calculator": PawPrint,
  "box-breathing-pacer": Wind,
  "tdee-macro-calculator": Utensils,
  "barbell-plate-1rm-calculator": Dumbbell,
  "spaced-repetition-exam-planner": Brain,
  "freelance-invoice-tax-calculator": Receipt,
  "blood-pressure-map-checker": HeartPulse,
  "plant-watering-schedule-calculator": Sprout,
  "book-reading-speed-eta-calculator": BookOpen,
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
