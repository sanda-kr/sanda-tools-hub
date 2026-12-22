// Reference rows from SANDA UnitCraft, src/engine/sizes.ts.
// International shoe and clothing size reference. Brand fits vary; the app
// labels these as typical equivalents and shows foot length or body measure.
export type System = "US" | "UK" | "EU" | "JP" | "KR" | "CM";
export type TableId = "shoesMen" | "shoesWomen" | "shoesKids" | "topsMen" | "topsWomen" | "bottomsMen" | "bottomsWomen";
export type SizeTable = {
  id: TableId;
  group: "shoes" | "tops" | "bottoms";
  systems: readonly System[];
  /** What the CM column measures. */
  measure: "foot" | "chest" | "bust" | "waist";
  rows: readonly (readonly string[])[];
};

// Shoes: JP is foot length in cm, KR is foot length in mm.
function shoes(rows: [string, string, string, number][]) {
  return rows.map(([us, uk, eu, cm]) => [us, uk, eu, String(cm), String(cm * 10), String(cm)]);
}

export const TABLES: readonly SizeTable[] = Object.freeze([
  {
    id: "shoesMen",
    group: "shoes",
    measure: "foot",
    systems: ["US", "UK", "EU", "JP", "KR", "CM"],
    rows: shoes([
      ["6", "5.5", "38.5", 24],
      ["6.5", "6", "39", 24.5],
      ["7", "6", "40", 25],
      ["7.5", "6.5", "40.5", 25.5],
      ["8", "7", "41", 26],
      ["8.5", "7.5", "42", 26.5],
      ["9", "8", "42.5", 27],
      ["9.5", "8.5", "43", 27.5],
      ["10", "9", "44", 28],
      ["10.5", "9.5", "44.5", 28.5],
      ["11", "10", "45", 29],
      ["11.5", "10.5", "45.5", 29.5],
      ["12", "11", "46", 30],
      ["13", "12", "47.5", 31],
    ]),
  },
  {
    id: "shoesWomen",
    group: "shoes",
    measure: "foot",
    systems: ["US", "UK", "EU", "JP", "KR", "CM"],
    rows: shoes([
      ["5", "2.5", "35.5", 22],
      ["5.5", "3", "36", 22.5],
      ["6", "3.5", "36.5", 23],
      ["6.5", "4", "37.5", 23.5],
      ["7", "4.5", "38", 24],
      ["7.5", "5", "38.5", 24.5],
      ["8", "5.5", "39", 25],
      ["8.5", "6", "40", 25.5],
      ["9", "6.5", "40.5", 26],
      ["9.5", "7", "41", 26.5],
      ["10", "7.5", "42", 27],
    ]),
  },
  {
    id: "shoesKids",
    group: "shoes",
    measure: "foot",
    systems: ["US", "UK", "EU", "JP", "KR", "CM"],
    rows: shoes([
      ["8C", "7.5", "25", 15],
      ["9C", "8.5", "26", 15.5],
      ["10C", "9.5", "27", 16.5],
      ["11C", "10.5", "28.5", 17],
      ["12C", "11.5", "30", 18],
      ["13C", "12.5", "31", 19],
      ["1Y", "13.5", "32", 20],
      ["2Y", "1.5", "33.5", 21],
      ["3Y", "2.5", "35", 22],
      ["4Y", "3.5", "36", 23],
      ["5Y", "4.5", "37.5", 23.5],
    ]),
  },
  {
    id: "topsMen",
    group: "tops",
    measure: "chest",
    systems: ["US", "UK", "EU", "JP", "KR", "CM"],
    rows: [
      ["XS", "34", "44", "S", "85", "86–91"],
      ["S", "36", "46", "M", "90", "91–96"],
      ["M", "38", "48", "L", "95", "96–101"],
      ["L", "40", "50", "LL", "100", "101–106"],
      ["XL", "42", "52", "3L", "105", "106–111"],
      ["XXL", "44", "54", "4L", "110", "111–116"],
    ],
  },
  {
    id: "topsWomen",
    group: "tops",
    measure: "bust",
    systems: ["US", "UK", "EU", "JP", "KR", "CM"],
    rows: [
      ["0 (XXS)", "4", "32", "5", "44", "78–80"],
      ["2 (XS)", "6", "34", "7", "44", "80–83"],
      ["4 (S)", "8", "36", "9", "55", "83–86"],
      ["6 (S)", "10", "38", "11", "55", "86–89"],
      ["8 (M)", "12", "40", "13", "66", "89–93"],
      ["10 (M)", "14", "42", "15", "66", "93–97"],
      ["12 (L)", "16", "44", "17", "77", "97–101"],
      ["14 (XL)", "18", "46", "19", "88", "101–106"],
    ],
  },
  {
    id: "bottomsMen",
    group: "bottoms",
    measure: "waist",
    systems: ["US", "UK", "EU", "JP", "KR", "CM"],
    rows: [
      ["28", "28", "44", "71", "28", "71"],
      ["30", "30", "46", "76", "30", "76"],
      ["32", "32", "48", "81", "32", "81"],
      ["34", "34", "50", "86", "34", "86"],
      ["36", "36", "52", "91", "36", "91"],
      ["38", "38", "54", "97", "38", "97"],
      ["40", "40", "56", "102", "40", "102"],
    ],
  },
  {
    id: "bottomsWomen",
    group: "bottoms",
    measure: "waist",
    systems: ["US", "UK", "EU", "JP", "KR", "CM"],
    rows: [
      ["0", "4", "32", "5", "24", "61"],
      ["2", "6", "34", "7", "25", "64"],
      ["4", "8", "36", "9", "26", "66"],
      ["6", "10", "38", "11", "27", "69"],
      ["8", "12", "40", "13", "28", "71"],
      ["10", "14", "42", "15", "29", "74"],
      ["12", "16", "44", "17", "30", "76"],
      ["14", "18", "46", "19", "32", "81"],
    ],
  },
]);

export function equivalents(table: SizeTable, system: System, value: string) {
  return table.rows.filter((row) => row[table.systems.indexOf(system)] === value);
}

export function checkout(price: number, vat: number, tip: number, included: boolean) {
  if (![price, vat, tip].every((n) => Number.isFinite(n) && n >= 0)) return null;
  const net = included ? price / (1 + vat / 100) : price;
  const tax = (net * vat) / 100,
    gratuity = (net * tip) / 100;
  return { net, tax, gratuity, total: net + tax + gratuity };
}
