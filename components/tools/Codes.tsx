"use client";
import { useState, useMemo } from "react";
import { encode, formats } from "@/lib/calc/codes";
import { Field, Note } from "../form";
import { Choice, labels, type Props } from "./controls";

export default function Codes({ locale }: Props) {
  const t = labels(locale);
  const [format, setFormat] = useState<(typeof formats)[number]>("EAN-13");
  const [input, setInput] = useState("400638133393");
  const code = useMemo(() => encode(format, input), [format, input]);
  const src = code ? "data:image/svg+xml;charset=utf-8," + encodeURIComponent(code.svg) : "";
  const hint =
    format === "EAN-13"
      ? t("12 digits or 13 with check digit", "숫자 12자리 또는 검증 숫자 포함 13자리", "12桁または検査数字を含む13桁")
      : format === "QR"
        ? t("Text or URL (up to 500 characters)", "텍스트 또는 URL (최대 500자)", "文字列またはURL (最大500文字)")
        : t("Printable ASCII (1–80 characters)", "인쇄 가능한 ASCII 문자 1~80자", "印字可能なASCII文字 1〜80字");
  return (
    <div className="panel">
      <div className="fields">
        <Choice label={t("Format", "형식", "形式")} options={formats} value={format} change={setFormat} />
        <Field label={t("Content", "내용", "内容")} hint={hint}>
          <input
            className="input"
            autoComplete="off"
            spellCheck={false}
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        </Field>
      </div>
      {code ? (
        <div className="code-view">
          <img src={src} alt={format} style={{ maxWidth: format === "QR" ? 260 : 520 }} />
          <output>{code.text}</output>
          <a className="btn" href={src} download="code.svg">
            {t("Download SVG", "SVG 저장", "SVGを保存")}
          </a>
        </div>
      ) : (
        <Note>
          {t(
            "Check the format, length or check digit.",
            "형식과 길이, 검증 숫자를 확인하세요.",
            "形式、長さ、検査数字を確認してください。",
          )}
        </Note>
      )}
    </div>
  );
}
