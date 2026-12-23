import { useEffect, useState } from "react";
import { todayLocal } from "@/lib/calc/dates";
import type { Locale } from "@/lib/site";

export function useToday() {
  const [today, setToday] = useState("");
  useEffect(() => {
    const tick = () => setToday(todayLocal());
    tick();
    const id = setInterval(tick, 30000);
    document.addEventListener("visibilitychange", tick);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", tick);
    };
  }, []);
  return today;
}

export const currencies = ["KRW", "USD", "JPY", "EUR"] as const;
export function useCurrency(locale: Locale) {
  const [currency, setCurrency] = useState<(typeof currencies)[number]>(
    ({ en: "USD", ko: "KRW", ja: "JPY" } as const)[locale],
  );
  const money = new Intl.NumberFormat(locale, { style: "currency", currency });
  return { currency, setCurrency, format: money.format };
}
