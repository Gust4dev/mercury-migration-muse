import { describe, expect, it } from 'vitest';
import { brandId, communityId, communityIndicatorsDataset, communitySchema, glpAutomationServiceId, glpPaidTrafficServiceId, nexusSoftwareId, pageAbout, pageMainEntity, publicEntitySchemas } from './semantic';
import { organization, serviceSchema } from './seo';

describe('Entidades institucionais relacionadas', () => {
  it('relaciona a Mercury GLP à mesma entidade nas páginas públicas', () => {
    const id = 'https://mercurygestora.com.br/#brand-glp';
    expect(brandId('glp')).toBe(id);
    expect(pageAbout('/segmentos/glp')).toEqual({ '@id': id });
    expect(organization.brand).toContainEqual({ '@id': id });
    expect(publicEntitySchemas('/segmentos/glp').find(item => item['@type'] === 'Brand')?.['@id']).toBe(id);
  });
  it('identifica Mercury Nexus como software próprio sem preço ou avaliações inventados', () => {
    const software = publicEntitySchemas('/tecnologia').find(item => item['@type'] === 'SoftwareApplication');
    expect(software?.creator).toEqual({ '@id':'https://mercurygestora.com.br/#organization' });
    expect(software).not.toHaveProperty('offers');
    expect(software).not.toHaveProperty('aggregateRating');
  });
  it('não cria entidades de cursos ou eventos sem dados confirmados de catálogo', () => {
    const schemas = publicEntitySchemas('/segmentos/glp');
    expect(schemas.some(item => item['@type'] === 'Course' || item['@type'] === 'Event')).toBe(false);
  });
  it('vincula o serviço GLP à marca e ao software próprio com IDs estáveis', () => {
    const service = serviceSchema('Mercury GLP', 'Marketing para revendas', '/segmentos/glp');
    expect(service.brand).toEqual({ '@id': 'https://mercurygestora.com.br/#brand-glp' });
    expect(service.subjectOf).toEqual({ '@id': 'https://mercurygestora.com.br/tecnologia#software' });
    const software = publicEntitySchemas('/segmentos/glp').find(item => item['@type'] === 'SoftwareApplication');
    expect(software?.['@id']).toBe('https://mercurygestora.com.br/tecnologia#software');
    expect(software?.about).toEqual({ '@id': 'https://mercurygestora.com.br/#brand-nexus' });
  });
  it('apresenta Mercury GLP como marca da Gestora, nunca como empresa independente', () => {
    const glp = publicEntitySchemas('/segmentos/glp').find(item => item['@id'] === brandId('glp'));
    expect(glp?.['@type']).toBe('Brand');
    expect(organization.brand).toContainEqual({ '@id': brandId('glp') });
  });
  it('individualiza Comunidade, Nexus e os serviços operacionais na página GLP', () => {
    const schemas = publicEntitySchemas('/segmentos/glp');
    expect(schemas.map(item => item['@id'])).toEqual(expect.arrayContaining([communityId, nexusSoftwareId, glpPaidTrafficServiceId, glpAutomationServiceId]));
    expect(communitySchema().parentOrganization).toEqual({ '@id': organization['@id'] });
    expect(pageMainEntity('/tecnologia')).toEqual({ '@id': nexusSoftwareId });
    expect(pageAbout('/comunidade')).toEqual({ '@id': communityId });
  });
  it('inclui Nexus e Comunidade também nas entidades visíveis da Home', () => {
    expect(publicEntitySchemas('/').map(item => item['@id'])).toEqual(expect.arrayContaining([nexusSoftwareId, communityId]));
  });
  it('usa valores, fontes, metodologias e datas dos indicadores públicos dinâmicos', () => {
    const records = [{ id: '1', created_at: '2026-12-02T00:00:00Z', updated_at: '2026-12-02T00:00:00Z', pages: ['/segmentos/glp'], sort_order: 1, published: true, segment: 'glp', name: 'Integrantes na comunidade', value: 400, prefix: '', suffix: '+', description: 'Integrantes, não clientes.', source: 'Administração', methodology: 'Confirmação administrativa', last_updated: '2026-12-02' }] as Parameters<typeof communityIndicatorsDataset>[0];
    const dataset = communityIndicatorsDataset(records);
    expect(dataset?.dateModified).toBe('2026-12-02');
    expect(dataset?.creditText).toBe('Administração');
    expect(dataset?.measurementTechnique).toBe('Confirmação administrativa');
    expect(dataset?.variableMeasured).toEqual([expect.objectContaining({ name: 'Integrantes na comunidade', value: '400+', description: 'Integrantes, não clientes.' })]);
    expect(communityIndicatorsDataset([])).toBeNull();
  });
});
