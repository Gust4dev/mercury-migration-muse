import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import type { Tables } from '@/integrations/supabase/types';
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
