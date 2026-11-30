import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { brl } from "@/lib/loja/pricing";
import { PeriodFilter, Period, periodRange } from "./PeriodFilter";

const AdminGeral = () => {
  const [period, setPeriod] = useState<Period>("30d");
  const [d, setD] = useState<any>(null);
  useEffect(() => {
    const { from, to } = periodRange(period);
    (async () => {
      const [partners, campaigns, clicks, leads, orders] = await Promise.all([
        supabase.from("partners").select("id", { count: "exact", head: true }).eq("status", "ativo"),
        supabase.from("campaigns").select("id", { count: "exact", head: true }).eq("status", "ativa"),
        supabase.from("link_clicks").select("visitor_id,is_bot,is_admin").gte("created_at", from).lte("created_at", to).limit(50000),
        supabase.from("comunidade_leads").select("estado,utm").gte("created_at", from).lte("created_at", to),
        supabase.from("orders").select("total,status,payment_status").gte("created_at", from).lte("created_at", to),
      ]);
      const valid = (clicks.data ?? []).filter((c) => !c.is_bot && !c.is_admin);
      const o = orders.data ?? [];
      const paid = o.filter((x) => x.payment_status === "paid" || x.payment_status === "approved");
      const count = (s: string) => o.filter((x) => x.status === s).length;
      setD({
        partners: partners.count ?? 0, campaigns: campaigns.count ?? 0, clicks: valid.length, uniq: new Set(valid.map((v) => v.visitor_id)).size,
        leads: leads.data?.length ?? 0, ufs: new Set((leads.data ?? []).map((l) => l.estado)).size,
        attributed: (leads.data ?? []).filter((l: any) => l.utm?.mercury_last_ref).length,
        orders: o.length, paid: paid.length, revenue: paid.reduce((s, x) => s + Number(x.total), 0),
        pending: o.filter((x) => x.payment_status === "pending" || x.status === "awaiting_payment").length,
        production: count("in_production"), shipped: count("shipped"), delivered: count("delivered"),
      });
    })();
  }, [period]);
  const k = (l: string, v: string | number, h?: string) => (
    <div className="rounded-lg border border-border bg-card p-4"><div className="text-xs text-muted-foreground">{l}</div><div className="text-2xl font-bold">{v}</div>{h && <div className="text-xs text-muted-foreground">{h}</div>}</div>
  );
  const Section = ({ t, children }: { t: string; children: React.ReactNode }) => (
    <section className="space-y-2"><h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">{t}</h2><div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{children}</div></section>
  );
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div><h1 className="text-2xl font-bold">Dashboard geral</h1><p className="text-sm text-muted-foreground">Visão consolidada do ecossistema Mercury, com dados reais.</p></div>
        <PeriodFilter value={period} onChange={setPeriod} />
      </div>
      {!d ? <p className="text-muted-foreground">Carregando...</p> : (<>
        <Section t="Marketing e expansão">
          {k("Embaixadores ativos", d.partners)}{k("Campanhas ativas", d.campaigns)}{k("Cliques válidos", d.clicks)}{k("Visitantes únicos estimados", d.uniq)}
        </Section>
        <Section t="Comunidades">
          {k("Novos cadastros", d.leads)}{k("Estados no período", d.ufs)}{k("Cadastros vindos de links", d.attributed)}{k("Sem origem de link", d.leads - d.attributed)}
        </Section>
        <Section t="Creatto">
          {k("Pedidos realizados", d.orders)}{k("Pedidos pagos", d.paid)}{k("Receita recebida", brl(d.revenue))}{k("Pagamentos pendentes", d.pending)}
          {k("Em produção", d.production)}{k("Em transporte", d.shipped)}{k("Entregues", d.delivered)}
        </Section>
      </>)}
    </div>
  );
};
export default AdminGeral;
