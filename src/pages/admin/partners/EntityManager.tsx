import { useEffect, useMemo, useState } from "react";
import { Pencil, Plus, Trash2, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

export type Field =
  | { key: string; label: string; type: "text" | "email" | "url" | "date" | "textarea"; required?: boolean; help?: string }
  | { key: string; label: string; type: "number"; required?: boolean; help?: string }
  | { key: string; label: string; type: "select"; options: { value: string; label: string }[]; required?: boolean; help?: string }
  | { key: string; label: string; type: "tags"; options: string[]; help?: string };

export interface Column { key: string; label: string; render?: (row: any) => React.ReactNode }

interface Props {
  table: string;
  title: string;
  subtitle?: string;
  fields: Field[];
  columns: Column[];
  defaults: Record<string, any>;
  order?: string;
  select?: string;
  searchKeys?: string[];
  onRows?: (rows: any[]) => void;
  extraFilter?: (row: any) => boolean;
  toolbar?: React.ReactNode;
}

const inputCls = "w-full rounded-md border border-input bg-card px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring";

const EntityManager = ({ table, title, subtitle, fields, columns, defaults, order = "created_at", select = "*", searchKeys = [], onRows, extraFilter, toolbar }: Props) => {
  const { toast } = useToast();
  const [rows, setRows] = useState<any[]>([]);
  const [editing, setEditing] = useState<Record<string, any> | null>(null);
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const { data, error } = await (supabase.from as any)(table).select(select).order(order, { ascending: false });
    if (error) toast({ title: "Erro ao carregar", description: error.message, variant: "destructive" });
    setRows(data ?? []); onRows?.(data ?? []); setLoading(false);
  };
  useEffect(() => { load(); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [table]);

  const filtered = useMemo(() => rows.filter((r) => (!extraFilter || extraFilter(r)) &&
    (!q || searchKeys.some((k) => String(r[k] ?? "").toLowerCase().includes(q.toLowerCase())))), [rows, q, searchKeys, extraFilter]);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    const payload: Record<string, any> = {};
    fields.forEach((f) => {
      const v = editing[f.key];
      if (f.type === "number") payload[f.key] = v === "" || v == null ? (f.required ? 0 : null) : Number(v);
      else if (f.type === "tags") payload[f.key] = v ?? [];
      else payload[f.key] = v === "" ? null : v;
    });
    const q2 = editing.id
      ? (supabase.from as any)(table).update(payload).eq("id", editing.id)
      : (supabase.from as any)(table).insert(payload);
    const { error } = await q2;
    if (error) return toast({ title: "Não foi possível salvar", description: error.message, variant: "destructive" });
    toast({ title: "Salvo" }); setEditing(null); load();
  };

  const remove = async (id: string) => {
    if (!confirm("Excluir este registro definitivamente?")) return;
    const { error } = await (supabase.from as any)(table).delete().eq("id", id);
    if (error) toast({ title: "Erro ao excluir", description: error.message, variant: "destructive" });
    else load();
  };

  const set = (k: string, v: any) => setEditing((p) => ({ ...(p ?? {}), [k]: v }));

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">{title}</h1>
          {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
        </div>
        <div className="flex gap-2">
          {toolbar}
          <button onClick={() => setEditing({ ...defaults })} className="inline-flex items-center gap-1 rounded-md bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground">
            <Plus className="h-4 w-4" /> Novo
          </button>
        </div>
      </div>

      {searchKeys.length > 0 && (
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar..." className={`${inputCls} max-w-sm`} />
      )}

      <div className="overflow-x-auto rounded-lg border border-border bg-card">
        <table className="w-full text-sm">
          <thead className="bg-secondary/60 text-left text-xs uppercase tracking-wide text-muted-foreground">
            <tr>{columns.map((c) => <th key={c.key} className="px-3 py-2 font-medium">{c.label}</th>)}<th className="px-3 py-2" /></tr>
          </thead>
          <tbody>
            {loading && <tr><td colSpan={columns.length + 1} className="px-3 py-6 text-center text-muted-foreground">Carregando...</td></tr>}
            {!loading && filtered.length === 0 && <tr><td colSpan={columns.length + 1} className="px-3 py-6 text-center text-muted-foreground">Nenhum registro ainda.</td></tr>}
            {filtered.map((r) => (
              <tr key={r.id} className="border-t border-border">
                {columns.map((c) => <td key={c.key} className="px-3 py-2 align-top">{c.render ? c.render(r) : (r[c.key] ?? "—")}</td>)}
                <td className="px-3 py-2 text-right whitespace-nowrap">
                  <button onClick={() => setEditing(Object.fromEntries(Object.entries(r).map(([k, v]) => [k, fields.find((f) => f.key === k)?.type === "date" && typeof v === "string" ? v.slice(0, 10) : v])))} aria-label="Editar" className="p-1 text-muted-foreground hover:text-foreground"><Pencil className="h-4 w-4" /></button>
                  <button onClick={() => remove(r.id)} aria-label="Excluir" className="p-1 text-muted-foreground hover:text-destructive"><Trash2 className="h-4 w-4" /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/50 p-4" role="dialog" aria-label={title}>
          <form onSubmit={save} className="mt-8 w-full max-w-2xl space-y-4 rounded-lg border border-border bg-card p-5 text-card-foreground">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold">{editing.id ? "Editar" : "Novo"} — {title}</h2>
              <button type="button" onClick={() => setEditing(null)} aria-label="Fechar"><X className="h-5 w-5" /></button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {fields.map((f) => (
                <label key={f.key} className={`space-y-1 text-sm ${f.type === "textarea" || f.type === "tags" ? "sm:col-span-2" : ""}`}>
                  <span className="font-medium">{f.label}{"required" in f && f.required ? " *" : ""}</span>
                  {f.type === "textarea" ? (
                    <textarea rows={3} className={inputCls} value={editing[f.key] ?? ""} onChange={(e) => set(f.key, e.target.value)} />
                  ) : f.type === "select" ? (
                    <select className={inputCls} required={f.required} value={editing[f.key] ?? ""} onChange={(e) => set(f.key, e.target.value)}>
                      {!f.required && <option value="">—</option>}
                      {f.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                    </select>
                  ) : f.type === "tags" ? (
                    <div className="flex flex-wrap gap-2">
                      {f.options.map((o) => {
                        const on = (editing[f.key] ?? []).includes(o);
                        return (
                          <button type="button" key={o} onClick={() => set(f.key, on ? editing[f.key].filter((x: string) => x !== o) : [...(editing[f.key] ?? []), o])}
                            className={`rounded-full border px-3 py-1 text-xs ${on ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground"}`}>{o}</button>
                        );
                      })}
                    </div>
                  ) : (
                    <input type={f.type} step={f.type === "number" ? "any" : undefined} required={f.required} className={inputCls}
                      value={editing[f.key] ?? ""} onChange={(e) => set(f.key, e.target.value)} />
                  )}
                  {f.help && <span className="block text-xs text-muted-foreground">{f.help}</span>}
                </label>
              ))}
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setEditing(null)} className="rounded-md border border-border px-4 py-2 text-sm">Cancelar</button>
              <button className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Salvar</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default EntityManager;
