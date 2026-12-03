import { describe, it, expect } from 'vitest';
import { eligibleUrl, sitemapUrls, responseState, retryDelay, productionDeployment } from '../../supabase/functions/indexnow/rules';
const origin = 'https://mercurygestora.com.br';
describe('IndexNow public-only rules', () => {
  it('rejects every private flow', () => { for (const p of ['/admin','/admin/produtos','/loja/carrinho','/loja/checkout','/loja/conta','/loja/pedido','/r/exemplo']) expect(eligibleUrl(origin+p,origin)).toBeNull(); });
  it('requires exact canonical host and clean URL', () => { for (const u of ['https://www.mercurygestora.com.br/sobre','https://evil.test/sobre',origin+'/sobre?utm=x',origin+'/sobre#x',origin+'/nao-existe',origin+'/loja/produto/%61']) expect(eligibleUrl(u,origin)).toBeNull(); });
  it('allows existing public page types', () => { expect(eligibleUrl(origin+'/segmentos/glp',origin)).toBe(origin+'/segmentos/glp'); expect(eligibleUrl(origin+'/loja/produto/placa-nfc',origin)).toBe(origin+'/loja/produto/placa-nfc'); });
  it('deduplicates sitemap and excludes private URLs', () => { expect(sitemapUrls(`<loc>${origin}/sobre</loc><loc>${origin}/sobre</loc><loc>${origin}/admin</loc>`,origin)).toEqual([origin+'/sobre']); });
  it('never equates API acceptance with indexing', () => { expect(responseState(200)).toBe('accepted'); expect(responseState(202)).toBe('verification_pending'); expect(responseState(429)).toBe('retry'); expect(responseState(403)).toBe('error'); });
  it('bounds retries without permanent polling', () => { expect(retryDelay(1)).toBe(60); expect(retryDelay(2)).toBe(120); expect(retryDelay(8)).toBe(120); });
  it('supports newly published articles only through the production manifest', () => { expect(eligibleUrl(origin+'/pesquisas/mercado-glp',origin)).toBeNull(); expect(eligibleUrl(origin+'/pesquisas/mercado-glp',origin,['/pesquisas/mercado-glp'])).toBe(origin+'/pesquisas/mercado-glp'); expect(eligibleUrl(origin+'/admin',origin,['/admin'])).toBeNull(); expect(eligibleUrl(origin+'/api/seo/indexnow',origin,['/api/seo/indexnow'])).toBeNull(); });
  it('never submits preview or unsuccessful deployment events', () => { expect(productionDeployment({type:'deployment.succeeded',payload:{target:'production'}})).toBe(true); expect(productionDeployment({type:'deployment.succeeded',payload:{target:null}})).toBe(false); expect(productionDeployment({type:'deployment.error',payload:{target:'production'}})).toBe(false); });
});
