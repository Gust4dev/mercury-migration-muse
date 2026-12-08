import { useLocation } from 'react-router-dom';
import { routeFaqs } from './semantic-content';
export default function InstitutionalFaq() {
  const { pathname } = useLocation();
  const entries = routeFaqs[pathname];
  if (!entries?.length) return null;
  return <section className="bg-institutional-white py-12 sm:py-16" aria-labelledby="institutional-faq-title">
    <div className="institutional-container">
      <h2 id="institutional-faq-title" className="institutional-title text-3xl sm:text-4xl">Perguntas frequentes</h2>
      <div className="mt-8 max-w-5xl border-t border-institutional-line">
        {entries.map(entry => <details key={entry.question} className="border-b border-institutional-line py-5">
          <summary className="cursor-pointer text-lg leading-7 focus-visible:outline focus-visible:outline-2 focus-visible:outline-institutional-yellow"><h3 className="inline text-lg font-normal">{entry.question}</h3></summary>
          <p className="mt-4 max-w-4xl text-base leading-7 text-institutional-muted">{entry.answer}</p>
        </details>)}
      </div>
    </div>
  </section>;
}
