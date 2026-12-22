import { code128, ean13, qrcode, drawingSVG } from "@bwip-js/generic";

export function completeEAN(input: string) {
  if (!/^\d{12,13}$/.test(input)) return null;
  const body = input.slice(0, 12);
  const sum = [...body].reduce((acc, n, i) => acc + Number(n) * (i % 2 ? 3 : 1), 0);
  const code = body + ((10 - (sum % 10)) % 10);
  return input.length === 12 || input === code ? code : null;
}

export const formats = ["Code 128", "EAN-13", "QR"] as const;
export function encode(format: (typeof formats)[number], input: string) {
  const text = format === "EAN-13" ? completeEAN(input) : input;
  if (!text || text.length > 500 || (format === "Code 128" && !/^[ -~]{1,80}$/.test(text))) return null;
  // bwip uses two drawing units per QR module. Reserve six modules on each side.
  const options = {
    bcid: format === "QR" ? "qrcode" : format === "EAN-13" ? "ean13" : "code128",
    text,
    backgroundcolor: "ffffff",
    padding: 12,
    scale: 2,
  };
  try {
    const svg =
      format === "QR"
        ? qrcode(options, drawingSVG())
        : (format === "EAN-13" ? ean13 : code128)({ ...options, height: 22 }, drawingSVG());
    return { text, svg };
  } catch {
    return null;
  }
}
