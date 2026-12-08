import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import type { Tables } from '@/integrations/supabase/types';
import { absoluteUrl } from '@/lib/seo';
export type Initiative = Tables<'institutional_initiatives'>;
export const initiativeStatuses = { operational: 'Disponível e operacional', expanding: 'Ativa e em expansão', development: 'Em desenvolvimento', planning: 'Em planejamento' };
export async function fetchPublicInitiatives(segment: string): Promise<Initiative[]> {
  const { data, error } = await supabase.from('institutional_initiatives').select('*').eq('published',true).eq('segment', segment).order('sort_order');
  if (error) throw error;
  return data ?? [];
}
export function usePublicInitiatives(segment: string, enabled = true) {
  return useQuery({ queryKey: ['public-institutional-initiatives', segment], enabled, staleTime: 0, refetchOnWindowFocus: 'always', queryFn: () => fetchPublicInitiatives(segment) });
}
export const initiativeIsAvailable = (status: string) => status === 'operational' || status === 'expanding';
const initiativeEntityIds: Record<string, string> = {
  '/comunidade': `${absoluteUrl('/comunidade')}#community`,
  '/tecnologia': `${absoluteUrl('/tecnologia')}#software`,
  '/solucoes/gestao-de-trafego': `${absoluteUrl('/segmentos/glp')}#paid-traffic-service`,
  '/solucoes/automacao': `${absoluteUrl('/segmentos/glp')}#automation-service`,
  '/loja/segmento/revenda-de-gas': `${absoluteUrl('/loja/segmento/revenda-de-gas')}#products`,
};
export function initiativeCatalog(data: Initiative[]) {
  return {
    '@context': 'https://schema.org', '@type': 'ItemList',
    '@id': `${absoluteUrl('/segmentos/glp')}#initiatives`,
    name: 'Iniciativas do ecossistema Mercury GLP e seus estágios',
    itemListElement: data.filter(item => item.published).map((item, index) => ({
      '@type': 'ListItem', position: index + 1,
      item: {
        '@type': 'Thing', '@id': `${absoluteUrl('/segmentos/glp')}#initiative-${item.id}`,
        name: item.name,
        description: `${initiativeStatuses[item.status as keyof typeof initiativeStatuses] ?? 'Estágio não informado'}. ${item.description}`,
        ...(item.destination ? { url: absoluteUrl(item.destination) } : {}),
        ...(initiativeEntityIds[item.destination ?? ''] ? { isRelatedTo: { '@id': initiativeEntityIds[item.destination ?? ''] } } : {}),
      },
    })),
  };
}
