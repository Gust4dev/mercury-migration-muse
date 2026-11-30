import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { PeriodFilter, Period, periodRange } from "../PeriodFilter";
import { fmtDate } from "./options";

const origin = (u: any) => u?.mercury_last_ref ? `Link: ${u.mercury_last_ref}` : u?.utm_source ? `UTM: ${u.utm_source}` : u?.referrer ? "Indicação/site" : "Direto";

const Comunidades = () => {
  const [period, setPeriod] = useState<Period>("30d");
  const [rows, setRows] = useState<any[]>([]);
  const [q, setQ] = useState("");
  useEffect(() => {
    const { from, to } = periodRange(period);
    supabase.from("comunidade_leads").select("id,protocol,perfil,revenda,whatsapp,cidade,estado,bandeira,vendas_mensais,utm,status,created_at")
      .gte("created_at", from).lte("created_at", to).order("created_at", { ascending: false }).then(({ data }) => setRows(data ?? []));
  }, [period]);
  const filtered = rows.filter((r) => !q || [r.revenda, r.cidade, r.estado, r.perfil].join(" ").toLowerCase().includes(q.toLowerCase()));
  const group = (fn: (r: any) => string): [string, number][] => Object.entries<number>(rows.reduce((m: Record<string, number>, r) => { const k = fn(r); m[k] = (m[k] ?? 0) + 1; return m; }, {})).sort((a, b) => b[1] - a[1]).slice(0, 6);
  const byState = useMemo(() => group((r) => r.estado), [rows]);
  const byOrigin = useMemo(() => group((r) => origin(r.utm)), [rows]);
  const exportCsv = () => {
    const head = ["protocolo", "perfil", "revenda", "whatsapp", "cidade", "uf", "bandeira", "vendas", "origem", "data"];
    const lines = filtered.map((r) => [r.protocol, r.perfil, r.revenda, r.whatsapp, r.cidade, r.estado, r.bandeira, r.vendas_mensais, origin(r.utm), r.created_at].map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(","));
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([[head.join(","), ...lines].join("\n")], { type: "text/csv" })); a.download = "comunidade-glp.csv"; a.click();
  };
  const Box = ({ title, data }: { title: string; data: [string, number][] }) => (
    <div className="rounded-lg border border-border bg-card p-4"><div className="mb-2 text-sm font-semibold">{title}</div>
      {data.length === 0 ? <div className="text-sm text-muted-foreground">Sem dados no período.</div> : data.map(([k, v]) => (
        <div key={k} className="flex justify-between py-0.5 text-sm"><span>{k}</span><span className="font-semibold">{v}</span></div>))}
    </div>
  );
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div><h1 className="text-2xl font-bold">Mercury GLP Brasil — Cadastros</h1><p className="text-sm text-muted-foreground">Cadastros recebidos pelo formulário da comunidade. Dados pessoais visíveis só para administradores.</p></div>
        <div className="flex gap-2"><PeriodFilter value={period} onChange={setPeriod} /><button onClick={exportCsv} className="rounded-md border border-border px-3 py-2 text-sm">Exportar CSV</button></div>
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        <div className="rounded-lg border border-border bg-card p-4"><div className="text-xs text-muted-foreground">Novos cadastros no período</div><div className="text-3xl font-bold">{rows.length}</div></div>
        <Box title="Principais estados" data={byState} />
        <Box title="Origem dos cadastros" data={byOrigin} />
      </div>
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar revenda, cidade, perfil..." className="w-full max-w-sm rounded-md border border-input bg-card px-3 py-2 text-sm" />
      <div className="overflow-x-auto rounded-lg border border-border bg-card">
        <table className="w-full text-sm">
          <thead className="bg-secondary/60 text-left text-xs uppercase text-muted-foreground"><tr>{["Data", "Perfil", "Revenda", "WhatsApp", "Cidade/UF", "Bandeira", "Origem"].map((h) => <th key={h} className="px-3 py-2">{h}</th>)}</tr></thead>
          <tbody>
            {filtered.length === 0 && <tr><td colSpan={7} className="px-3 py-6 text-center text-muted-foreground">Nenhum cadastro no período.</td></tr>}
            {filtered.map((r) => (
              <tr key={r.id} className="border-t border-border"><td className="px-3 py-2">{fmtDate(r.created_at)}</td><td className="px-3 py-2">{r.perfil}</td><td className="px-3 py-2">{r.revenda}</td>
                <td className="px-3 py-2"><a className="underline" href={`https://wa.me/55${r.whatsapp}`} target="_blank" rel="noreferrer">{r.whatsapp}</a></td>
                <td className="px-3 py-2">{r.cidade}/{r.estado}</td><td className="px-3 py-2">{r.bandeira}</td><td className="px-3 py-2">{origin(r.utm)}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default Comunidades;
