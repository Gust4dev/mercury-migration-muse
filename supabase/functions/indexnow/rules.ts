export const STATIC_PATHS = ['/', '/solucoes', '/solucoes/gestao-de-trafego', '/solucoes/presenca-digital', '/solucoes/automacao', '/solucoes/inteligencia-comercial', '/segmentos', '/segmentos/glp', '/segmentos/farma', '/segmentos/auto', '/tecnologia', '/creatto', '/sobre', '/contato', '/vendimais', '/suporte', '/comunidade', '/privacidade', '/loja', '/loja/catalogo'];
export function eligibleUrl(value: string, origin: string, approvedPaths: readonly string[] = []): string | null {
  try {
    const url = new URL(value);
    if (url.origin !== origin || url.username || url.password || url.search || url.hash || /%|\/\//.test(url.pathname)) return null;
    const path = url.pathname === '/' ? '/' : url.pathname.replace(/\/$/, '');
    if (!/^\/[a-z0-9/-]*$/.test(path) || /^\/(admin|api|r)(\/|$)/.test(path) || /^\/loja\/(conta|carrinho|checkout|pedido)(\/|$)/.test(path)) return null;
    if (!STATIC_PATHS.includes(path) && !approvedPaths.includes(path) && !/^\/loja\/(produto|categoria|segmento)\/[a-z0-9]+(?:-[a-z0-9]+)*$/.test(path)) return null;
    return origin + path;
  } catch { return null; }
}
export function sitemapUrls(xml: string, origin: string, approvedPaths: readonly string[] = []): string[] {
  return [...new Set([...xml.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/g)].map(m => eligibleUrl(m[1].trim(), origin, approvedPaths)).filter((v): v is string => !!v))];
}
export function productionDeployment(event: { type: string; payload: { target?: string | null } }) { return event.type === 'deployment.succeeded' && event.payload.target === 'production'; }
export function retryDelay(attempt: number) { return Math.min(120, 60 * 2 ** Math.max(0, attempt - 1)); }
export function responseState(status: number) { return status === 200 ? 'accepted' : status === 202 ? 'verification_pending' : status === 429 || status >= 500 ? 'retry' : 'error'; }
