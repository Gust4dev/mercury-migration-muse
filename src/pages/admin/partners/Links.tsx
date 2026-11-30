import { useEffect, useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { Copy, CopyPlus, Download, Power, QrCode } from "lucide-react";
import EntityManager from "./EntityManager";
import { CHANNELS, CONTENT_TYPES, SEGMENTS, fmtDate, labelOf } from "./options";
import { usePartnerOptions } from "./usePartnerOptions";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

export const SHORT_BASE = "https://mercurygestora.com.br/r/";
const DESTINATIONS = [
  ["/", "Página inicial"], ["/comunidade", "Comunidade GLP Brasil"], ["/loja", "Loja Creatto"],
  ["/segmentos/glp", "Mercury GLP"], ["/segmentos/farma", "Mercury Farma"], ["/segmentos/auto", "Mercury Auto"],
  ["/tecnologia", "Mercury Nexus"], ["/vendimais", "Vendi.Mais"], ["/solucoes", "Soluções"],
  ["https://wa.me/556293618627", "WhatsApp comercial"],
].map(([value, label]) => ({ value, label }));

const Stats = ({ id }: { id: string }) => {
  const [s, setS] = useState<{ total: number; valid: number; uniq: number } | null>(null);
  useEffect(() => {
    supabase.from("link_clicks").select("visitor_id,is_bot,is_admin").eq("link_id", id).limit(10000).then(({ data }) => {
      const v = (data ?? []).filter((c) => !c.is_bot && !c.is_admin);
      setS({ total: data?.length ?? 0, valid: v.length, uniq: new Set(v.map((c) => c.visitor_id)).size });
    });
  }, [id]);
  if (!s) return <span className="text-muted-foreground">…</span>;
  return <span className="whitespace-nowrap text-xs">{s.valid} válidos · {s.uniq} únicos<span className="text-muted-foreground"> · {s.total} total</span></span>;
};

const Actions = ({ row, reload }: { row: any; reload: () => void }) => {
  const { toast } = useToast();
  const [qr, setQr] = useState(false);
  const url = SHORT_BASE + row.slug;
  const download = () => {
    const c = document.getElementById(`qr-${row.id}`) as HTMLCanvasElement | null;
    if (!c) return;
    const a = document.createElement("a"); a.href = c.toDataURL("image/png"); a.download = `qr-${row.slug}.png`; a.click();
  };
  const toggle = async () => {
    await supabase.from("tracked_links").update({ status: row.status === "ativo" ? "inativo" : "ativo" }).eq("id", row.id); reload();
  };
  const duplicate = async () => {
    const { id: _i, created_at: _c, updated_at: _u, ...rest } = row;
    const { error } = await supabase.from("tracked_links").insert({ ...rest, name: `${row.name} (cópia)`, slug: `${row.slug}-${Math.random().toString(36).slice(2, 6)}` });
    if (error) toast({ title: "Erro ao duplicar", description: error.message, variant: "destructive" }); else reload();
  };
  const btn = "p-1 text-muted-foreground hover:text-foreground";
  return (
    <div className="flex items-center gap-1">
      <button className={btn} aria-label="Copiar link" onClick={() => { navigator.clipboard.writeText(url); toast({ title: "Link copiado" }); }}><Copy className="h-4 w-4" /></button>
      <button className={btn} aria-label="QR Code" onClick={() => setQr(!qr)}><QrCode className="h-4 w-4" /></button>
      <button className={btn} aria-label="Duplicar" onClick={duplicate}><CopyPlus className="h-4 w-4" /></button>
      <button className={btn} aria-label={row.status === "ativo" ? "Desativar" : "Ativar"} onClick={toggle}><Power className={`h-4 w-4 ${row.status === "ativo" ? "text-green-600" : ""}`} /></button>
      {qr && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/50" onClick={() => setQr(false)}>
          <div className="space-y-3 rounded-lg bg-white p-5 text-center text-black" onClick={(e) => e.stopPropagation()}>
            <QRCodeCanvas id={`qr-${row.id}`} value={url} size={240} includeMargin />
            <div className="text-xs">{url}</div>
            <button onClick={download} className="inline-flex items-center gap-1 rounded-md bg-black px-3 py-2 text-sm text-white"><Download className="h-4 w-4" /> Baixar PNG</button>
          </div>
        </div>
      )}
    </div>
  );
};

const Links = () => {
  const { partners, campaigns } = usePartnerOptions();
  const [key, setKey] = useState(0);
  const reload = () => setKey((k) => k + 1);
  return (
    <EntityManager
      key={key}
      table="tracked_links" title="Links rastreáveis" subtitle={`Links curtos no formato ${SHORT_BASE}nome. O destino pode mudar sem alterar o link divulgado.`}
      searchKeys={["name", "slug"]}
      defaults={{ status: "ativo", destination_url: "/comunidade", utm: {} }}
      fields={[
        { key: "name", label: "Nome do link", type: "text", required: true },
        { key: "slug", label: "Slug personalizado", type: "text", required: true, help: "Letras minúsculas, números e hífen. Ex.: karol-glp" },
        { key: "destination_url", label: "Destino", type: "select", options: DESTINATIONS, required: true, help: "Páginas do site ou WhatsApp comercial." },
        { key: "partner_id", label: "Embaixador", type: "select", options: partners },
        { key: "campaign_id", label: "Campanha", type: "select", options: campaigns },
        { key: "segment", label: "Segmento", type: "select", options: SEGMENTS.map((s) => ({ value: s, label: s })) },
        { key: "channel", label: "Canal", type: "select", options: CHANNELS.map((s) => ({ value: s, label: s })) },
        { key: "content_type", label: "Tipo de conteúdo", type: "select", options: CONTENT_TYPES },
        { key: "product", label: "Produto ou serviço", type: "text" },
        { key: "expires_at", label: "Expira em (opcional)", type: "date" },
        { key: "status", label: "Status", type: "select", options: [{ value: "ativo", label: "Ativo" }, { value: "inativo", label: "Inativo" }, { value: "arquivado", label: "Arquivado" }], required: true },
        { key: "notes", label: "Observações", type: "textarea" },
      ]}
      columns={[
        { key: "name", label: "Link", render: (r) => <div><div className="font-medium">{r.name}</div><div className="text-xs text-muted-foreground">/r/{r.slug} → {labelOf(DESTINATIONS, r.destination_url)}</div></div> },
        { key: "partner_id", label: "Embaixador", render: (r) => r.partner_id ? labelOf(partners, r.partner_id) : "—" },
        { key: "campaign_id", label: "Campanha", render: (r) => r.campaign_id ? labelOf(campaigns, r.campaign_id) : "—" },
        { key: "clicks", label: "Cliques", render: (r) => <Stats id={r.id} /> },
        { key: "status", label: "Status", render: (r) => <span>{r.status}{r.expires_at ? <span className="block text-xs text-muted-foreground">até {fmtDate(r.expires_at)}</span> : null}</span> },
        { key: "actions", label: "", render: (r) => <Actions row={r} reload={reload} /> },
      ]}
    />
  );
};
export default Links;
