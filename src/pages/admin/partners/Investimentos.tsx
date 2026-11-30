import { useState } from "react";
import EntityManager from "./EntityManager";
import { PAYMENT_KIND, fmtDate, labelOf } from "./options";
import { usePartnerOptions } from "./usePartnerOptions";
import { brl } from "@/lib/loja/pricing";

const Investimentos = () => {
  const { partners, campaigns } = usePartnerOptions();
  const [rows, setRows] = useState<any[]>([]);
  const total = rows.reduce((s, r) => s + Number(r.amount), 0);
  const paid = rows.filter((r) => r.paid_at).reduce((s, r) => s + Number(r.amount), 0);
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-3 gap-3">
        {[["Previsto", brl(total)], ["Pago", brl(paid)], ["Pendente", brl(total - paid)]].map(([l, v]) => (
          <div key={l} className="rounded-lg border border-border bg-card p-3"><div className="text-xs text-muted-foreground">{l}</div><div className="text-xl font-bold">{v}</div></div>
        ))}
      </div>
      <EntityManager
        table="partner_payments" title="Investimentos" subtitle="Pagamentos previstos e realizados aos embaixadores. Nenhum pagamento é feito automaticamente."
        order="due_date" onRows={setRows} defaults={{ kind: "contrato", amount: "" }}
        fields={[
          { key: "partner_id", label: "Embaixador", type: "select", options: partners, required: true },
          { key: "campaign_id", label: "Campanha", type: "select", options: campaigns },
          { key: "kind", label: "Tipo", type: "select", options: PAYMENT_KIND, required: true },
          { key: "amount", label: "Valor (R$)", type: "number", required: true },
          { key: "due_date", label: "Vencimento", type: "date" },
          { key: "paid_at", label: "Data do pagamento", type: "date", help: "Deixe vazio enquanto não estiver pago." },
          { key: "receipt_url", label: "Comprovante (URL)", type: "url" },
          { key: "notes", label: "Observações", type: "textarea" },
        ]}
        columns={[
          { key: "partner_id", label: "Embaixador", render: (r) => labelOf(partners, r.partner_id) },
          { key: "kind", label: "Tipo", render: (r) => labelOf(PAYMENT_KIND, r.kind) },
          { key: "amount", label: "Valor", render: (r) => brl(Number(r.amount)) },
          { key: "due_date", label: "Vencimento", render: (r) => fmtDate(r.due_date) },
          { key: "paid_at", label: "Situação", render: (r) => r.paid_at ? `Pago em ${fmtDate(r.paid_at)}` : <span className="text-muted-foreground">Pendente</span> },
        ]}
      />
    </div>
  );
};
export default Investimentos;
