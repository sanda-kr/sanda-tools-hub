"use client";
import { useEffect, useState } from "react";
import { BRANCH_MONTHS, serviceStatus, type Branch } from "@/lib/calc/military";
import { addDays, todayLocal } from "@/lib/calc/dates";
import { fmtDate, fmtNum } from "@/lib/format";
import type { Locale } from "@/lib/site";
import { Field, Note, Segmented, Stat } from "@/components/form";

const S = {
  en: { enlist: "Enlistment date", branch: "Branch", today: "Reference date", discharge: "Discharge date", served: "Days served", left: "Days left", total: "Total days", percent: "Completed",
    months: "months", milestones: "Milestones", invalid: "Enter a valid date.", note: "Statutory periods only. Early discharge, leave and personal adjustments are not included.",
    branches: { army: "Army", navy: "Navy", airforce: "Air Force", marines: "Marines", social: "Social service" } },
  ko: { enlist: "입대일", branch: "군별", today: "기준일", discharge: "전역일", served: "복무일수", left: "남은 날", total: "전체 복무일", percent: "복무율",
    months: "개월", milestones: "주요 시점", invalid: "올바른 날짜를 입력하세요.", note: "법정 복무 기간 기준이에요. 조기 전역, 휴가, 개인별 조정은 반영하지 않아요.",
    branches: { army: "육군", navy: "해군", airforce: "공군", marines: "해병대", social: "사회복무요원" } },
  ja: { enlist: "入隊日", branch: "軍種", today: "基準日", discharge: "除隊日", served: "服務日数", left: "残り日数", total: "総日数", percent: "服務率",
    months: "か月", milestones: "節目", invalid: "正しい日付を入力してください。", note: "法定の服務期間に基づきます。早期除隊、休暇、個別の調整は含みません。",
    branches: { army: "陸軍", navy: "海軍", airforce: "空軍", marines: "海兵隊", social: "社会服務要員" } },
};

export default function Military({ locale }: { locale: Locale }) {
  const s = S[locale];
  const [branch, setBranch] = useState<Branch>("army");
  const [enlist, setEnlist] = useState("");
  const [today, setToday] = useState("");
  useEffect(() => { const t = todayLocal(); setToday(t); setEnlist(addDays(t, -200)); }, []);
  const st = enlist && today ? serviceStatus(enlist, branch, today) : null;

  return (
    <section className="panel">
      <Segmented label={s.branch} value={branch} onChange={setBranch}
        options={(Object.keys(BRANCH_MONTHS) as Branch[]).map(b => ({ value: b, label: `${s.branches[b]} · ${BRANCH_MONTHS[b]}${s.months}` }))} />
      <div className="fields" style={{ marginTop: 16 }}>
        <Field label={s.enlist}><input className="input" type="date" value={enlist} onChange={e => setEnlist(e.target.value)} /></Field>
        <Field label={s.today}><input className="input" type="date" value={today} onChange={e => setToday(e.target.value)} /></Field>
      </div>
      <div className="result" aria-live="polite">
        {st ? (
          <>
            <span className="result-label">{s.discharge}</span>
            <p className="result-big">{fmtDate(locale, st.discharge)}</p>
            <p style={{ marginTop: 6, fontWeight: 700, color: "var(--indigo)" }}>{st.remainingDays > 0 ? `D-${st.remainingDays}` : "D-Day"} · {fmtNum(locale, st.percent, 1)}%</p>
            <div className="bar" style={{ marginTop: 12 }} role="progressbar" aria-valuenow={st.percent} aria-valuemin={0} aria-valuemax={100}><span style={{ width: `${st.percent}%` }} /></div>
            <div className="stats">
              <Stat label={s.served} value={fmtNum(locale, st.servedDays)} />
              <Stat label={s.left} value={fmtNum(locale, st.remainingDays)} />
              <Stat label={s.total} value={fmtNum(locale, st.totalDays)} />
            </div>
            <ul className="timeline">
              {st.milestones.map(m => <li key={m.percent}><b>{m.percent}%</b><span>{fmtDate(locale, m.date)}</span></li>)}
            </ul>
          </>
        ) : <p>{s.invalid}</p>}
      </div>
      <Note>{s.note}</Note>
    </section>
  );
}
