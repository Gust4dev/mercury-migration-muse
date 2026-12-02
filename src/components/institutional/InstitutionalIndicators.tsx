import { useQuery } from '@tanstack/react-query';
import { fetchPublicIndicators, formatIndicator, indicatorSegments } from '@/lib/institutional/indicators';

export default function InstitutionalIndicators({ path, operational = false }: { path: string; operational?: boolean }) {
  const { data = [] } = useQuery({ queryKey: ['public-institutional-indicators', path], queryFn: () => fetchPublicIndicators(path), staleTime: 0, refetchOnWindowFocus: 'always' });
  if (!data.length) return null;
  return <section aria-label="Indicadores institucionais" className={operational ? 'py-10' : 'bg-institutional-light py-12 sm:py-16'}>
    <div className={operational ? 'container mx-auto px-4' : 'institutional-container'}>
      <h2 className={operational ? 'text-2xl font-bold' : 'institutional-title text-3xl sm:text-4xl'}>Indicadores institucionais</h2>
      <dl className={`mt-8 grid gap-x-10 gap-y-8 ${path === '/comunidade' ? 'grid-cols-1' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
        {data.map(item => <div key={item.id} className={operational ? 'border-t border-border pt-5' : 'border-t border-institutional-line pt-5'}>
          <dt className="text-lg">{item.name}</dt>
          <dd className="mt-3">
            <p className={operational ? 'text-3xl font-bold' : 'text-4xl'}>{formatIndicator(item.value, item.prefix, item.suffix)}</p>
            <p className="mt-3 text-sm leading-6">{item.description}</p>
            <p className="mt-2 text-xs leading-5">{indicatorSegments[item.segment as keyof typeof indicatorSegments]}</p>
            <details className="mt-3 text-sm leading-6">
              <summary className="cursor-pointer underline underline-offset-4">Fonte e metodologia</summary>
              <p className="mt-2 break-words">Fonte: {item.source}</p>
              <p className="mt-1 break-words">Metodologia: {item.methodology}</p>
              {item.last_updated && <p className="mt-1">Atualizado em <time dateTime={item.last_updated}>{item.last_updated.split('-').reverse().join('/')}</time></p>}
            </details>
          </dd>
        </div>)}
      </dl>
    </div>
  </section>;
}
