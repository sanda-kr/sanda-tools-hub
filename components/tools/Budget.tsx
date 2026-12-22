"use client";
import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { reviewBudget, type Ratio } from "@/lib/calc/budget";
import { fmtNum } from "@/lib/format";
import type { Locale } from "@/lib/site";
import { Field, Note, Segmented, Stat, num } from "@/components/form";

const S = {
  en: { income: "Monthly take-home income", ratio: "Ratio (needs / wants / savings)", fixed: "Fixed costs", label: "Item", amount: "Amount", add: "Add cost", remove: "Remove",
    needs: "Needs", wants: "Wants", savings: "Savings & debt", fixedTotal: "Fixed costs total", share: "of income", needsLeft: "Needs budget left", daily: "Daily flexible spending",
    ok: "Fixed costs fit", tight: "Tight: little room for groceries and transport", over: "Fixed costs exceed the needs budget", invalid: "Enter your income to calculate.",
    note: "Use after-tax income. Groceries and transport also count as needs.", defaults: [["Rent", "1200"], ["Phone & internet", "80"], ["Insurance", "150"]], incomeDefault: "3500" },
  ko: { income: "월 실수령액", ratio: "비율(필수 / 선택 / 저축)", fixed: "고정비", label: "항목", amount: "금액", add: "고정비 추가", remove: "삭제",
    needs: "필수 지출", wants: "선택 지출", savings: "저축·부채 상환", fixedTotal: "고정비 합계", share: "소득 대비", needsLeft: "남은 필수 예산", daily: "하루 사용 가능 금액",
    ok: "고정비가 예산 안에 있어요", tight: "빠듯해요: 식비·교통비 여유가 적어요", over: "고정비가 필수 예산을 넘어요", invalid: "소득을 입력하세요.",
    note: "세후 소득으로 계산하세요. 식비와 교통비도 필수 지출에 포함돼요.", defaults: [["월세·관리비", "700000"], ["통신비", "60000"], ["보험료", "150000"]], incomeDefault: "3000000" },
  ja: { income: "月の手取り収入", ratio: "比率(必要 / 欲しい / 貯蓄)", fixed: "固定費", label: "項目", amount: "金額", add: "固定費を追加", remove: "削除",
    needs: "必要な支出", wants: "欲しい物", savings: "貯蓄・返済", fixedTotal: "固定費の合計", share: "収入比", needsLeft: "残りの必要予算", daily: "1日に使える金額",
    ok: "固定費は予算内です", tight: "ぎりぎり：食費や交通費の余裕が少ない", over: "固定費が必要予算を超えています", invalid: "収入を入力してください。",
    note: "手取りで計算してください。食費や交通費も必要な支出に含まれます。", defaults: [["家賃・管理費", "80000"], ["通信費", "6000"], ["保険料", "15000"]], incomeDefault: "250000" },
};

const RATIOS: Record<string, Ratio> = {
  "50/30/20": { needs: 50, wants: 30, savings: 20 },
  "60/20/20": { needs: 60, wants: 20, savings: 20 },
  "70/10/20": { needs: 70, wants: 10, savings: 20 },
  "40/30/30": { needs: 40, wants: 30, savings: 30 },
};

export default function Budget({ locale }: { locale: Locale }) {
  const s = S[locale];
  const [income, setIncome] = useState(s.incomeDefault);
  const [ratioKey, setRatioKey] = useState("50/30/20");
  const [costs, setCosts] = useState(s.defaults.map(([label, amount]) => ({ label, amount })));
  const r = reviewBudget(num(income), costs.map(c => ({ label: c.label, amount: num(c.amount) })), RATIOS[ratioKey]);
  const tone = r?.status === "over" ? "pill-bad" : r?.status === "tight" ? "pill-warn" : "pill-ok";
  const pct = (v: number) => (r ? Math.max(0, Math.min(100, (v / num(income)) * 100)) : 0);

  return (
    <>
      <section className="panel">
        <div className="fields">
          <Field label={s.income}><input className="input" type="number" inputMode="numeric" min={0} value={income} onChange={e => setIncome(e.target.value)} /></Field>
          <Segmented label={s.ratio} value={ratioKey} onChange={setRatioKey} options={Object.keys(RATIOS).map(k => ({ value: k, label: k }))} />
        </div>
        <h2 className="panel-title" style={{ marginTop: 20 }}>{s.fixed}</h2>
        <div className="rows">
          {costs.map((c, i) => (
            <div className="row" key={i}>
              <input className="input" aria-label={s.label} value={c.label} onChange={e => setCosts(costs.map((x, j) => (j === i ? { ...x, label: e.target.value } : x)))} />
              <input className="input" aria-label={s.amount} type="number" inputMode="numeric" min={0} value={c.amount} style={{ maxWidth: 160 }}
                onChange={e => setCosts(costs.map((x, j) => (j === i ? { ...x, amount: e.target.value } : x)))} />
              <button type="button" className="icon-btn" aria-label={s.remove} onClick={() => setCosts(costs.filter((_, j) => j !== i))}><Trash2 size={16} /></button>
            </div>
          ))}
        </div>
        <button type="button" className="btn btn-ghost" style={{ marginTop: 12 }} onClick={() => setCosts([...costs, { label: "", amount: "" }])}><Plus size={17} aria-hidden="true" />{s.add}</button>
      </section>
      <section className="panel" aria-live="polite">
        {r ? (
          <>
            <span className={`pill ${tone}`}>{s[r.status]}</span>
            <div className="stats">
              <Stat label={`${s.needs} · ${RATIOS[ratioKey].needs}%`} value={fmtNum(locale, r.allocation.needs)} />
              <Stat label={`${s.wants} · ${RATIOS[ratioKey].wants}%`} value={fmtNum(locale, r.allocation.wants)} />
              <Stat label={`${s.savings} · ${RATIOS[ratioKey].savings}%`} value={fmtNum(locale, r.allocation.savings)} />
            </div>
            <div className="meter" style={{ marginTop: 16 }}>
              <span className="result-label">{s.fixedTotal}: {fmtNum(locale, r.fixedTotal)} · {fmtNum(locale, r.fixedShare, 1)}% {s.share}</span>
              <div className="bar"><span style={{ width: `${pct(r.fixedTotal)}%`, background: r.status === "over" ? "var(--bad)" : undefined }} /></div>
            </div>
            <div className="stats">
              <Stat label={s.needsLeft} value={<span style={{ color: r.needsLeft < 0 ? "var(--bad)" : undefined }}>{fmtNum(locale, r.needsLeft)}</span>} />
              <Stat label={s.daily} value={fmtNum(locale, r.dailyFlexible)} />
            </div>
          </>
        ) : <p>{s.invalid}</p>}
        <Note>{s.note}</Note>
      </section>
    </>
  );
}
