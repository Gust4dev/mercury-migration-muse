import { useCallback, useEffect, useState } from 'react';
import { ExternalLink, RefreshCw, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import type { Tables } from '@/integrations/supabase/types';
type Status = { state: Tables<'indexnow_state'>; history: Tables<'indexnow_history'>[]; queue: Tables<'indexnow_queue'>[]; keyLocation: string; origin: string; webhookConfigured: boolean; totalSent: number; uniqueSent: number; lastSent: string | null };
const labels: Record<string,string> = { accepted:'Recebido pela API',verification_pending:'Validação pendente na API',retry:'Aguardando nova tentativa',error:'Erro',blocked:'Bloqueado antes do envio' };
export default function SeoIndexacao() {
  const [data,setData]=useState<Status|null>(null);const [url,setUrl]=useState('');const [busy,setBusy]=useState(false);const [message,setMessage]=useState('');const [error,setError]=useState('');
  const load=useCallback(async()=>{
    const {data,error}=await supabase.functions.invoke('indexnow',{body:{action:'status'}});
    if(error||data?.error)setError(data?.error??'Não foi possível consultar a integração.');else setData(data);
  },[]);
  useEffect(()=>{void load();},[load]);
  const send=async(action:'url'|'sitemap'|'retry'|'reconcile')=>{
    if(action==='sitemap'&&!window.confirm('Notificar todas as URLs públicas elegíveis do sitemap? Envios recentes serão ignorados.'))return;
    setBusy(true);setError('');setMessage('');
    const result=await supabase.functions.invoke('indexnow',{body:{action,...(action==='url'?{url}: {})}});
    let answer=result.data;
    if(result.error?.context instanceof Response){try{answer=await result.error.context.json();}catch{/* fallback */}}
    if(result.error||answer?.error)setError(answer?.error??'Não foi possível enviar. Consulte o histórico.');else setMessage(answer?.message??'Verificação concluída.');
    setBusy(false);await load();
  };
  const pending=data?.queue.filter(row=>row.revision>row.sent_revision)??[];
  return <div className="space-y-6">
    <div className="flex flex-wrap items-center justify-between gap-3"><h1 className="text-2xl font-bold">SEO e Indexação</h1><Button variant="outline" disabled={busy} onClick={()=>void load()}><RefreshCw size={16}/>Atualizar</Button></div>
    {error&&<p role="alert" className="rounded-md border border-destructive p-3 text-sm text-destructive">{error}</p>}
    {message&&<p role="status" className="rounded-md border border-border p-3 text-sm">{message}</p>}
    {!data?<p role="status">Carregando integração...</p>:<>
      <dl className="grid gap-4 border-y border-border py-5 sm:grid-cols-2 xl:grid-cols-4">
        <div><dt className="text-sm text-muted-foreground">IndexNow</dt><dd className="mt-1 font-semibold">{data.state.verification==='verified'?'Chave validada':data.state.verification==='blocked'?'Publicação/configuração pendente':'Validação ainda não realizada'}</dd></div>
        <div><dt className="text-sm text-muted-foreground">URLs notificadas</dt><dd className="mt-1 text-2xl font-semibold">{data.totalSent}</dd><dd className="text-xs text-muted-foreground">{data.uniqueSent} URLs distintas</dd></div>
        <div><dt className="text-sm text-muted-foreground">Último envio recebido</dt><dd className="mt-1 font-semibold">{data.lastSent?new Date(data.lastSent).toLocaleString('pt-BR'):'Nenhum envio recebido'}</dd></div>
        <div><dt className="text-sm text-muted-foreground">Alterações pendentes</dt><dd className="mt-1 text-2xl font-semibold">{pending.length}</dd></div>
      </dl>
      <div className="space-y-2 text-sm"><p>Domínio canônico: <a href={data.origin} target="_blank" rel="noreferrer" className="underline break-all">{data.origin}</a></p><p>Validação: <a href={data.keyLocation} target="_blank" rel="noreferrer" className="underline break-all">arquivo público da chave</a></p><p>Publicações na Vercel: {data.webhookConfigured?'assinatura configurada':'webhook externo pendente'}</p>{data.state.last_error&&<p className="text-destructive">{data.state.last_error}</p>}</div>
      <form onSubmit={e=>{e.preventDefault();void send('url');}} className="space-y-3 border-t border-border pt-5"><h2 className="text-lg font-semibold">Notificação manual</h2><label className="block text-sm">URL pública<input type="url" required aria-label="URL pública" value={url} onChange={e=>setUrl(e.target.value)} placeholder={`${data.origin}/segmentos/glp`} className="mt-1 h-10 w-full rounded-md border border-border bg-background px-3" /></label><Button type="submit" disabled={busy||!url}><Send size={16}/>Enviar URL</Button></form>
      <div className="flex flex-wrap gap-2"><Button variant="outline" disabled={busy} onClick={()=>void send('sitemap')}><Send size={16}/>Enviar URLs do sitemap</Button><Button variant="outline" disabled={busy||!pending.length} onClick={()=>void send('retry')}><RefreshCw size={16}/>Reprocessar pendentes</Button><Button variant="outline" disabled={busy} onClick={()=>void send('reconcile')}><RefreshCw size={16}/>Verificar conteúdo publicado</Button></div>
      <div className="flex flex-wrap gap-3 border-y border-border py-4"><Button variant="outline" asChild><a href="https://search.google.com/search-console?resource_id=sc-domain%3Amercurygestora.com.br" target="_blank" rel="noreferrer"><ExternalLink size={16}/>Google Search Console</a></Button><Button variant="outline" asChild><a href="https://www.bing.com/webmasters/" target="_blank" rel="noreferrer"><ExternalLink size={16}/>Bing Webmaster Tools</a></Button></div>
      <section><h2 className="mb-3 text-lg font-semibold">Histórico de notificações</h2>{!data.history.length?<p className="text-sm text-muted-foreground">Nenhuma notificação registrada.</p>:<div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr className="border-b border-border"><th className="p-2">Data</th><th className="p-2">URLs</th><th className="p-2">Origem</th><th className="p-2">Resultado</th><th className="p-2">HTTP</th><th className="p-2">Resposta</th></tr></thead><tbody>{data.history.map(row=><tr key={row.id} className="border-b border-border align-top"><td className="p-2 whitespace-nowrap">{new Date(row.created_at).toLocaleString('pt-BR')}</td><td className="p-2"><details><summary className="cursor-pointer">{Array.isArray(row.urls)?row.urls.length:0} URLs</summary><div className="mt-2 max-w-sm break-all text-xs">{Array.isArray(row.urls)&&row.urls.map((url,i)=><p key={i}>{String(url)}</p>)}</div></details></td><td className="p-2">{row.reason}</td><td className="p-2">{labels[row.state]??row.state}</td><td className="p-2">{row.api_status??'—'}</td><td className="p-2"><p className="max-w-sm break-words">{row.response??'—'}</p></td></tr>)}</tbody></table></div>}</section>
      {!!pending.length&&<section><h2 className="mb-3 text-lg font-semibold">Fila e erros</h2><div className="space-y-3">{pending.map(row=><div key={row.url} className="border-b border-border pb-3 text-sm"><p className="break-all">{row.url}</p><p className="text-muted-foreground">{row.reason} · {row.attempts} tentativas · próxima tentativa elegível: {new Date(row.next_attempt_at).toLocaleString('pt-BR')}</p>{row.last_error&&<p className="break-words text-destructive">{row.last_error}</p>}</div>)}</div></section>}
    </>}
  </div>;
}
