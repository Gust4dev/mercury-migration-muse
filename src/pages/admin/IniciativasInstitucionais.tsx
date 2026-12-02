import { useCallback, useEffect, useState } from 'react';
import { Pencil, Plus, Save, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { indicatorSegments } from '@/lib/institutional/indicators';
import { initiativeStatuses, type Initiative } from '@/lib/institutional/initiatives';
import { useToast } from '@/hooks/use-toast';
const blank = { id: '', name: '', description: '', segment: 'glp', status: 'development', destination: '', sort_order: 0, published: false };
const destinations = ['/comunidade','/tecnologia','/solucoes/gestao-de-trafego','/loja/segmento/revenda-de-gas','/sobre','/contato'];
export default function IniciativasInstitucionais() {
  const { toast } = useToast();
  const [rows, setRows] = useState<Initiative[]>([]);
  const [form, setForm] = useState({ ...blank });
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const load = useCallback(async () => {
    const { data, error } = await supabase.from('institutional_initiatives').select('*').order('sort_order');
    if (error) setError('Não foi possível carregar as iniciativas.'); else setRows(data ?? []);
  }, []);
  useEffect(() => { void load(); }, [load]);
  const save = async (event: React.FormEvent) => {
    event.preventDefault(); setSaving(true);
    const { id, ...values } = form;
    const payload = { ...values, name: values.name.trim(), description: values.description.trim(), destination: values.destination || null };
    const { error } = id ? await supabase.from('institutional_initiatives').update(payload).eq('id',id) : await supabase.from('institutional_initiatives').insert(payload);
    setSaving(false);
    if (error) { setError('Não foi possível salvar. Verifique os campos e suas permissões.'); return; }
    setError(''); setEditing(false); void load(); toast({ title: 'Iniciativa atualizada' });
  };
  const remove = async (id: string) => {
    if (!window.confirm('Excluir esta iniciativa?')) return;
    const { error } = await supabase.from('institutional_initiatives').delete().eq('id',id);
    if (error) setError('Não foi possível excluir a iniciativa.'); else void load();
  };
  const input = 'mt-1 h-10 w-full rounded-md border border-border bg-background px-3 text-sm';
  return <div className="space-y-6"><div className="flex flex-wrap items-center justify-between gap-3"><h1 className="text-2xl font-bold">Iniciativas Institucionais</h1><Button onClick={() => { setForm({ ...blank }); setEditing(true); }}><Plus size={16}/>Nova iniciativa</Button></div>
    {error && <p className="text-destructive" role="alert">{error}</p>}
    {editing && <form onSubmit={save} className="grid gap-4 rounded-lg border border-border bg-card p-4 sm:grid-cols-2">
      <label className="text-sm">Nome<input className={input} required maxLength={120} value={form.name} onChange={e => setForm({ ...form,name:e.target.value })}/></label>
      <label className="text-sm">Segmento<select className={input} value={form.segment} onChange={e => setForm({ ...form,segment:e.target.value })}>{Object.entries(indicatorSegments).map(([key,label]) => <option key={key} value={key}>{label}</option>)}</select></label>
      <label className="text-sm sm:col-span-2">Descrição<textarea className="mt-1 min-h-24 w-full rounded-md border border-border bg-background p-3 text-sm" required maxLength={2000} value={form.description} onChange={e => setForm({ ...form,description:e.target.value })}/></label>
      <label htmlFor="initiative-status" className="text-sm">Estágio<select id="initiative-status" aria-label="Estágio" className={input} value={form.status} onChange={e => setForm({ ...form,status:e.target.value })}>{Object.entries(initiativeStatuses).map(([key,label]) => <option key={key} value={key}>{label}</option>)}</select></label>
      <label className="text-sm">Página relacionada<select className={input} value={form.destination} onChange={e => setForm({ ...form,destination:e.target.value })}><option value="">Sem link</option>{destinations.map(path => <option key={path} value={path}>{path}</option>)}</select></label>
      <label className="text-sm">Ordem de exibição<input className={input} required type="number" step="1" value={form.sort_order} onChange={e => setForm({ ...form,sort_order:Number(e.target.value) })}/></label>
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.published} onChange={e => setForm({ ...form,published:e.target.checked })}/>Visível ao público</label>
      <div className="flex gap-2 sm:col-span-2"><Button type="submit" disabled={saving}><Save size={16}/>{saving ? 'Salvando...' : 'Salvar iniciativa'}</Button><Button type="button" variant="outline" onClick={() => setEditing(false)}>Cancelar</Button></div>
    </form>}
    <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr className="border-b border-border"><th className="p-3">Iniciativa</th><th className="p-3">Segmento</th><th className="p-3">Estágio</th><th className="p-3">Visibilidade</th><th className="p-3">Ações</th></tr></thead><tbody>{rows.map(row => <tr key={row.id} className="border-b border-border"><td className="p-3">{row.name}</td><td className="p-3">{indicatorSegments[row.segment as keyof typeof indicatorSegments]}</td><td className="p-3">{initiativeStatuses[row.status as keyof typeof initiativeStatuses]}</td><td className="p-3">{row.published ? 'Publicado' : 'Rascunho'}</td><td className="p-3"><div className="flex gap-1"><Button variant="ghost" size="icon" title="Editar iniciativa" aria-label={`Editar ${row.name}`} onClick={() => { setForm({ ...row,destination:row.destination ?? '' }); setEditing(true); }}><Pencil size={16}/></Button><Button variant="ghost" size="icon" title="Excluir iniciativa" aria-label={`Excluir ${row.name}`} onClick={() => void remove(row.id)}><Trash2 size={16}/></Button></div></td></tr>)}</tbody></table></div>
  </div>;
}
