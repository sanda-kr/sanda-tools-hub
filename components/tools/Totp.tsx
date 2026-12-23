"use client";

import { useEffect, useState } from "react";
import { algorithms, buildUri, example, parseUri, totp, type Token } from "@/lib/calc/totp";
import { Field, Note } from "../form";
import { Choice, labels, type Props } from "./controls";

export default function Totp({ locale }: Props) {
  const t = labels(locale);
  const [token, setToken] = useState(example);
  const [uri, setUri] = useState("");
  const [badUri, setBadUri] = useState(false);
  const [candidate, setCandidate] = useState("");
  const [now, setNow] = useState<number | null>(null);
  const [result, setResult] = useState<{ token: Token; slot: number; code: string | null }>();
  const slot = now === null ? null : Math.floor(now / 30);
  const left = now === null ? 30 : 30 - (now % 30);
  const built = buildUri(token);
  const code = result?.token === token && result.slot === slot ? result.code : undefined;
  const update = (fields: Partial<Token>) => {
    setToken({ ...token, ...fields });
    setCandidate("");
  };

  useEffect(() => {
    const tick = () => setNow(Math.floor(Date.now() / 1000));
    tick();
    const id = setInterval(tick, 250);
    document.addEventListener("visibilitychange", tick);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", tick);
    };
  }, []);
  useEffect(() => {
    if (slot === null || !built) return;
    let stale = false;
    totp(token, slot * 30)
      .catch(() => null)
      .then((code) => {
        if (!stale) setResult({ token, slot, code });
      });
    return () => {
      stale = true;
    };
  }, [token, slot, built]);

  return (
    <div className="panel">
      <div className="local-tool token-tool">
        <Field label={t("Test key (Base32)", "테스트 키 (Base32)", "テストキー（Base32）")}>
          <input
            className="input"
            autoComplete="off"
            spellCheck={false}
            maxLength={1024}
            value={token.secret}
            onChange={(e) => update({ secret: e.target.value })}
          />
        </Field>
        <div className="fields">
          <Choice
            label={t("Algorithm", "알고리즘", "アルゴリズム")}
            value={token.algorithm}
            options={algorithms}
            change={(algorithm) => update({ algorithm })}
          />
          <Choice
            label={t("Digits", "자릿수", "桁数")}
            value={String(token.digits)}
            options={["6", "8"]}
            change={(n) => update({ digits: n === "8" ? 8 : 6 })}
          />
        </div>
        {!built ? (
          <Note>
            {t(
              "Check the Base32 key and account. Use no colons in names.",
              "Base32 키와 계정명을 확인하세요. 이름에 콜론을 쓸 수 없어요.",
              "Base32キーとアカウント名を確認してください。名前にコロンは使えません。",
            )}
          </Note>
        ) : code === null ? (
          <Note>
            {t(
              "Web Crypto requires a compatible browser and HTTPS.",
              "Web Crypto를 지원하는 브라우저에서 HTTPS로 열어 주세요.",
              "Web Crypto対応ブラウザでHTTPSから開いてください。",
            )}
          </Note>
        ) : (
          <div className="otp-display">
            <span>{t("Current test code", "현재 테스트 코드", "現在のテストコード")}</span>
            <output>{code ?? "—"}</output>
            <div className="bar">
              <span style={{ width: (left / 30) * 100 + "%" }} />
            </div>
            <span>
              {t(left + " seconds left", left + "초 남음", "残り" + left + "秒")} / 30{t(" s", "초", "秒")}
            </span>
          </div>
        )}
        <Field label={t("Compare a test code", "테스트 코드 대조", "テストコードを照合")}>
          <input
            className="input"
            inputMode="numeric"
            autoComplete="off"
            value={candidate}
            onChange={(e) => setCandidate(e.target.value.trim())}
          />
        </Field>
        {candidate && code && (
          <strong role="status">
            {candidate === code
              ? t("Matches this interval", "현재 구간과 일치해요", "現在のコードと一致")
              : t("No match in this interval", "현재 구간과 달라요", "現在のコードと不一致")}
          </strong>
        )}
        <div className="fields">
          <Field label={t("Issuer", "발급자", "発行元")}>
            <input
              className="input"
              autoComplete="off"
              value={token.issuer}
              onChange={(e) => update({ issuer: e.target.value })}
            />
          </Field>
          <Field label={t("Test account", "테스트 계정", "テストアカウント")}>
            <input
              className="input"
              autoComplete="off"
              value={token.account}
              onChange={(e) => update({ account: e.target.value })}
            />
          </Field>
        </div>
        <Field label={t("Generated URI (contains key)", "생성된 URI (키 포함)", "生成したURI（キーを含む）")}>
          <textarea
            className="input"
            spellCheck={false}
            readOnly
            rows={4}
            value={built ?? ""}
            onFocus={(e) => e.target.select()}
          />
        </Field>
        <Field label={t("Import a test URI", "테스트 URI 가져오기", "テストURIを読み込む")}>
          <textarea
            className="input"
            placeholder="otpauth://totp/..."
            autoComplete="off"
            spellCheck={false}
            maxLength={4096}
            value={uri}
            onChange={(e) => {
              setUri(e.target.value);
              setBadUri(false);
            }}
          />
        </Field>
        <div className="row">
          <button
            className="btn"
            onClick={() => {
              const parsed = parseUri(uri);
              setBadUri(!parsed);
              if (parsed) {
                update(parsed);
                setUri("");
              }
            }}
          >
            {t("Apply URI", "URI 적용", "URIを適用")}
          </button>
          <button
            className="btn btn-ghost"
            onClick={() => {
              update(example);
              setUri("");
              setBadUri(false);
            }}
          >
            {t("Reset example", "예시로 초기화", "例に戻す")}
          </button>
        </div>
        {badUri && (
          <span role="alert">
            {t(
              "Invalid or unsupported 30-second TOTP URI. Settings unchanged.",
              "지원하는 30초 TOTP URI인지 확인하세요. 설정은 유지됩니다.",
              "30秒のTOTP URIを確認してください。設定は変更されていません。",
            )}
          </span>
        )}
      </div>
    </div>
  );
}
