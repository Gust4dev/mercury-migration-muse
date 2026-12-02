import { useCallback, useEffect, useState } from 'react';
import { History, Pencil, Plus, Save, Trash2, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { formatIndicator, indicatorPages, indicatorSegments, publicationError, type Indicator } from '@/lib/institutional/indicators';
import type { Tables } from '@/integrations/supabase/types';

type HistoryRow = Tables<'institutional_indicator_history'>;
const blank = { id: '', name: '', value: '', prefix: '', suffix: '', description: '', source: '', methodology: '', last_updated: '', segment: 'glp', sort_order: 0, pages: [] as string[], published: false };
export default function IndicadoresInstitucionais() {
  const { toast } = useToast();
  const [rows, setRows] = useState<Indicator[]>([]);
  const [filter, setFilter] = useState('all');
  const [form, setForm] = useState({ ...blank });
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [busy, setBusy] = useState(true);
  const [history, setHistory] = useState<HistoryRow[] | null>(null);
  const [error, setError] = useState('');
  const load = useCallback(async () => {
    setBusy(true);
    const { data, error } = await supabase.from('institutional_indicators').select('*').order('sort_order').order('name');
    if (error) setError('Não foi possível carregar os indicadores. Tente novamente.');
    else { setRows(data ?? []); setError(''); }
    setBusy(false);
  }, []);
  useEffect(() => { void load(); }, [load]);
  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    const { id, ...values } = form;
    const payload = { ...values, value: Number(form.value), name: form.name.trim(), last_updated: form.last_updated || null };
    const message = publicationError(payload);
    if (!form.value.trim() || !Number.isFinite(payload.value) || message) { setError(message ?? 'Informe um valor numérico válido.'); return; }
    setSaving(true);
    const { error } = id ? await supabase.from('institutional_indicators').update(payload).eq('id', id) : await supabase.from('institutional_indicators').insert(payload);
    setSaving(false);
    if (error) { setError('Não foi possível salvar. Verifique os campos e sua permissão de administrador.'); return; }
    toast({ title: payload.published ? 'Indicador publicado' : 'Rascunho salvo' });
    setEditing(false); setForm({ ...blank }); void load();
  };
  const remove = async (id: string) => {
    if (!window.confirm('Excluir este indicador? O histórico será preservado.')) return;
    const { error } = await supabase.from('institutional_indicators').delete().eq('id', id);
    if (error) setError('Não foi possível excluir o indicador.'); else { toast({ title: 'Indicador excluído' }); void load(); }
  };
  const showHistory = async (id?: string) => {
    let query = supabase.from('institutional_indicator_history').select('*').order('created_at', { ascending: false }).limit(200);
    if (id) query = query.eq('indicator_id', id);
    const { data, error } = await query;
    if (error) setError('Não foi possível carregar o histórico.'); else setHistory(data ?? []);
  };
  const input = 'mt-1 h-10 w-full rounded-md border border-border bg-background px-3 text-sm';
  const update = (key: keyof typeof form, value: string | number | boolean | string[]) => setForm(current => ({ ...current, [key]: value }));
  return <div className="space-y-6">
    <div className="flex flex-wrap items-center justify-between gap-3"><h1 className="text-2xl font-bold">Indicadores Institucionais</h1><div className="flex gap-2"><Button variant="outline" onClick={() => void showHistory()}><History size={16} /> Histórico</Button><Button onClick={() => { setEditing(true); setForm({ ...blank }); setError(''); }}><Plus size={16} /> Novo indicador</Button></div></div>
    {error && <p role="alert" className="text-sm text-destructive">{error} <Button variant="ghost" onClick={() => void load()}>Tentar novamente</Button></p>}
    <label className="block max-w-xs text-sm">Segmento<select aria-label="Filtrar segmento" className={input} value={filter} onChange={e => setFilter(e.target.value)}><option value="all">Todos os segmentos</option>{Object.entries(indicatorSegments).map(([key, label]) => <option key={key} value={key}>{label}</option>)}</select></label>
    {editing && <form onSubmit={save} className="grid gap-4 rounded-lg border border-border bg-card p-4 sm:grid-cols-2 lg:grid-cols-3">
      <h2 className="text-lg font-semibold sm:col-span-2 lg:col-span-3">{form.id ? 'Editar indicador' : 'Novo indicador'}</h2>
      <label className="text-sm">Nome do indicador<input className={input} value={form.name} onChange={e => update('name', e.target.value)} required maxLength={120} /></label>
      <label className="text-sm">Valor numérico<input className={input} type="number" step="0.0001" value={form.value} onChange={e => update('value', e.target.value)} required /></label>
      <label className="text-sm">Segmento relacionado<select className={input} value={form.segment} onChange={e => update('segment', e.target.value)}>{Object.entries(indicatorSegments).map(([key, label]) => <option key={key} value={key}>{label}</option>)}</select></label>
      <label className="text-sm">Prefixo<input className={input} value={form.prefix} onChange={e => update('prefix', e.target.value)} maxLength={16} /></label>
      <label className="text-sm">Sufixo<input className={input} value={form.suffix} onChange={e => update('suffix', e.target.value)} maxLength={24} /></label>
      <label className="text-sm">Ordem de exibição<input className={input} type="number" step="1" value={form.sort_order} onChange={e => update('sort_order', Number(e.target.value))} required /></label>
      {(['description','source','methodology'] as const).map(key => <label key={key} className="text-sm">{{ description: 'Descrição', source: 'Fonte da informação', methodology: 'Metodologia de apuração' }[key]}<textarea className="mt-1 min-h-24 w-full rounded-md border border-border bg-background px-3 py-2 text-sm" value={form[key]} onChange={e => update(key, e.target.value)} required={form.published} maxLength={key === 'methodology' ? 4000 : 2000} /></label>)}
      <label className="text-sm">Data da última atualização<input className={input} type="date" value={form.last_updated} onChange={e => update('last_updated', e.target.value)} required={form.published} /></label>
      <fieldset className="sm:col-span-2"><legend className="text-sm">Páginas em que deverá aparecer</legend><div className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">{indicatorPages.map(([path,label]) => <label key={path} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.pages.includes(path)} onChange={e => update('pages', e.target.checked ? [...form.pages,path] : form.pages.filter(p => p !== path))} />{label}</label>)}</div></fieldset>
      <label className="flex items-center gap-2 text-sm sm:col-span-2 lg:col-span-3"><input type="checkbox" checked={form.published} onChange={e => update('published', e.target.checked)} />Publicado e visível ao público</label>
      <div className="flex gap-2 sm:col-span-2 lg:col-span-3"><Button type="submit" disabled={saving}><Save size={16} />{saving ? 'Salvando...' : 'Salvar indicador'}</Button><Button type="button" variant="outline" onClick={() => setEditing(false)}>Cancelar</Button></div>
    </form>}
    {busy ? <p role="status">Carregando indicadores...</p> : <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr className="border-b border-border"><th className="p-3">Indicador</th><th className="p-3">Segmento</th><th className="p-3">Valor</th><th className="p-3">Visibilidade</th><th className="p-3">Ações</th></tr></thead><tbody>{rows.filter(row => filter === 'all' || row.segment === filter).map(row => <tr key={row.id} className="border-b border-border"><td className="p-3">{row.name}</td><td className="p-3">{indicatorSegments[row.segment as keyof typeof indicatorSegments]}</td><td className="p-3 whitespace-nowrap">{formatIndicator(row.value, row.prefix, row.suffix)}</td><td className="p-3">{row.published ? 'Publicado' : 'Rascunho'}</td><td className="p-3"><div className="flex gap-1"><Button variant="ghost" size="icon" title="Editar indicador" aria-label={`Editar ${row.name}`} onClick={() => { setForm({ ...row, value: String(row.value), last_updated: row.last_updated ?? '' }); setEditing(true); setError(''); }}><Pencil size={16} /></Button><Button variant="ghost" size="icon" title="Histórico" aria-label={`Histórico de ${row.name}`} onClick={() => void showHistory(row.id)}><History size={16} /></Button><Button variant="ghost" size="icon" title="Excluir indicador" aria-label={`Excluir ${row.name}`} onClick={() => void remove(row.id)}><Trash2 size={16} /></Button></div></td></tr>)}</tbody></table>{!rows.length && <p className="py-8 text-muted-foreground">Nenhum indicador cadastrado.</p>}</div>}
    {history && <section className="border-t border-border pt-6"><div className="flex justify-between"><h2 className="text-xl font-semibold">Histórico de alterações</h2><Button variant="ghost" size="icon" aria-label="Fechar histórico" onClick={() => setHistory(null)}><X size={18}/></Button></div>{!history.length && <p className="mt-4">Nenhuma alteração registrada.</p>}{history.map(entry => <details key={entry.id} className="border-b border-border py-4"><summary className="cursor-pointer">{{ INSERT: 'Criação', UPDATE: 'Alteração', DELETE: 'Exclusão' }[entry.action]} · {new Date(entry.created_at).toLocaleString('pt-BR')}</summary><p className="mt-2 break-all text-xs text-muted-foreground">Administrador: {entry.actor_id ?? 'Operação de sistema'}</p><div className="mt-3 grid gap-3 md:grid-cols-2">{([['Antes',entry.before_data],['Depois',entry.after_data]] as const).map(([label,data]) => <div key={label}><h3 className="font-semibold">{label}</h3><pre className="mt-2 max-h-80 overflow-auto rounded bg-secondary p-3 text-xs whitespace-pre-wrap break-words">{data ? JSON.stringify(data,null,2) : '—'}</pre></div>)}</div></details>)}</section>}
  </div>;
}
