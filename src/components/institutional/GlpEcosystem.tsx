import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { initiativeIsAvailable, initiativeStatuses, usePublicInitiatives } from '@/lib/institutional/initiatives';
export default function GlpEcosystem() {
  const { data = [] } = usePublicInitiatives('glp');
  if (!data.length) return null;
  return <section className="bg-institutional-white py-12 sm:py-16"><div className="institutional-container">
    <p className="institutional-eyebrow text-institutional-muted">ECOSSISTEMA MERCURY GLP</p>
    <h2 className="institutional-title mt-4 max-w-4xl text-3xl sm:text-4xl">Comunidade, tecnologia própria e marketing especializado.</h2>
    <p className="mt-5 max-w-4xl text-lg leading-8 text-institutional-muted">Uma frente nacional da Mercury Gestora para o desenvolvimento de revendas de gás, conectando atuação comercial, soluções tecnológicas e conhecimento do mercado de GLP.</p>
    <p className="mt-4 max-w-4xl text-base leading-7 text-institutional-muted">A atuação combina posicionamento digital, Google Ads, automação comercial e tecnologia para o mercado brasileiro de GLP. As frentes de capacitação, pesquisa e eventos seguem nos estágios informados abaixo.</p>
    {[true,false].map(available => {
      const group = data.filter(item => initiativeIsAvailable(item.status) === available);
      if (!group.length) return null;
      return <div key={String(available)} className="mt-9"><h3 className="text-2xl">{available ? 'Frentes em operação' : 'Iniciativas em construção'}</h3><div className="mt-5 grid gap-x-10 md:grid-cols-2">
        {group.map(item => <article key={item.id} className="border-t border-institutional-line py-6"><p className="text-sm text-institutional-muted">{initiativeStatuses[item.status as keyof typeof initiativeStatuses]}</p><h4 className={`mt-2 text-2xl ${item.name === 'Mercury Nexus®' ? 'inline-block bg-institutional-black px-2 py-1 text-institutional-white' : ''}`}>{item.name}</h4><p className="mt-3 max-w-2xl text-base leading-7 text-institutional-muted">{item.description}</p>{item.destination && available && <Link to={item.destination} className="mt-4 inline-flex items-center gap-2 text-sm underline underline-offset-4">Conhecer {item.name}<ArrowUpRight size={14}/></Link>}</article>)}
      </div></div>;
    })}
  </div></section>;
}
