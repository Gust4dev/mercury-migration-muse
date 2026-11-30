import { useState } from "react";
import EntityManager from "./EntityManager";
import { CONTENT_TYPES, DELIVERY_STATUS, fmtDate, labelOf } from "./options";
import { usePartnerOptions } from "./usePartnerOptions";

const today = () => new Date().toISOString().slice(0, 10);

const Entregas = () => {
  const { partners, campaigns } = usePartnerOptions();
  const [rows, setRows] = useState<any[]>([]);
  const done = rows.filter((r) => r.status === "realizada" || r.status === "aprovada").length;
  const late = rows.filter((r) => r.status === "pendente" && r.due_date && r.due_date < today()).length;
  const pend = rows.filter((r) => r.status === "pendente").length;
  const kpis = [["Previstas", rows.length], ["Realizadas", done], ["Pendentes", pend], ["Atrasadas", late], ["Cumprimento", rows.length ? `${Math.round((done / rows.length) * 100)}%` : "—"]];
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {kpis.map(([l, v]) => <div key={l} className="rounded-lg border border-border bg-card p-3"><div className="text-xs text-muted-foreground">{l}</div><div className="text-xl font-bold">{v}</div></div>)}
      </div>
      <EntityManager
        table="partner_deliverables" title="Entregas e obrigações" subtitle="Conteúdos previstos e realizados por embaixador."
        order="due_date" onRows={setRows}
        defaults={{ status: "pendente", content_type: "stories" }}
        fields={[
          { key: "partner_id", label: "Embaixador", type: "select", options: partners, required: true },
          { key: "campaign_id", label: "Campanha", type: "select", options: campaigns },
          { key: "content_type", label: "Tipo de conteúdo", type: "select", options: CONTENT_TYPES, required: true },
          { key: "status", label: "Status de aprovação", type: "select", options: DELIVERY_STATUS, required: true },
          { key: "due_date", label: "Data prevista", type: "date" },
          { key: "done_date", label: "Data realizada", type: "date" },
          { key: "post_url", label: "Link da publicação", type: "url" },
          { key: "evidence_url", label: "Evidência / captura (URL)", type: "url" },
          { key: "notes", label: "Observações", type: "textarea" },
        ]}
        columns={[
          { key: "partner_id", label: "Embaixador", render: (r) => labelOf(partners, r.partner_id) },
          { key: "content_type", label: "Conteúdo", render: (r) => labelOf(CONTENT_TYPES, r.content_type) },
          { key: "due_date", label: "Prevista", render: (r) => fmtDate(r.due_date) },
          { key: "done_date", label: "Realizada", render: (r) => fmtDate(r.done_date) },
          { key: "post_url", label: "Publicação", render: (r) => r.post_url ? <a className="underline" href={r.post_url} target="_blank" rel="noreferrer">abrir</a> : "—" },
          { key: "status", label: "Status", render: (r) => r.status === "pendente" && r.due_date && r.due_date < today() ? <span className="text-destructive">Atrasada</span> : labelOf(DELIVERY_STATUS, r.status) },
        ]}
      />
    </div>
  );
};
export default Entregas;
