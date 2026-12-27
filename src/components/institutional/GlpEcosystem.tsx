import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { initiativeIsAvailable, initiativeStatuses, usePublicInitiatives } from '@/lib/institutional/initiatives';
import { getSolution } from './data';

const primaryPatterns = [/tráfego|trafego/i, /nexus/i, /comunidade/i, /intelig/i];

export default function GlpEcosystem() {
  const { data = [] } = usePublicInitiatives('glp');
  if (!data.length) return null;

  const available = data.filter(item => initiativeIsAvailable(item.status));
  const developing = data.filter(item => !initiativeIsAvailable(item.status));
  const primary = primaryPatterns.map(pattern => available.find(item => pattern.test(item.name))).filter(Boolean) as typeof available;
  const secondary = available.filter(item => !primary.some(primaryItem => primaryItem.id === item.id) && !/loja/i.test(item.name));
  const store = available.find(item => /loja/i.test(item.name));
  const intelligence = getSolution('inteligencia-comercial')!;

  return <section data-ga-section="ecossistema" className="bg-institutional-white py-14 sm:py-16"><div className="institutional-container">
    <p className="institutional-eyebrow text-institutional-muted">ECOSSISTEMA MERCURY GLP</p>
    <div className="mt-4 grid gap-5 lg:grid-cols-2 lg:gap-14">
      <h2 className="institutional-title text-3xl sm:text-4xl">Soluções que trabalham juntas pela sua revenda.</h2>
      <p className="max-w-2xl text-lg leading-8 text-institutional-muted">Gestão de tráfego, Mercury Nexus, Comunidade GLP e inteligência comercial formam uma atuação integrada para o desenvolvimento das revendas.</p>
    </div>
    <div className="mt-9 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
      {primary.map(item => <article key={item.id} className="border-t border-institutional-line pt-5">
        <p className="text-sm text-institutional-muted">{initiativeStatuses[item.status as keyof typeof initiativeStatuses]}</p>
        <h3 className={`mt-3 text-2xl leading-tight ${item.name === 'Mercury Nexus®' ? 'inline-block bg-institutional-black px-2 py-1 text-institutional-white' : ''}`}>{item.name}</h3>
        <p className="mt-3 text-base leading-7 text-institutional-muted">{item.description}</p>
        {item.destination && <Link to={item.destination} className="mt-4 inline-flex items-center gap-2 text-sm underline underline-offset-4">Conhecer <ArrowUpRight size={14} /></Link>}
      </article>)}
      {!primary.some(item => /intelig/i.test(item.name)) && <article className="border-t border-institutional-line pt-5">
        <p className="text-sm text-institutional-muted">Disponível e operacional</p>
        <h3 className="mt-3 text-2xl leading-tight">{intelligence.name}</h3>
        <p className="mt-3 text-base leading-7 text-institutional-muted">{intelligence.description}</p>
        <Link to="/solucoes/inteligencia-comercial" className="mt-4 inline-flex items-center gap-2 text-sm underline underline-offset-4">Conhecer <ArrowUpRight size={14} /></Link>
      </article>}
    </div>
    {store && <div className="mt-8 flex flex-col gap-3 border-t border-institutional-line pt-5 sm:flex-row sm:items-center sm:justify-between"><p className="text-base text-institutional-muted">Produtos e materiais para revendas também estão disponíveis na Mercury Loja.</p>{store.destination && <Link to={store.destination} className="inline-flex items-center gap-2 text-sm underline underline-offset-4">Visitar a loja <ArrowUpRight size={14} /></Link>}</div>}
    {(secondary.length > 0 || developing.length > 0) && <div className="mt-8 border-t border-institutional-line pt-5"><h3 className="text-xl">Outras frentes e iniciativas</h3><p className="mt-3 max-w-5xl text-sm leading-6 text-institutional-muted">{[...secondary, ...developing].map(item => `${item.name} — ${initiativeStatuses[item.status as keyof typeof initiativeStatuses]}`).join(' · ')}</p></div>}
  </div></section>;
}
