import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import type { Locale } from "@/lib/site";

type W = ComponentType<{ locale: Locale }>;

/** Each widget is its own chunk, so a tool page only ships the JavaScript it uses. Still server-rendered. */
const WIDGETS: Record<string, W> = {
  "earth-drill-simulator": dynamic(() => import("./drill/Drill")),
  "teleprompter-online": dynamic(() => import("./Prompter")),
  "golden-hour-calculator": dynamic(() => import("./Solar")),
  "audio-wav-trimmer": dynamic(() => import("./Wav")),
  "mechanical-keyboard-tester": dynamic(() => import("./Keyboard")),
  "totp-tester": dynamic(() => import("./Totp")),
  "quit-savings": dynamic(() => import("./Quit")),
  "mood-checkin": dynamic(() => import("./Mood")),
  "fire-calculator": dynamic(() => import("./Fire")),
  "caffeine-halflife-hydration-calculator": dynamic(() => import("./Caffeine")),
  "coffee-brew-ratio-calculator": dynamic(() => import("./Brew")),
  "ultralight-pack-weight-calculator": dynamic(() => import("./Pack")),
  "debt-snowball-avalanche-calculator": dynamic(() => import("./Debt")),
  "billable-hours-rounding-calculator": dynamic(() => import("./Billing")),
  "bakers-percentage-recipe-scaler": dynamic(() => import("./Baking")),
  "url-phishing-tracker-cleaner": dynamic(() => import("./Links")),
  "game-edpi-cm360-converter": dynamic(() => import("./Sensitivity")),
  "baby-wake-window-calculator": dynamic(() => import("./Wake")),
  "pet-food-rer-calculator": dynamic(() => import("./Pet")),
  "box-breathing-pacer": dynamic(() => import("./Breath")),
  "tdee-macro-calculator": dynamic(() => import("./Macros")),
  "barbell-plate-1rm-calculator": dynamic(() => import("./Plates")),
  "spaced-repetition-exam-planner": dynamic(() => import("./Exam")),
  "freelance-invoice-tax-calculator": dynamic(() => import("./Invoice")),
  "blood-pressure-map-checker": dynamic(() => import("./Pressure")),
  "plant-watering-schedule-calculator": dynamic(() => import("./Plant")),
  "book-reading-speed-eta-calculator": dynamic(() => import("./Reading")),
  "fasting-calculator": dynamic(() => import("./Fasting")),
  "pill-refill-calculator": dynamic(() => import("./Refill")),
  "tuner-tone-metronome": dynamic(() => import("./Tuner")),
  "sleep-cycle-calculator": dynamic(() => import("./Sleep")),
  "cycle-window-estimator": dynamic(() => import("./Cycle")),
  "group-split-calculator": dynamic(() => import("./Split")),
  "packing-checklist-builder": dynamic(() => import("./Packing")),
  "military-discharge-calculator": dynamic(() => import("./Military")),
  "decibel-safety-guide": dynamic(() => import("./Decibel")),
  "monthly-budget-planner": dynamic(() => import("./Budget")),
  "fuel-ev-cost-calculator": dynamic(() => import("./Trip")),
  "quit-habit-savings-calculator": dynamic(() => import("./Savings")),
  "barcode-qr-generator": dynamic(() => import("./Codes")),
  "tabata-hiit-timer": dynamic(() => import("./Timer")),
  "subscription-burn-calculator": dynamic(() => import("./Burn")),
  "shoe-clothing-size-converter": dynamic(() => import("./Shopping")),
  "slope-pitch-calculator": dynamic(() => import("./Pitch")),
  "shift-night-pay-calculator": dynamic(() => import("./Pay")),
};

export function ToolWidget({ slug, locale }: { slug: string; locale: Locale }) {
  const Widget = WIDGETS[slug];
  return Widget ? <Widget locale={locale} /> : null;
}
