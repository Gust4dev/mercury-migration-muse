import { createClient } from 'npm:@supabase/supabase-js@2';
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import { z } from 'npm:zod@3';
import config from './config.json' with { type: 'json' };
import { eligibleUrl, sitemapUrls, STATIC_PATHS, retryDelay, responseState, productionDeployment } from './rules.ts';
const json = (data: unknown, status = 200) => new Response(JSON.stringify(data), {status,headers:{...corsHeaders,'Content-Type':'application/json'}});
const keyLocation = `${config.origin}/${config.key}.txt`;
const Body = z.object({ action: z.enum(['status','url','sitemap','retry','reconcile','wake']), url: z.string().max(2048).optional() });
const Manifest = z.object({version:z.literal(1),entries:z.array(z.object({url:z.string().max(2048),hash:z.string().regex(/^[a-f0-9]{64}$/)})).max(10000),productTemplateHash:z.string().regex(/^[a-f0-9]{64}$/)});
declare const EdgeRuntime: { waitUntil: (promise: Promise<unknown>) => void };
Deno.serve(async req => {
  if(req.method==='OPTIONS') return new Response('ok',{headers:corsHeaders});
  if(req.method!=='POST') return json({error:'Método não permitido.'},405);
  const endpoint=Deno.env.get('SUPABASE_URL'); const service=Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if(!endpoint||!service) return json({error:'Configuração indisponível.'},503);
  const db=createClient(endpoint,service,{auth:{persistSession:false}});
  let claimed=false;
  try {
    const raw=await req.text(); if(raw.length>100000) return json({error:'Requisição muito grande.'},413);
    let input: z.infer<typeof Body>; let deployment=false;
    if(req.headers.has('x-vercel-signature')) {
      const secret=Deno.env.get('VERCEL_WEBHOOK_SECRET'); if(!secret) return json({error:'Webhook da Vercel ainda não configurado.'},503);
      const signature=req.headers.get('x-vercel-signature')??'';
      if(!/^[a-f0-9]{40}$/.test(signature)) return json({error:'Assinatura inválida.'},403);
      const encoder=new TextEncoder();
      const k=await crypto.subtle.importKey('raw',encoder.encode(secret),{name:'HMAC',hash:'SHA-1'},false,['verify']);
      const bytes=new Uint8Array(signature.match(/../g)?.map(v=>parseInt(v,16))??[]);
      if(!await crypto.subtle.verify('HMAC',k,bytes,encoder.encode(raw))) return json({error:'Assinatura inválida.'},403);
      const event=z.object({type:z.string(),payload:z.object({target:z.string().nullable().optional()}).passthrough()}).safeParse(JSON.parse(raw));
      if(!event.success) return json({error:'Evento inválido.'},400);
      if(!productionDeployment(event.data)) return json({ignored:true});
      input={action:'reconcile'}; deployment=true;
    } else {
      const parsed=Body.safeParse(JSON.parse(raw)); if(!parsed.success) return json({error:'Informe uma ação válida.'},400); input=parsed.data;
    }
    // Public wake cannot supply a URL or reconcile source files; it drains only database-created events.
    if(input.action==='wake'&&input.url) return json({error:'URLs não são aceitas neste evento.'},400);
    if(input.action!=='wake'&&!deployment) {
      const auth=req.headers.get('Authorization')??'';
      const {data,error}=await db.auth.getUser(auth.replace(/^Bearer /,''));
      if(error||!data.user) return json({error:'Entre com sua conta.'},401);
      const {data:role,error:roleError}=await db.rpc('has_role',{_user_id:data.user.id,_role:'admin'});
      if(roleError||!role) return json({error:'Somente administradores podem realizar esta ação.'},403);
    }
    if(input.action==='status') {
      const [state,history,pending,stats]=await Promise.all([
        db.from('indexnow_state').select('*').eq('id',1).single(),
        db.from('indexnow_history').select('*').order('created_at',{ascending:false}).limit(100),
        db.from('indexnow_queue').select('*').order('updated_at',{ascending:false}).limit(500),
        db.rpc('indexnow_stats')
      ]);
      if(state.error||history.error||pending.error||stats.error) throw new Error('Falha ao carregar histórico.');
      return json({state:state.data,history:history.data,queue:pending.data,keyLocation,origin:config.origin,webhookConfigured:!!Deno.env.get('VERCEL_WEBHOOK_SECRET'),...stats.data});
    }
    const {data:lock,error:lockError}=await db.rpc('indexnow_claim'); if(lockError) throw new Error('Falha ao reservar envio.');
    if(!lock) return json({message:'Aguarde um minuto entre os envios.',cooldown:true},429); claimed=true;
    const enqueue=async(url:string,reason:string,hash?:string)=>{const {error}=await db.rpc('indexnow_enqueue',{_url:url,_reason:reason,_hash:hash??null});if(error)throw new Error('Não foi possível registrar URL.');};
    let publishedManifest: z.infer<typeof Manifest> | undefined;
    const manifest=async()=>{
      if(publishedManifest)return publishedManifest;
      const response=await fetch(`${config.origin}/indexnow-manifest.json`,{signal:AbortSignal.timeout(15000)});
      if(!response.ok)throw new Error('Manifesto ainda não publicado no domínio oficial.');
      const parsed=Manifest.safeParse(await response.json());if(!parsed.success)throw new Error('Manifesto público inválido.');
      publishedManifest=parsed.data;return publishedManifest;
    };
    const existing=async(url:string)=>{
      const path=new URL(url).pathname;
      if(STATIC_PATHS.includes(path))return true;
      const match=path.match(/^\/loja\/(produto|categoria|segmento)\/(.+)$/);
      if(!match)return (await manifest()).entries.some(entry=>entry.url===url);
      const table=match[1]==='produto'?'products':match[1]==='categoria'?'categories':'segments';
      const {data,error}=await db.from(table).select('id').eq('slug',match[2]).eq('active',true).maybeSingle();
      if(error)throw new Error('Falha ao verificar publicação.');return !!data;
    };
    if(input.action==='url') {
      let path='';try{path=new URL(input.url??'').pathname;}catch{/* invalid URL */}
      const url=eligibleUrl(input.url??'',config.origin,[path]); if(!url||!await existing(url)) return json({error:'URL privada, inexistente, não publicada ou fora do domínio canônico.'},400);
      const {data:row}=await db.from('indexnow_queue').select('*').eq('url',url).maybeSingle();
      if(row&&row.sent_revision===row.revision&&Date.now()-Date.parse(row.updated_at)<3600000) return json({message:'Esta URL já foi notificada recentemente; nenhuma duplicação foi enviada.'});
      await enqueue(url,'manual');
    }
    if(input.action==='sitemap') {
      const response=await fetch(`${config.origin}/sitemap.xml`,{signal:AbortSignal.timeout(15000)});
      if(!response.ok)throw new Error('Sitemap público indisponível.');
      const text=await response.text(); if(text.length>2000000||!text.includes('<urlset'))throw new Error('Sitemap inválido.');
      let paths: string[]=[];try{paths=(await manifest()).entries.map(e=>new URL(e.url).pathname);}catch{/* known public pages remain eligible before manifest publication */}
      for(const url of sitemapUrls(text,config.origin,paths))if(await existing(url)) {
        const {data:row}=await db.from('indexnow_queue').select('*').eq('url',url).maybeSingle();
        if(!row||row.revision>row.sent_revision||Date.now()-Date.parse(row.updated_at)>=3600000)await enqueue(url,'sitemap');
      }
    }
    if(input.action==='reconcile') {
      const published=await manifest();const paths=published.entries.map(e=>new URL(e.url).pathname);
      for(const entry of published.entries) {const url=eligibleUrl(entry.url,config.origin,paths);if(url&&await existing(url))await enqueue(url,'publicação',entry.hash);}
      const {data:state}=await db.from('indexnow_state').select('last_manifest_hash').eq('id',1).single();
      if(state?.last_manifest_hash!==published.productTemplateHash) {
        const {data:products,error}=await db.from('products').select('slug').eq('active',true);if(error)throw new Error('Falha ao carregar produtos públicos.');
        for(const product of products??[]) {const url=eligibleUrl(`${config.origin}/loja/produto/${product.slug}`,config.origin);if(url)await enqueue(url,'modelo de produto',published.productTemplateHash);}
        await db.from('indexnow_state').update({last_manifest_hash:published.productTemplateHash}).eq('id',1);
      }
    }
    if(input.action==='retry') {
      const {data:failed,error}=await db.from('indexnow_queue').select('url,revision,sent_revision').gte('attempts',8);
      if(error)throw new Error('Falha ao recuperar erros.');
      for(const row of failed??[])if(row.revision>row.sent_revision)await db.from('indexnow_queue').update({attempts:0,next_attempt_at:new Date().toISOString()}).eq('url',row.url).eq('revision',row.revision);
    }
    const {data:queue,error:queueError}=await db.from('indexnow_queue').select('*').lt('attempts',8).lte('next_attempt_at',new Date().toISOString()).order('updated_at').limit(10000);
    if(queueError)throw new Error('Falha ao carregar fila.');
    const batch=(queue??[]).filter(r=>{
      let path='';try{path=new URL(r.url).pathname;}catch{return false;}
      return r.revision>r.sent_revision&&eligibleUrl(r.url,config.origin,[path]);
    });
    if(!batch.length)return json({message:'Nenhuma alteração pendente para enviar.'});
    // Do not send a key whose canonical host redirects, or an HTML SPA fallback instead of a validation file.
    const check=await fetch(keyLocation,{redirect:'manual',signal:AbortSignal.timeout(15000)});
    const verified=check.status===200&&(await check.text()).trim()===config.key;
    await db.from('indexnow_state').update({verification:verified?'verified':'blocked',checked_at:new Date().toISOString(),last_error:verified?null:'Arquivo de validação ausente, inválido ou redirecionado no domínio canônico.'}).eq('id',1);
    if(!verified) {
      await db.from('indexnow_history').insert({urls:batch.map(r=>r.url),reason:'validação',state:'blocked',api_status:check.status,response:'Arquivo de validação ausente, inválido ou redirecionado. Nenhum envio à API.'});
      return json({error:'Publique a chave no domínio canônico e elimine o redirecionamento desse arquivo; as URLs permanecem na fila.'},409);
    }
    let status=0;let responseText='Falha de rede ou tempo limite.';
    try {const response=await fetch(config.endpoint,{method:'POST',headers:{'Content-Type':'application/json; charset=utf-8'},body:JSON.stringify({host:new URL(config.origin).host,key:config.key,keyLocation,urlList:batch.map(r=>r.url)}),signal:AbortSignal.timeout(20000)});status=response.status;responseText=(await response.text()).slice(0,2000)||`HTTP ${status}`;} catch { /* persisted below without credentials */ }
    const state=status===0?'retry':responseState(status);const success=state==='accepted'||state==='verification_pending';
    const {error:historyError}=await db.from('indexnow_history').insert({urls:batch.map(r=>r.url),reason:input.action,api_status:status||null,state,response:responseText});if(historyError)throw new Error('Falha ao registrar resposta.');
    for(const row of batch) {
      const attempts=row.attempts+1;
      const {error}=await db.from('indexnow_queue').update(success?{sent_revision:row.revision,attempts:0,last_error:null}:{attempts:state==='error'?8:attempts,next_attempt_at:new Date(Date.now()+retryDelay(attempts)*1000).toISOString(),last_error:`HTTP ${status||'rede'}: ${responseText}`}).eq('url',row.url).eq('revision',row.revision);
      if(error)throw new Error('Falha ao atualizar fila.');
    }
    await db.from('indexnow_state').update({last_error:success?null:`Envio falhou: HTTP ${status||'rede'}`}).eq('id',1);
    return json({message:success?`${batch.length} URLs recebidas pelo IndexNow; isso não confirma indexação.`:'Falha registrada; URLs mantidas para reprocessamento.',sent:success?batch.length:0,apiStatus:status,state},success?200:502);
  } catch(error) {
    const message=error instanceof SyntaxError?'Requisição inválida.':error instanceof Error?error.message:'Falha inesperada.';
    if(claimed) {await db.from('indexnow_state').update({last_error:message}).eq('id',1);await db.from('indexnow_history').insert({urls:[],reason:'erro',state:'error',response:message});}
    return json({error:message},error instanceof SyntaxError?400:503);
  } finally {
    if(claimed)await db.from('indexnow_state').update({locked_until:null}).eq('id',1);
    // A single leased background continuation exists only while work remains.
    // Interrupted runtimes leave the durable queue intact for the next event/admin retry.
    if(claimed || req.headers.get('x-vercel-signature') === null) {
      const {data:delay}=await db.rpc('indexnow_defer');
      if(delay>0)EdgeRuntime.waitUntil((async()=>{
        await new Promise(resolve=>setTimeout(resolve,delay*1000));
        try {await fetch(`${endpoint}/functions/v1/indexnow`,{method:'POST',headers:{'Content-Type':'application/json'},body:'{"action":"wake"}',signal:AbortSignal.timeout(10000)});} catch {/* durable queue survives callback failure */}
      })());
    }
  }
});
