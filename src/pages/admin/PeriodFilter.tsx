export type Period = "today" | "7d" | "30d" | "month" | "prev_month" | "90d" | "all";
export const PERIODS: { value: Period; label: string }[] = [
  { value: "today", label: "Hoje" }, { value: "7d", label: "Últimos 7 dias" }, { value: "30d", label: "Últimos 30 dias" },
  { value: "month", label: "Mês atual" }, { value: "prev_month", label: "Mês anterior" }, { value: "90d", label: "Últimos 90 dias" }, { value: "all", label: "Todo o período" },
];
export const periodRange = (p: Period, now = new Date()) => {
  const end = new Date(now); const start = new Date(now);
  start.setHours(0, 0, 0, 0);
  if (p === "7d") start.setDate(start.getDate() - 6);
  if (p === "30d") start.setDate(start.getDate() - 29);
  if (p === "90d") start.setDate(start.getDate() - 89);
  if (p === "month") start.setDate(1);
  if (p === "prev_month") { start.setDate(1); start.setMonth(start.getMonth() - 1); end.setTime(new Date(now.getFullYear(), now.getMonth(), 1).getTime() - 1); }
  if (p === "all") start.setTime(0);
  return { from: start.toISOString(), to: end.toISOString() };
};
export const PeriodFilter = ({ value, onChange }: { value: Period; onChange: (p: Period) => void }) => (
  <select aria-label="Período" value={value} onChange={(e) => onChange(e.target.value as Period)} className="rounded-md border border-input bg-card px-3 py-2 text-sm">
    {PERIODS.map((p) => <option key={p.value} value={p.value}>{p.label}</option>)}
  </select>
);
