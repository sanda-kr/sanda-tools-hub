export const algorithms = ["SHA1", "SHA256", "SHA512"] as const;
export type Token = {
  secret: string;
  algorithm: (typeof algorithms)[number];
  digits: 6 | 8;
  issuer: string;
  account: string;
};

export const example: Token = {
  issuer: "Example",
  account: "demo",
  algorithm: "SHA1",
  digits: 6,
  secret: "GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ",
};

function normalize(input: string) {
  return input.replace(/\s/g, "").toUpperCase();
}

function decode(input: string) {
  const raw = normalize(input);
  const key = raw.replace(/=+$/, "");
  if (
    !/^[A-Z2-7]+$/.test(key) ||
    ![0, 2, 4, 5, 7].includes(key.length % 8) ||
    (key !== raw && raw.length !== Math.ceil(key.length / 8) * 8)
  )
    return null;
  const bytes = new Uint8Array(Math.floor((key.length * 5) / 8));
  let buffer = 0,
    bits = 0,
    index = 0;
  for (const c of key) {
    buffer = (buffer << 5) | "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567".indexOf(c);
    bits += 5;
    if (bits >= 8) {
      bits -= 8;
      bytes[index++] = buffer >> bits;
      buffer &= (1 << bits) - 1;
    }
  }
  return buffer === 0 ? bytes : null;
}

export function buildUri(token: Token) {
  const issuer = token.issuer.trim(),
    account = token.account.trim();
  if (
    !account ||
    /[:\x00-\x1f]/.test(issuer + account) ||
    !decode(token.secret) ||
    (!issuer && (account === "." || account === ".."))
  )
    return null;
  const label = (issuer ? encodeURIComponent(issuer) + ":" : "") + encodeURIComponent(account);
  const params = new URLSearchParams({ secret: normalize(token.secret).replace(/=+$/, "") });
  if (issuer) params.set("issuer", issuer);
  params.set("algorithm", token.algorithm);
  params.set("digits", String(token.digits));
  params.set("period", "30");
  return "otpauth://totp/" + label + "?" + params;
}

export function parseUri(input: string): Token | null {
  try {
    const url = new URL(input.trim());
    const p = url.searchParams;
    if (
      url.protocol !== "otpauth:" ||
      url.host !== "totp" ||
      url.username ||
      url.password ||
      url.hash ||
      !/^\/[^/]+$/.test(url.pathname) ||
      (p.get("period") ?? "30") !== "30" ||
      new Set(p.keys()).size !== p.size
    )
      return null;
    const label = decodeURIComponent(url.pathname.slice(1)).split(":");
    const account = label.pop()!.trim();
    const issuer = (p.get("issuer") ?? label[0] ?? "").trim();
    if (label.length && (label.length !== 1 || issuer !== label[0].trim())) return null;
    const algorithm = algorithms.find((a) => a === (p.get("algorithm") ?? "SHA1").toUpperCase());
    const digits = p.get("digits") ?? "6";
    if (!algorithm || (digits !== "6" && digits !== "8")) return null;
    const token: Token = {
      issuer,
      account,
      algorithm,
      digits: digits === "6" ? 6 : 8,
      secret: p.get("secret") ?? "",
    };
    return buildUri(token) ? token : null;
  } catch {
    return null;
  }
}

// RFC 6238, T0 = 0, X = 30 seconds. Only the current interval is compared in the UI.
export async function totp({ secret, algorithm, digits }: Token, unixSeconds: number) {
  const keyBytes = decode(secret);
  if (!keyBytes || !Number.isFinite(unixSeconds) || unixSeconds < 0) return null;
  const hash = algorithm.replace("SHA", "SHA-");
  const key = await crypto.subtle.importKey("raw", keyBytes, { name: "HMAC", hash }, false, ["sign"]);
  const counter = new DataView(new ArrayBuffer(8));
  counter.setBigUint64(0, BigInt(Math.floor(unixSeconds / 30)));
  const mac = new DataView(await crypto.subtle.sign("HMAC", key, counter));
  const offset = mac.getUint8(mac.byteLength - 1) & 15;
  return String((mac.getUint32(offset) & 0x7fffffff) % 10 ** digits).padStart(digits, "0");
}
