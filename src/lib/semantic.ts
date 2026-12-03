import { absoluteUrl, organization, website } from './seo';
import { institutionalBrands, routeFaqs } from '@/components/institutional/semantic-content';
import { formatIndicator, type Indicator } from '@/lib/institutional/indicators';

export const brandId = (key: string) => `${absoluteUrl('/')}#brand-${key}`;
export const communityId = `${absoluteUrl('/comunidade')}#community`;
export const nexusSoftwareId = `${absoluteUrl('/tecnologia')}#software`;
export const glpInitiativesId = `${absoluteUrl('/segmentos/glp')}#initiatives`;
export const glpProductsCatalogId = `${absoluteUrl('/loja/segmento/revenda-de-gas')}#products`;
export const communityIndicatorsId = `${absoluteUrl('/comunidade')}#indicators`;

export const glpPaidTrafficServiceId = `${absoluteUrl('/segmentos/glp')}#paid-traffic-service`;
export const glpAutomationServiceId = `${absoluteUrl('/segmentos/glp')}#automation-service`;

export function nexusSoftwareSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org', '@type': 'SoftwareApplication',
    '@id': nexusSoftwareId, name: 'Mercury Nexus®',
    url: absoluteUrl('/tecnologia'), applicationCategory: 'BusinessApplication', operatingSystem: 'Web',
    about: { '@id': brandId('nexus') },
    description: 'Plataforma tecnológica proprietária da Mercury Gestora para atendimento, CRM, automação comercial, remarketing e análise de dados.',
    creator: { '@id': organization['@id'] }, publisher: { '@id': organization['@id'] },
    featureList: ['Atendimento inteligente', 'CRM integrado', 'Remarketing', 'Automação comercial', 'Análise de dados', 'Integrações'],
  };
}

export function communitySchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org', '@type': 'Organization', '@id': communityId,
    name: 'Comunidade Mercury GLP Brasil',
    url: absoluteUrl('/comunidade'),
    description: 'Comunidade empresarial nacional no WhatsApp para profissionais de revendas de gás compartilharem experiências, conhecimento e estratégias comerciais. É uma iniciativa da Mercury Gestora, não uma empresa independente nem uma medida da carteira de clientes.',
    parentOrganization: { '@id': organization['@id'] },
    brand: { '@id': brandId('glp') },
    areaServed: { '@type': 'Country', name: 'Brasil' },
    knowsAbout: ['Mercado brasileiro de GLP', 'Revendas de gás de cozinha', 'Estratégias comerciais para revendedores', 'Posicionamento digital de revendas de gás'],
  };
}

export function glpRelationshipSchemas(): Record<string, unknown>[] {
  const audience = { '@type': 'BusinessAudience', audienceType: 'Revendedores e revendas de gás de cozinha' };
  return [
    {
      '@context': 'https://schema.org', '@type': 'Service', '@id': glpPaidTrafficServiceId,
      name: 'Gestão de tráfego pago para revendas de GLP',
      description: 'Planejamento e gestão de Google Ads e Meta Ads para posicionamento digital e aquisição de clientes de revendas de gás, sem promessa de resultados garantidos.',
      url: absoluteUrl('/solucoes/gestao-de-trafego'),
      serviceType: ['Google Ads para revendas de GLP', 'Meta Ads para revendedores de gás', 'Posicionamento digital de revendas de gás'],
      provider: { '@id': organization['@id'] }, brand: { '@id': brandId('glp') }, audience,
      areaServed: { '@type': 'Country', name: 'Brasil' },
      isRelatedTo: { '@id': nexusSoftwareId },
    },
    {
      '@context': 'https://schema.org', '@type': 'Service', '@id': glpAutomationServiceId,
      name: 'Automação comercial e atendimento para revendedores de GLP',
      description: 'Organização de atendimento, WhatsApp, CRM, remarketing e automação comercial com a plataforma tecnológica própria Mercury Nexus®.',
      url: absoluteUrl('/solucoes/automacao'),
      serviceType: ['Automação comercial para revendedores', 'Atendimento de revendas de gás', 'CRM e remarketing para revendas de GLP'],
      provider: { '@id': organization['@id'] }, brand: { '@id': brandId('glp') }, audience,
      areaServed: { '@type': 'Country', name: 'Brasil' },
      isRelatedTo: { '@id': nexusSoftwareId },
    },
    {
      '@context': 'https://schema.org', '@type': 'OfferCatalog', '@id': glpProductsCatalogId,
      name: 'Produtos personalizados para revendas de gás',
      description: 'Catálogo Mercury Loja de produtos e materiais personalizados destinados à presença digital e à experiência do cliente de revendas de gás.',
      url: absoluteUrl('/loja/segmento/revenda-de-gas'),
      about: { '@id': brandId('glp') },
    },
  ];
}

export function publicEntitySchemas(path: string): Record<string, unknown>[] {
  const allBrands = ['/', '/sobre', '/segmentos'].includes(path);
  const usesNexus = ['/', '/sobre', '/tecnologia', '/segmentos/glp', '/solucoes/automacao'].includes(path);
  const usesGlp = path === '/comunidade';
  const brands = institutionalBrands.filter(brand => allBrands || brand.path === path || (usesNexus && brand.key === 'nexus') || (usesGlp && brand.key === 'glp'));
  const schemas: Record<string, unknown>[] = [organization, website, ...brands.map(brand => ({
    '@context': 'https://schema.org', '@type': 'Brand', '@id': brandId(brand.key),
    name: brand.name, description: brand.description, url: absoluteUrl(brand.path),
    mainEntityOfPage: { '@id': `${absoluteUrl(brand.path)}#webpage` },
  }))];
  if (usesNexus) schemas.push(nexusSoftwareSchema());
  if (['/', '/sobre', '/segmentos/glp', '/comunidade'].includes(path)) schemas.push(communitySchema());
  if (path === '/segmentos/glp') schemas.push(...glpRelationshipSchemas());
  const faqs = routeFaqs[path];
  if (faqs?.length) schemas.push({
    '@context': 'https://schema.org', '@type': 'FAQPage', '@id': `${absoluteUrl(path)}#faq`,
    mainEntityOfPage: { '@id': `${absoluteUrl(path)}#webpage` },
    mainEntity: faqs.map(item => ({ '@type': 'Question', name: item.question, acceptedAnswer: { '@type': 'Answer', text: item.answer } })),
  });
  return schemas;
}

export function pageAbout(path: string) {
  if (path === '/comunidade') return { '@id': communityId };
  const brand = institutionalBrands.find(item => item.path === path);
  return { '@id': brand ? brandId(brand.key) : organization['@id'] };
}

export function pageMainEntity(path: string) {
  if (path === '/tecnologia') return { '@id': nexusSoftwareId };
  return pageAbout(path);
}

export function pageMentions(path: string): Record<string, string>[] {
  if (path === '/segmentos/glp') return [
    { '@id': nexusSoftwareId }, { '@id': communityId },
    { '@id': glpPaidTrafficServiceId }, { '@id': glpAutomationServiceId },
    { '@id': glpProductsCatalogId }, { '@id': glpInitiativesId },
  ];
  if (path === '/comunidade') return [{ '@id': brandId('glp') }, { '@id': organization['@id'] as string }];
  if (path === '/tecnologia') return [{ '@id': brandId('nexus') }, { '@id': organization['@id'] as string }];
  if (path === '/') return [{ '@id': nexusSoftwareId }, { '@id': communityId }];
  return [];
}

/** Uses the same published records as the visible indicator component. */
export function communityIndicatorsDataset(data: Indicator[]): Record<string, unknown> | null {
  const published = data.filter(item => item.published && item.segment === 'glp');
  if (!published.length) return null;
  const dates = published.map(item => item.last_updated).filter((date): date is string => Boolean(date)).sort();
  return {
    '@context': 'https://schema.org', '@type': 'Dataset', '@id': communityIndicatorsId,
    name: 'Indicadores públicos da Comunidade Mercury GLP Brasil',
    description: 'Indicadores da comunidade empresarial, com fonte e metodologia documentadas. Não representam clientes contratantes, participação de mercado ou liderança nacional.',
    url: absoluteUrl('/comunidade'),
    creator: { '@id': organization['@id'] },
    about: { '@id': communityId },
    spatialCoverage: { '@type': 'Country', name: 'Brasil' },
    isAccessibleForFree: true,
    ...(dates.length ? { dateModified: dates.at(-1) } : {}),
    creditText: [...new Set(published.map(item => item.source))].join(' '),
    measurementTechnique: [...new Set(published.map(item => item.methodology))].join(' '),
    variableMeasured: published.map(item => ({
      '@type': 'PropertyValue', '@id': `${communityIndicatorsId}-${item.id}`,
      name: item.name,
      value: formatIndicator(Number(item.value), item.prefix, item.suffix),
      description: item.description,
    })),
  };
}
