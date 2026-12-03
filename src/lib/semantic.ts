import { absoluteUrl, organization, website } from './seo';
import { institutionalBrands, routeFaqs } from '@/components/institutional/semantic-content';

export const brandId = (key: string) => `${absoluteUrl('/')}#brand-${key}`;
export function publicEntitySchemas(path: string): Record<string, unknown>[] {
  const allBrands = ['/', '/sobre', '/segmentos'].includes(path);
  const usesNexus = ['/tecnologia', '/segmentos/glp', '/solucoes/automacao'].includes(path);
  const brands = institutionalBrands.filter(brand => allBrands || brand.path === path || (usesNexus && brand.key === 'nexus'));
  const schemas: Record<string, unknown>[] = [organization, website, ...brands.map(brand => ({
    '@context': 'https://schema.org', '@type': 'Brand', '@id': brandId(brand.key),
    name: brand.name, description: brand.description, url: absoluteUrl(brand.path),
  }))];
  if (usesNexus) schemas.push({
    '@context': 'https://schema.org', '@type': 'SoftwareApplication',
    '@id': `${absoluteUrl('/tecnologia')}#software`, name: 'Mercury Nexus®',
    url: absoluteUrl('/tecnologia'), applicationCategory: 'BusinessApplication', operatingSystem: 'Web',
    about: { '@id': brandId('nexus') },
    description: 'Plataforma proprietária de atendimento, CRM, automação comercial, remarketing e análise de dados.',
    creator: { '@id': organization['@id'] }, publisher: { '@id': organization['@id'] },
    featureList: ['Atendimento inteligente', 'CRM integrado', 'Remarketing', 'Automação comercial', 'Análise de dados', 'Integrações'],
  });
  const faqs = routeFaqs[path];
  if (faqs?.length) schemas.push({
    '@context': 'https://schema.org', '@type': 'FAQPage', '@id': `${absoluteUrl(path)}#faq`,
    mainEntityOfPage: { '@id': `${absoluteUrl(path)}#webpage` },
    mainEntity: faqs.map(item => ({ '@type': 'Question', name: item.question, acceptedAnswer: { '@type': 'Answer', text: item.answer } })),
  });
  return schemas;
}
export function pageAbout(path: string) {
  const brand = institutionalBrands.find(item => item.path === path);
  return { '@id': brand ? brandId(brand.key) : organization['@id'] };
}
