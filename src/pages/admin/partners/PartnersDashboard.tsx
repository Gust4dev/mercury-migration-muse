import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { brl } from "@/lib/loja/pricing";
import { PeriodFilter, Period, periodRange } from "../PeriodFilter";

const PartnersDashboard = () => {
  const [period, setPeriod] = useState<Period>("30d");
  const [d, setD] = useState<any>(null);
  useEffect(() => {
    const { from, to } = periodRange(period);
    (async () => {
      const [p, c, clicks, pay, leads] = await Promise.all([
        supabase.from("partners").select("id,full_name,trade_name,status"),
        supabase.from("campaigns").select("id,name,status,spent"),
        supabase.from("link_clicks").select("partner_id,campaign_id,visitor_id,is_bot,is_admin").gte("created_at", from).lte("created_at", to).limit(50000),
        supabase.from("partner_payments").select("partner_id,amount,paid_at"),
        supabase.from("comunidade_leads").select("utm,created_at").gte("created_at", from).lte("created_at", to),
      ]);
      const valid = (clicks.data ?? []).filter((x) => !x.is_bot && !x.is_admin);
      const leadsBy: Record<string, number> = {};
      (leads.data ?? []).forEach((l: any) => { const pid = l.utm?.mercury_partner_id; if (pid) leadsBy[pid] = (leadsBy[pid] ?? 0) + 1; });
      const partners = (p.data ?? []).map((x) => {
        const cl = valid.filter((v) => v.partner_id === x.id);
        const paid = (pay.data ?? []).filter((y) => y.partner_id === x.id && y.paid_at).reduce((s, y) => s + Number(y.amount), 0);
        const ld = leadsBy[x.id] ?? 0;
        return { name: x.trade_name || x.full_name, clicks: cl.length, uniq: new Set(cl.map((v) => v.visitor_id)).size, leads: ld, paid, cpl: ld ? paid / ld : null };
      }).sort((a, b) => b.leads - a.leads || b.clicks - a.clicks);
      setD({
        active: (p.data ?? []).filter((x) => x.status === "ativo").length,
        campaigns: (c.data ?? []).filter((x) => x.status === "ativa").length,
        invest: (c.data ?? []).reduce((s, x) => s + Number(x.spent), 0) + (pay.data ?? []).filter((y) => y.paid_at).reduce((s, y) => s + Number(y.amount), 0),
        clicks: valid.length, total: clicks.data?.length ?? 0, uniq: new Set(valid.map((v) => v.visitor_id)).size,
        leads: Object.values(leadsBy).reduce((s, n) => s + n, 0), partners,
      });
    })();
  }, [period]);

  const kpi = (l: string, v: string | number, h?: string) => (
    <div className="rounded-lg border border-border bg-card p-4"><div className="text-xs text-muted-foreground">{l}</div><div className="text-2xl font-bold">{v}</div>{h && <div className="text-xs text-muted-foreground">{h}</div>}</div>
  );
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div><h1 className="text-2xl font-bold">Dashboard de marketing</h1><p className="text-sm text-muted-foreground">Dados reais dos links, cadastros e investimentos.</p></div>
        <PeriodFilter value={period} onChange={setPeriod} />
      </div>
      {!d ? <p className="text-muted-foreground">Carregando...</p> : (
        <>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {kpi("Embaixadores ativos", d.active)}
            {kpi("Campanhas ativas", d.campaigns)}
            {kpi("Investimento realizado", brl(d.invest), "Campanhas + pagamentos a embaixadores")}
            {kpi("Cliques válidos", d.clicks, `${d.total} totais, sem robôs e acessos internos`)}
            {kpi("Visitantes únicos estimados", d.uniq)}
            {kpi("Cadastros atribuídos", d.leads, "Comunidade, janela de 30 dias")}
            {kpi("Custo por cadastro", d.leads ? brl(d.invest / d.leads) : "—")}
            {kpi("Contratos e receita atribuída", "—", "Disponível na próxima etapa")}
          </div>
          <div className="overflow-x-auto rounded-lg border border-border bg-card">
            <table className="w-full text-sm">
              <thead className="bg-secondary/60 text-left text-xs uppercase text-muted-foreground"><tr><th className="px-3 py-2">Embaixador</th><th className="px-3 py-2">Cliques válidos</th><th className="px-3 py-2">Únicos</th><th className="px-3 py-2">Cadastros</th><th className="px-3 py-2">Pago</th><th className="px-3 py-2">Custo/cadastro</th></tr></thead>
              <tbody>
                {d.partners.length === 0 && <tr><td colSpan={6} className="px-3 py-6 text-center text-muted-foreground">Nenhum embaixador cadastrado.</td></tr>}
                {d.partners.map((p: any) => (
                  <tr key={p.name} className="border-t border-border"><td className="px-3 py-2 font-medium">{p.name}</td><td className="px-3 py-2">{p.clicks}</td><td className="px-3 py-2">{p.uniq}</td><td className="px-3 py-2">{p.leads}</td><td className="px-3 py-2">{brl(p.paid)}</td><td className="px-3 py-2">{p.cpl == null ? "—" : brl(p.cpl)}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
};
export default PartnersDashboard;
