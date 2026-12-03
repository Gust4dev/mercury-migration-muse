import { describe, expect, it } from 'vitest';
import { formatIndicator, publicationError } from './indicators';
import { initiativeCatalog, initiativeIsAvailable, type Initiative } from './initiatives';

const indicator = { published: true, description: 'Integrantes da comunidade, não clientes.', source: 'Administração', methodology: 'Declaração da administração', last_updated: '2026-12-02', pages: ['/segmentos/glp'] };
describe('Indicadores institucionais: publicação', () => {
  it.each(['description','source','methodology','last_updated'] as const)('exige %s antes da publicação', field => {
    expect(publicationError({ ...indicator, [field]: '' })).not.toBeNull();
  });
  it('exige pelo menos uma página pública', () => expect(publicationError({ ...indicator, pages: [] })).not.toBeNull());
  it('permite publicar um indicador com documentação completa', () => expect(publicationError(indicator)).toBeNull());
  it('permite rascunhos ainda sem documentação', () => expect(publicationError({ published:false, description:'',source:'',methodology:'',last_updated:null,pages:[] })).toBeNull());
  it('mantém o limite confirmado de integrantes como 400+', () => expect(formatIndicator(400,'','+')).toBe('400+'));
  it('formata a cobertura confirmada como 92,6%', () => expect(formatIndicator(92.6,'','%')).toBe('92,6%'));
  it('permite indicadores financeiros com prefixo R$', () => expect(formatIndicator(1234.5,'R$ ','')).toBe('R$ 1.234,5'));
});
describe('Iniciativas: disponibilidade real', () => {
  it('classifica serviços operacionais como disponíveis', () => expect(initiativeIsAvailable('operational')).toBe(true));
  it('classifica rede ativa e em expansão como disponível', () => expect(initiativeIsAvailable('expanding')).toBe(true));
  it('não apresenta desenvolvimento como disponível', () => expect(initiativeIsAvailable('development')).toBe(false));
  it('não apresenta planejamento como disponível', () => expect(initiativeIsAvailable('planning')).toBe(false));
  it('lista iniciativas publicadas sem convertê-las em ofertas comerciais', () => {
    const base: Initiative = { id:'1',name:'Comunidade',description:'Comunidade nacional',status:'operational',published:true,segment:'glp',sort_order:1,destination:'/comunidade',updated_at:'2026-12-02T00:00:00Z' };
    const catalog = initiativeCatalog([base,{ ...base,id:'2',status:'development' },{ ...base,id:'3',status:'planning' },{ ...base,id:'4',published:false }]);
    expect(catalog['@type']).toBe('ItemList');
    expect(catalog.itemListElement).toHaveLength(3);
    expect(catalog.itemListElement[0].item.name).toBe('Comunidade');
    expect(catalog.itemListElement[0].item.isRelatedTo).toEqual({ '@id': 'https://mercurygestora.com.br/comunidade#community' });
    expect(catalog.itemListElement.map(entry => entry.item['@id'])).not.toContain('https://mercurygestora.com.br/segmentos/glp#initiative-4');
    expect(JSON.stringify(catalog)).not.toContain('"@type":"Offer"');
  });
  it('não trata uma rede de embaixadores ativa como serviço contratável', () => {
    const network: Initiative = { id:'network',name:'Rede de embaixadores',description:'Parcerias no mercado GLP',status:'expanding',published:true,segment:'glp',sort_order:1,destination:null,updated_at:'2026-12-02T00:00:00Z' };
    const entry = initiativeCatalog([network]).itemListElement[0];
    expect(entry.item['@type']).toBe('Thing');
    expect(entry).not.toHaveProperty('itemOffered');
  });
  it.each(['development', 'planning'])('preserva %s sem inventar inscrição, data ou oferta', status => {
    const future: Initiative = { id:'future',name:'Iniciativa futura',description:'Projeto institucional',status,published:true,segment:'glp',sort_order:1,destination:null,updated_at:'2026-12-02T00:00:00Z' };
    const entry = initiativeCatalog([future]).itemListElement[0];
    expect(entry.item['@type']).toBe('Thing');
    expect(entry.item).not.toHaveProperty('offers');
    expect(entry.item).not.toHaveProperty('startDate');
  });
});
