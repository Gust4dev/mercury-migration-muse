import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import type { Tables } from '@/integrations/supabase/types';

export type Indicator = Tables<'institutional_indicators'>;
export const indicatorSegments = { gestora: 'Mercury Gestora', glp: 'Mercury GLP', farma: 'Mercury Farma', auto: 'Mercury Auto' };
export const indicatorPages = [
  ['/', 'Home'], ['/sobre', 'Sobre'], ['/segmentos', 'Segmentos'],
  ['/segmentos/glp', 'Mercury GLP'], ['/segmentos/farma', 'Mercury Farma'], ['/segmentos/auto', 'Mercury Auto'],
  ['/solucoes', 'Soluções'], ['/tecnologia', 'Mercury Nexus'], ['/comunidade', 'Comunidade'], ['/loja', 'Loja'],
] as const;
export function formatIndicator(value: number, prefix = '', suffix = '') {
  return `${prefix}${value.toLocaleString('pt-BR', { maximumFractionDigits: 4 })}${suffix}`;
}
export function publicationError(indicator: { description: string; source: string; methodology: string; last_updated: string | null; pages: string[]; published: boolean }) {
  if (!indicator.published) return null;
  return !indicator.description.trim() || !indicator.source.trim() || !indicator.methodology.trim() || !indicator.last_updated || !indicator.pages.length
    ? 'Para publicar, informe descrição, fonte, metodologia, data e pelo menos uma página.' : null;
}
/** Public, serializable query boundary: future SSR can reuse the same source and RLS. */
export async function fetchPublicIndicators(path: string): Promise<Indicator[]> {
  const { data, error } = await supabase.from('institutional_indicators').select('*').eq('published', true).contains('pages', [path]).order('sort_order').order('name');
  if (error) throw error;
  return data ?? [];
}
export function usePublicIndicators(path: string, enabled = true) {
  return useQuery({ queryKey: ['public-institutional-indicators', path], queryFn: () => fetchPublicIndicators(path), enabled, staleTime: 0, refetchOnWindowFocus: 'always' });
}
