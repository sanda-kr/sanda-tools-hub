"use client";
import { useState } from "react";
import { inspectLink } from "@/lib/calc/links";
import { Field } from "../form";
import { Results, labels, type Props } from "./controls";
export default function Links({ locale }: Props) {
  const t = labels(locale);
  const [input, setInput] = useState("https://example.org/article?id=4&utm_source=mail&fbclid=demo");
  const [message, setMessage] = useState("");
  const r = inspectLink(input);
  const names = {
    lookalike: t("Possible lookalike characters", "동형문자 의심", "類似文字の可能性"),
    idn: t("Internationalized name (Punycode)", "국제화 도메인 (Punycode)", "国際化ドメイン (Punycode)"),
    user: t("Embedded credentials stripped", "사용자 정보 제거됨", "ユーザー情報を削除"),
    ip: t("IP address", "IP 주소", "IPアドレス"),
    port: t("Custom port", "비표준 포트", "非標準ポート"),
    http: t("Unencrypted HTTP", "암호화되지 않은 HTTP", "暗号化なしのHTTP"),
    deep: t("Many subdomains", "다단계 하위 도메인", "多数のサブドメイン"),
  };
  const warnings = r
    ? (Object.keys(names) as (keyof typeof names)[]).filter((k) => r.flags[k]).map((k) => names[k])
    : [];
  return (
    <div className="panel">
      <Field
        label={t(
          "Paste an HTTP or HTTPS link",
          "HTTP 또는 HTTPS 링크 붙여넣기",
          "HTTP または HTTPS のリンクを貼り付け",
        )}
      >
        <textarea
          dir="ltr"
          className="input"
          rows={4}
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            setMessage("");
          }}
        />
      </Field>
      <Results
        locale={locale}
        error={t(
          "Use a full http:// or https:// URL without spaces.",
          "공백 없이 http:// 또는 https://로 시작하는 주소를 입력하세요.",
          "空白を含まない http:// または https:// の完全なURLを入力してください。",
        )}
        rows={
          r && [
            [
              t("Review", "확인할 신호", "確認点"),
              warnings.join(" · ") ||
                t(
                  "No rule matched. Safety unknown.",
                  "일치하는 규칙 없음. 안전 여부는 알 수 없어요.",
                  "該当なし。安全性は不明です。",
                ),
            ],
            ["ASCII", r.ascii],
            ["Unicode", r.unicode],
            [t("Removed keys", "제거한 항목", "削除した項目"), r.removed.join(", ") || "—"],
          ]
        }
      />
      {r && (
        <div className="breakdown">
          <Field
            label={t(
              "Cleaned URL · verify before use",
              "정리된 URL · 사용 전 확인",
              "整理したURL · 使用前に確認",
            )}
          >
            <textarea
              className="input"
              dir="ltr"
              rows={4}
              readOnly
              spellCheck={false}
              value={r.clean}
              onFocus={(e) => e.target.select()}
            />
          </Field>
          <button
            type="button"
            className="btn"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(r.clean);
                setMessage(t("Copied", "복사했어요", "コピーしました"));
              } catch {
                setMessage(
                  t(
                    "Select the text to copy manually.",
                    "텍스트를 직접 선택해 복사하세요.",
                    "テキストを選択してコピーしてください。",
                  ),
                );
              }
            }}
          >
            {t("Copy cleaned URL", "정리된 URL 복사", "URLをコピー")}
          </button>{" "}
          <span role="status">{message}</span>
        </div>
      )}
    </div>
  );
}
