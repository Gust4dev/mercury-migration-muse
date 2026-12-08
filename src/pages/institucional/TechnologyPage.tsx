import { ArrowUpRight } from "lucide-react";
import SEO from "@/components/SEO";
import { Link } from "react-router-dom";
import { breadcrumb, serviceSchema } from "@/lib/seo";
import InstitutionalLayout from "@/components/institutional/InstitutionalLayout";
import PageHero from "@/components/institutional/PageHero";
import InstitutionalCta from "@/components/institutional/InstitutionalCta";
import NexusShowcase from "@/components/institutional/NexusShowcase";
import Reveal from "@/components/institutional/Reveal";
import { NEXUS_URL, trackInstitutionalEvent, WHATSAPP_URL } from "@/components/institutional/config";

const features = [
  ["Atendimento inteligente", "Organização de conversas e fluxos para tornar o atendimento mais ágil e consistente."],
  ["CRM integrado", "Contatos, histórico e oportunidades reunidos para apoiar o trabalho comercial."],
  ["Remarketing", "Ações de relacionamento para dar continuidade ao contato com clientes e oportunidades."],
  ["Automação comercial", "Fluxos que reduzem tarefas repetitivas e conectam etapas da operação."],
  ["Análise de dados", "Informações e indicadores para acompanhar a operação e apoiar decisões."],
  ["Integrações", "Conexões com outras ferramentas para reduzir informações espalhadas."],
];

const TechnologyPage = () => (
  <>
    <SEO
      title="Mercury Nexus® | CRM e Automação de Atendimento no WhatsApp"
      description="Conheça a Mercury Nexus®, plataforma proprietária da Mercury para atendimento, CRM, automação, relacionamento e inteligência comercial."
      canonical="/tecnologia"
      jsonLd={[breadcrumb([["Início", "/"], ["Mercury Nexus®", "/tecnologia"]]), serviceSchema("Mercury Nexus®", "Plataforma proprietária de atendimento, CRM, automação, relacionamento e inteligência comercial.", "/tecnologia", features.map(([name]) => name))]}
      keywords="Mercury Nexus, plataforma de atendimento, CRM, automação comercial, remarketing, tecnologia proprietária Mercury"
    />
    <InstitutionalLayout>
      <PageHero
        eyebrow="TECNOLOGIA PROPRIETÁRIA"
        title={<>Sua operação comercial conectada em uma única plataforma. <span className="block pt-4 text-institutional-white">Mercury Nexus®</span></>}
        description="Desenvolvida pela Mercury, a Nexus reúne ferramentas de atendimento, relacionamento, automação e inteligência comercial para ajudar empresas a organizar suas operações e aproveitar melhor suas oportunidades de venda."
      >
        <a href={NEXUS_URL} target="_blank" rel="noopener noreferrer" onClick={() => trackInstitutionalEvent("ViewContent", "Acessar Nexus na página de tecnologia")} className="institutional-button bg-institutional-yellow text-institutional-black">
          Acessar plataforma <ArrowUpRight size={17} />
        </a>
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" onClick={() => trackInstitutionalEvent("Contact", "Demonstração Mercury Nexus")} className="institutional-button border-institutional-white/25 text-institutional-white">
          Fale com nossa equipe
        </a>
      </PageHero>

      <section className="bg-institutional-graphite py-14 text-institutional-white sm:py-20">
        <div className="institutional-container">
          <Reveal>
            <NexusShowcase />
          </Reveal>
        </div>
      </section>

      <section className="bg-institutional-white py-16 sm:py-24">
        <div className="institutional-container">
          <p className="institutional-eyebrow text-institutional-muted">UMA PLATAFORMA, DIFERENTES ROTINAS</p>
          <h2 className="institutional-title mt-4 max-w-3xl text-4xl sm:text-5xl">Tecnologia própria a serviço da operação comercial.</h2>
          <div className="mt-12 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {features.map(([title, text], index) => (
              <article key={title} className="py-3">
                <p className="text-xs text-institutional-muted">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 text-2xl text-institutional-black">{title}</h3>
                <p className="mt-3 leading-7 text-institutional-muted">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-institutional-light py-10"><nav aria-label="Soluções conectadas à Nexus" className="institutional-container flex flex-wrap gap-6">
        <Link to="/solucoes/automacao" className="text-institutional-black underline underline-offset-4">Automação de atendimento no WhatsApp</Link>
        <Link to="/solucoes/inteligencia-comercial" className="text-institutional-black underline underline-offset-4">Inteligência comercial e remarketing</Link>
        <Link to="/vendimais" className="text-institutional-black underline underline-offset-4">Solução Vendi.Mais®</Link>
        <Link to="/segmentos/glp" className="text-institutional-black underline underline-offset-4">Tecnologia para revendas de gás</Link>
      </nav></section>
      <InstitutionalCta title="Veja como a Mercury Nexus® pode fazer parte da sua operação." description="Converse com nossa equipe sobre atendimento, relacionamento, automação e organização comercial." />
    </InstitutionalLayout>
  </>
);

export default TechnologyPage;
