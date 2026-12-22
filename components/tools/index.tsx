import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import type { Locale } from "@/lib/site";

type W = ComponentType<{ locale: Locale }>;

/** Each widget is its own chunk, so a tool page only ships the JavaScript it uses. Still server-rendered. */
const WIDGETS: Record<string, W> = {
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
