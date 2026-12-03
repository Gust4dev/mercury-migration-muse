import { describe, expect, it } from 'vitest';
import { brandId, pageAbout, publicEntitySchemas } from './semantic';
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
});
