import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { createHash } from 'node:crypto';
const root = process.cwd();
const app = readFileSync('src/App.tsx','utf8');
const imports = new Map([...app.matchAll(/import\s+(\w+)\s+from\s+["'](.+?)["']/g)].map(m=>[m[1],resolve('src',m[2])]));
const routes = [...app.matchAll(/<Route path="([^"]+)" element=\{<(\w+)/g)].map(m=>({path:m[1],file:imports.get(m[2])})).filter(r=>r.file && r.path.startsWith('/') && !/^\/(admin|r)(\/|$)/.test(r.path) && !/^\/loja\/(conta|checkout|carrinho|pedido)/.test(r.path));
function dependencies(file, seen=new Set()) {
  if (!file || seen.has(file) || !existsSync(file)) return '';
  seen.add(file);
  const text=readFileSync(file,'utf8');
  let result=file.replace(root,'')+'\n'+text;
  if (/\.[jt]sx?$/.test(file)) for (const m of text.matchAll(/(?:from\s*|import\s*)["']([^"']+)["']/g)) {
    const spec=m[1]; if (!spec.startsWith('.')&&!spec.startsWith('@/')) continue;
    const base=spec.startsWith('@/')?resolve('src',spec.slice(2)):resolve(dirname(file),spec);
    const target=[base,...['.ts','.tsx','.js','.json','/index.ts','/index.tsx'].map(x=>base+x)].find(p=>existsSync(p));
    if (target && !target.endsWith('/integrations/supabase/types.ts') && !/\.(css|png|jpe?g|webp|mp4|woff2?)$/.test(target)) result+=dependencies(target,seen);
  }
  return result;
}
const xml=readFileSync('public/sitemap.xml','utf8');
const urls=[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
const productRoute=routes.find(r=>r.path==='/loja/produto/:slug');
const productTemplateHash=createHash('sha256').update(dependencies(productRoute?.file)+'\n'+readFileSync('index.html','utf8')).digest('hex');
const entries=urls.flatMap(url=>{
  const path=new URL(url).pathname;
  const route=routes.find(r=>new RegExp('^'+r.path.replace(/:[^/]+/g,'[^/]+')+'$').test(path));
  if(!route || /noindex(?:\s*=\s*(?:\{true\}|["']true["'])|(?=\s*(?:\/>|>)))/.test(readFileSync(route.file,'utf8')) && !route.path.includes(':'))return [];
  return [{url,hash:createHash('sha256').update(dependencies(route.file)+'\n'+readFileSync('index.html','utf8')).digest('hex')}];
});
writeFileSync('public/indexnow-manifest.json',JSON.stringify({version:1,entries,productTemplateHash},null,2)+'\n');
console.log('IndexNow: manifesto público preparado, sem enviar notificações durante a compilação.');
