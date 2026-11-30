import { useEffect, useState } from "react";
import EntityManager from "./EntityManager";
import { CAMPAIGN_STATUS, CHANNELS, OBJECTIVES, SEGMENTS, fmtDate, labelOf } from "./options";
import { brl } from "@/lib/loja/pricing";
import { supabase } from "@/integrations/supabase/client";
import { usePartnerOptions } from "./usePartnerOptions";

const PartnerLinks = ({ campaignId }: { campaignId: string }) => {
  const { partners } = usePartnerOptions();
  const [linked, setLinked] = useState<string[]>([]);
  useEffect(() => {
    supabase.from("campaign_partners").select("partner_id").eq("campaign_id", campaignId).then(({ data }) => setLinked((data ?? []).map((d) => d.partner_id)));
  }, [campaignId]);
  const toggle = async (pid: string) => {
    if (linked.includes(pid)) {
      await supabase.from("campaign_partners").delete().eq("campaign_id", campaignId).eq("partner_id", pid);
      setLinked(linked.filter((x) => x !== pid));
    } else {
      await supabase.from("campaign_partners").insert({ campaign_id: campaignId, partner_id: pid });
      setLinked([...linked, pid]);
    }
  };
  return (
    <details className="text-xs">
      <summary className="cursor-pointer">{linked.length} vinculado(s)</summary>
      <div className="mt-1 space-y-1">
        {partners.length === 0 && <span className="text-muted-foreground">Cadastre embaixadores primeiro.</span>}
        {partners.map((p) => (
          <label key={p.value} className="flex items-center gap-1"><input type="checkbox" checked={linked.includes(p.value)} onChange={() => toggle(p.value)} />{p.label}</label>
        ))}
      </div>
    </details>
  );
};

const Campanhas = () => (
  <EntityManager
    table="campaigns" title="Campanhas" subtitle="Campanhas com ou sem embaixadores, incluindo tráfego pago e outros canais."
    searchKeys={["name", "segment", "product"]}
    defaults={{ status: "planejada", objective: "comunidade", budget: 0, spent: 0, channels: [] }}
    fields={[
      { key: "name", label: "Nome", type: "text", required: true },
      { key: "objective", label: "Objetivo", type: "select", options: OBJECTIVES, required: true },
      { key: "segment", label: "Segmento", type: "select", options: SEGMENTS.map((s) => ({ value: s, label: s })) },
      { key: "product", label: "Produto ou serviço", type: "text" },
      { key: "start_date", label: "Início", type: "date" },
      { key: "end_date", label: "Encerramento", type: "date" },
      { key: "budget", label: "Orçamento (R$)", type: "number", required: true },
      { key: "spent", label: "Investimento realizado (R$)", type: "number", required: true },
      { key: "status", label: "Status", type: "select", options: CAMPAIGN_STATUS, required: true },
      { key: "channels", label: "Canais de divulgação", type: "tags", options: CHANNELS },
      { key: "description", label: "Descrição", type: "textarea" },
      { key: "goals", label: "Metas", type: "textarea" },
      { key: "results", label: "Resultados", type: "textarea" },
    ]}
    columns={[
      { key: "name", label: "Campanha", render: (r) => <div><div className="font-medium">{r.name}</div><div className="text-xs text-muted-foreground">{labelOf(OBJECTIVES, r.objective)}</div></div> },
      { key: "segment", label: "Segmento" },
      { key: "period", label: "Período", render: (r) => `${fmtDate(r.start_date)} → ${fmtDate(r.end_date)}` },
      { key: "budget", label: "Orçado / Investido", render: (r) => `${brl(Number(r.budget))} / ${brl(Number(r.spent))}` },
      { key: "partners", label: "Embaixadores", render: (r) => <PartnerLinks campaignId={r.id} /> },
      { key: "status", label: "Status", render: (r) => labelOf(CAMPAIGN_STATUS, r.status) },
    ]}
  />
);
export default Campanhas;
