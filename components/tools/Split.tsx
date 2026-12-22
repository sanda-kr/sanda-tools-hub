"use client";
import { useState } from "react";
import { ArrowRight, Plus, Trash2 } from "lucide-react";
import { balances, settle, totalSpent, type Payment } from "@/lib/calc/split";
import { fmtNum } from "@/lib/format";
import type { Locale } from "@/lib/site";
import { Note, num } from "@/components/form";

const S = {
  en: { people: "People", person: "Name", addPerson: "Add person", expenses: "Expenses", what: "What", amount: "Amount", paidBy: "Paid by", sharedBy: "Shared by",
    addExpense: "Add expense", total: "Total spent", transfers: "Transfers to settle up", none: "Everyone is square.", balance: "Balance", remove: "Remove",
    note: "At most n − 1 transfers. Amounts are rounded to whole units (dollars, won, yen).", names: ["Ana", "Ben", "Chae"], items: ["Dinner", "Taxi"] },
  ko: { people: "참여자", person: "이름", addPerson: "참여자 추가", expenses: "지출", what: "항목", amount: "금액", paidBy: "결제한 사람", sharedBy: "함께 쓴 사람",
    addExpense: "지출 추가", total: "총 지출", transfers: "정산 송금", none: "정산할 금액이 없어요.", balance: "차액", remove: "삭제",
    note: "송금은 최대 n − 1번이에요. 금액은 정수(원 단위)로 입력하세요.", names: ["민지", "준호", "서연"], items: ["저녁", "택시"] },
  ja: { people: "参加者", person: "名前", addPerson: "参加者を追加", expenses: "支出", what: "項目", amount: "金額", paidBy: "支払った人", sharedBy: "対象者",
    addExpense: "支出を追加", total: "合計支出", transfers: "精算の送金", none: "精算は不要です。", balance: "差額", remove: "削除",
    note: "送金は最大n − 1回です。金額は整数(円単位)で入力してください。", names: ["さくら", "けんた", "ゆい"], items: ["夕食", "タクシー"] },
};

type Row = { label: string; amount: string; payer: string; parts: string[] };

export default function Split({ locale }: { locale: Locale }) {
  const s = S[locale];
  const [people, setPeople] = useState<string[]>(s.names);
  const [newName, setNewName] = useState("");
  const [rows, setRows] = useState<Row[]>([
    { label: s.items[0], amount: locale === "en" ? "96" : locale === "ko" ? "120000" : "12000", payer: s.names[0], parts: [...s.names] },
    { label: s.items[1], amount: locale === "en" ? "30" : locale === "ko" ? "24000" : "3000", payer: s.names[1], parts: [s.names[1], s.names[2]] },
  ]);

  const valid = people.filter(p => p.trim());
  const payments: Payment[] = rows.map(r => ({ payer: r.payer, amount: num(r.amount), participants: r.parts }));
  const bal = balances(valid, payments);
  const transfers = settle(valid, payments);

  const update = (i: number, patch: Partial<Row>) => setRows(rows.map((r, j) => (j === i ? { ...r, ...patch } : r)));
  const addPerson = () => {
    const n = newName.trim();
    if (!n || people.includes(n)) return;
    setPeople([...people, n]);
    setRows(rows.map(r => ({ ...r, parts: [...r.parts, n] })));
    setNewName("");
  };
  const removePerson = (p: string) => {
    if (people.length <= 2) return;
    const rest = people.filter(x => x !== p);
    setPeople(rest);
    setRows(rows.map(r => ({ ...r, payer: r.payer === p ? rest[0] : r.payer, parts: r.parts.filter(x => x !== p) })));
  };

  return (
    <>
      <section className="panel" aria-label={s.people}>
        <h2 className="panel-title">{s.people}</h2>
        <div className="seg">
          {people.map(p => (
            <span key={p} className="chip" style={{ display: "inline-flex", alignItems: "center", gap: 6, cursor: "default" }}>
              {p}
              <button type="button" aria-label={`${s.remove} ${p}`} onClick={() => removePerson(p)} style={{ border: 0, background: "none", cursor: "pointer", padding: 2, color: "var(--muted)" }}>
                <Trash2 size={14} />
              </button>
            </span>
          ))}
        </div>
        <div className="row" style={{ marginTop: 12 }}>
          <input className="input" aria-label={s.person} placeholder={s.person} value={newName} maxLength={24}
            onChange={e => setNewName(e.target.value)} onKeyDown={e => { if (e.key === "Enter") addPerson(); }} />
          <button type="button" className="btn btn-ghost" onClick={addPerson}><Plus size={17} aria-hidden="true" />{s.addPerson}</button>
        </div>
      </section>

      <section className="panel" aria-label={s.expenses}>
        <h2 className="panel-title">{s.expenses}</h2>
        <div className="rows">
          {rows.map((r, i) => (
            <div key={i} style={{ border: "1px solid var(--line)", borderRadius: 12, padding: 12, display: "grid", gap: 10 }}>
              <div className="row">
                <input className="input" aria-label={s.what} value={r.label} onChange={e => update(i, { label: e.target.value })} />
                <input className="input" aria-label={s.amount} type="number" inputMode="numeric" min={0} value={r.amount} onChange={e => update(i, { amount: e.target.value })} style={{ maxWidth: 150 }} />
                <select className="select" aria-label={s.paidBy} value={r.payer} onChange={e => update(i, { payer: e.target.value })} style={{ maxWidth: 170 }}>
                  {people.map(p => <option key={p} value={p}>{s.paidBy}: {p}</option>)}
                </select>
                <button type="button" className="icon-btn" aria-label={s.remove} onClick={() => setRows(rows.filter((_, j) => j !== i))}><Trash2 size={16} /></button>
              </div>
              <div className="seg" role="group" aria-label={s.sharedBy}>
                <span className="result-label" style={{ alignSelf: "center", marginRight: 4 }}>{s.sharedBy}</span>
                {people.map(p => (
                  <button key={p} type="button" className="chip" aria-pressed={r.parts.includes(p)}
                    onClick={() => update(i, { parts: r.parts.includes(p) ? r.parts.filter(x => x !== p) : [...r.parts, p] })}>{p}</button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <button type="button" className="btn btn-ghost" style={{ marginTop: 12 }}
          onClick={() => setRows([...rows, { label: "", amount: "", payer: people[0], parts: [...people] }])}>
          <Plus size={17} aria-hidden="true" />{s.addExpense}
        </button>

        <div className="result" aria-live="polite">
          <span className="result-label">{s.transfers}</span>
          {transfers.length ? (
            <ul className="timeline">
              {transfers.map((t, i) => (
                <li key={i} style={{ gridTemplateColumns: "1fr auto" }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 8, fontWeight: 650 }}>{t.from} <ArrowRight size={16} aria-hidden="true" /> {t.to}</span>
                  <b>{fmtNum(locale, t.amount)}</b>
                </li>
              ))}
            </ul>
          ) : <p className="result-big" style={{ fontSize: 22 }}>{s.none}</p>}
          <div className="stats">
            <div className="stat"><span className="result-label">{s.total}</span><b>{fmtNum(locale, totalSpent(payments))}</b></div>
            {valid.map(p => (
              <div className="stat" key={p}><span className="result-label">{p} · {s.balance}</span><b style={{ color: bal[p] < 0 ? "var(--bad)" : bal[p] > 0 ? "var(--ok)" : undefined }}>{bal[p] > 0 ? "+" : ""}{fmtNum(locale, bal[p] ?? 0)}</b></div>
            ))}
          </div>
        </div>
        <Note>{s.note}</Note>
      </section>
    </>
  );
}
