import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import type { Tables } from '@/integrations/supabase/types';
import { absoluteUrl, organization } from '@/lib/seo';
export type Initiative = Tables<'institutional_initiatives'>;
export const initiativeStatuses = { operational: 'Disponível e operacional', expanding: 'Ativa e em expansão', development: 'Em desenvolvimento', planning: 'Em planejamento' };
export function usePublicInitiatives(segment: string, enabled = true) {
  return useQuery({ queryKey: ['public-institutional-initiatives', segment], enabled, staleTime: 0, refetchOnWindowFocus: 'always', queryFn: async () => {
    const { data, error } = await supabase.from('institutional_initiatives').select('*').eq('published',true).eq('segment', segment).order('sort_order');
    if (error) throw error;
    return data ?? [];
  } });
}
export const initiativeIsAvailable = (status: string) => status === 'operational' || status === 'expanding';
export function initiativeCatalog(data: Initiative[]) {
  return {
    '@context': 'https://schema.org', '@type': 'OfferCatalog',
    '@id': `${absoluteUrl('/segmentos/glp')}#initiatives`,
    name: 'Frentes em operação do ecossistema Mercury GLP',
    itemListElement: data.filter(item => item.published && initiativeIsAvailable(item.status)).map(item => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service', '@id': `${absoluteUrl('/segmentos/glp')}#initiative-${item.id}`,
        name: item.name, description: item.description,
        provider: { '@id': organization['@id'] },
        ...(item.destination ? { url: absoluteUrl(item.destination) } : {}),
      },
    })),
  };
}
