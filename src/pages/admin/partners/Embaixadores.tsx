import EntityManager from "./EntityManager";
import { COMPENSATION, PARTNER_STATUS, SEGMENTS, fmtDate, labelOf } from "./options";
import { brl } from "@/lib/loja/pricing";

const Embaixadores = () => (
  <EntityManager
    table="partners" title="Embaixadores" subtitle="Parceiros, influenciadores e embaixadores da Mercury."
    order="full_name" searchKeys={["full_name", "trade_name", "instagram", "city"]}
    defaults={{ status: "ativo", compensation_type: "mensal", contract_value: 0, segments: [] }}
    fields={[
      { key: "full_name", label: "Nome completo", type: "text", required: true },
      { key: "trade_name", label: "Nome comercial", type: "text" },
      { key: "photo_url", label: "Fotografia (URL)", type: "url" },
      { key: "email", label: "E-mail", type: "email" },
      { key: "whatsapp", label: "WhatsApp", type: "text" },
      { key: "instagram", label: "Instagram", type: "text" },
      { key: "tiktok", label: "TikTok", type: "text" },
      { key: "youtube", label: "YouTube", type: "text" },
      { key: "city", label: "Cidade", type: "text" },
      { key: "state", label: "Estado (UF)", type: "text" },
      { key: "followers", label: "Seguidores", type: "number", help: "Quando informado pelo parceiro." },
      { key: "status", label: "Status da parceria", type: "select", options: PARTNER_STATUS, required: true },
      { key: "segments", label: "Segmentos de atuação", type: "tags", options: SEGMENTS },
      { key: "start_date", label: "Início da parceria", type: "date" },
      { key: "end_date", label: "Encerramento previsto", type: "date" },
      { key: "compensation_type", label: "Tipo de remuneração", type: "select", options: COMPENSATION, required: true },
      { key: "contract_value", label: "Valor contratado (R$)", type: "number", required: true },
      { key: "payment_frequency", label: "Periodicidade de pagamento", type: "text", help: "Ex.: todo dia 5, semanal às sextas." },
      { key: "commission_percent", label: "Comissão variável (%)", type: "number" },
      { key: "goals", label: "Metas de divulgação", type: "textarea" },
      { key: "obligations", label: "Obrigações contratuais", type: "textarea" },
      { key: "non_financial", label: "Contrapartidas não financeiras", type: "textarea", help: "Não entram como desembolso financeiro." },
      { key: "notes", label: "Observações", type: "textarea" },
    ]}
    columns={[
      { key: "full_name", label: "Embaixador", render: (r) => <div><div className="font-medium">{r.trade_name || r.full_name}</div><div className="text-xs text-muted-foreground">{r.instagram ?? ""}</div></div> },
      { key: "segments", label: "Segmentos", render: (r) => (r.segments ?? []).join(", ") || "—" },
      { key: "compensation_type", label: "Remuneração", render: (r) => `${labelOf(COMPENSATION, r.compensation_type)} · ${brl(Number(r.contract_value))}` },
      { key: "start_date", label: "Período", render: (r) => `${fmtDate(r.start_date)} → ${fmtDate(r.end_date)}` },
      { key: "status", label: "Status", render: (r) => labelOf(PARTNER_STATUS, r.status) },
    ]}
  />
);
export default Embaixadores;
