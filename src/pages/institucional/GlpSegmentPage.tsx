import { ArrowRight, ArrowUpRight, BarChart3, MessageCircle, Search, Tag, UserMinus, Megaphone } from "lucide-react";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import { breadcrumb, serviceSchema } from "@/lib/seo";
import InstitutionalLayout from "@/components/institutional/InstitutionalLayout";
import PageHero from "@/components/institutional/PageHero";
import InstitutionalCta from "@/components/institutional/InstitutionalCta";
import GlpEcosystem from "@/components/institutional/GlpEcosystem";
import ClientGallery from "@/components/institutional/ClientGallery";
import RealCases from "@/components/institutional/RealCases";
import BrazilCommunityMap from "@/components/institutional/BrazilCommunityMap";
import Reveal from "@/components/institutional/Reveal";
import { communityAuthority } from "@/components/institutional/authority";
import { getSegment } from "@/components/institutional/data";
import { trackInstitutionalEvent, WHATSAPP_URL } from "@/components/institutional/config";

const pains = [
  { icon: Search, title: "Seus concorrentes aparecem primeiro no Google", text: "Todos os dias, consumidores pesquisam por gás de cozinha, disk gás e revendas próximas. Quando sua empresa não possui uma presença digital estruturada, pode perder oportunidades de venda para concorrentes da região." },
  { icon: UserMinus, title: "Seus antigos clientes deixaram de comprar de você", text: "Sem estratégias de acompanhamento e relacionamento, sua revenda pode perder clientes que já conhecem sua empresa e que poderiam voltar a comprar." },
  { icon: Megaphone, title: "Você depende de indicações e panfletos", text: "Estratégias tradicionais continuam relevantes, mas podem ser complementadas por canais digitais capazes de alcançar consumidores no momento em que precisam comprar gás." },
  { icon: MessageCircle, title: "Seu WhatsApp recebe contatos, mas nem todos viram pedidos", text: "Uma operação de atendimento mais organizada, ágil e inteligente pode melhorar o aproveitamento das oportunidades comerciais." },
  { icon: Tag, title: "Você precisa reduzir o preço para competir", text: "Construir presença digital, relacionamento, confiança e fidelização pode ajudar sua revenda a se diferenciar sem depender exclusivamente de descontos." },
  { icon: BarChart3, title: "Você não sabe de onde vêm seus clientes", text: "Acompanhar os canais de aquisição e a recorrência dos consumidores permite tomar decisões comerciais mais fundamentadas." },
];

const pillars = [
  { title: "Conquistar novos clientes", text: "Google Ads, presença no Google Maps e estratégias de marketing digital para alcançar consumidores que procuram gás na região atendida pela revenda." },
  { title: "Recuperar clientes antigos", text: "Inteligência comercial e remarketing para identificar oportunidades de reativação de consumidores que deixaram de comprar da revenda." },
  { title: "Fidelizar consumidores", text: "Relacionamento, indicações, lembrança de marca, brindes e estímulo à recorrência dos pedidos." },
  { title: "Estruturar a operação comercial", text: "Organização da presença digital, do atendimento, da carteira de clientes, dos indicadores de desempenho e das estratégias de crescimento." },
];

const structureTopics = ["Organização comercial", "Definição da região atendida", "Planejamento da aquisição de clientes", "Gestão da carteira de consumidores", "Organização do atendimento", "Acompanhamento de indicadores", "Fidelização", "Inteligência comercial", "Rentabilidade", "Investimento em marketing"];

const sizes = [
  { range: "Até 500 botijões por mês", text: "Costuma concentrar o atendimento no proprietário. O desafio é ganhar visibilidade na região, organizar o WhatsApp e transformar compradores ocasionais em clientes recorrentes." },
  { range: "De 500 a 1.000 botijões por mês", text: "A demanda cresce e a carteira de clientes fica maior. O desafio é acompanhar a recompra, reduzir pedidos perdidos no atendimento e saber quais canais trazem resultado." },
  { range: "Acima de 1.000 botijões por mês", text: "Com equipe e área de entrega maiores, o desafio é padronizar processos, medir indicadores comerciais e planejar investimentos de marketing por região." },
];

const card = "rounded-2xl border border-institutional-line bg-institutional-white p-6";

const GlpSegmentPage = () => {
  const segment = getSegment("glp")!;
  const path = "/segmentos/glp";
  return <>
    <SEO title="Marketing para Revendas de Gás e GLP | Mercury" description="Venda mais gás e conquiste clientes na sua região com marketing especializado em GLP, Google Ads, automação de WhatsApp e recuperação de clientes." canonical={path} ogImage={segment.image} jsonLd={[breadcrumb([["Início", "/"], ["Segmentos", "/segmentos"], [segment.name, path]]), serviceSchema("Marketing para revendas de gás e GLP", "Marketing, tecnologia e inteligência comercial para revendas de gás: Google Ads, presença no Google, automação de WhatsApp, recuperação e fidelização de clientes.", path, segment.solutions)]} />
    <InstitutionalLayout>
      <PageHero eyebrow="MERCURY GLP — MARKETING E TECNOLOGIA PARA REVENDAS DE GÁS" title={<>Venda mais gás. <span className="text-institutional-yellow">Pare de perder clientes na sua região.</span></>} description="Aumente as vendas da sua revenda de gás, conquiste novos consumidores no Google, recupere clientes que deixaram de comprar de você e desenvolva uma operação comercial mais estruturada." logo={segment.logo} image={segment.image} imageSrcSet={segment.imageSrcSet} imageAlt={segment.imageAlt} squareImage>
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" onClick={() => trackInstitutionalEvent("Contact", "Quero aumentar minhas vendas — Mercury GLP")} className="institutional-button bg-institutional-yellow text-institutional-black">Quero aumentar minhas vendas <ArrowUpRight size={17} /></a>
        <Link to="/comunidade" onClick={() => trackInstitutionalEvent("ViewContent", "Participar da comunidade — hero Mercury GLP")} className="institutional-button border-institutional-white/25 text-institutional-white">Participar da comunidade gratuita</Link>
      </PageHero>
      <section className="bg-institutional-black pb-14 text-institutional-white/80"><div className="institutional-container"><p className="max-w-3xl text-lg leading-8">A Mercury reúne marketing, tecnologia e inteligência comercial especializada no mercado de GLP para ajudar revendedores a crescerem de forma estratégica.</p></div></section>

      <section className="bg-institutional-light py-16 sm:py-20"><div className="institutional-container">
        <h2 className="institutional-title max-w-4xl text-3xl sm:text-4xl">Sua revenda de gás está perdendo clientes sem perceber?</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{pains.map(({ icon: Icon, title, text }) => <Reveal key={title}><article className={`${card} h-full`}><Icon aria-hidden="true" size={22} className="text-institutional-muted" /><h3 className="mt-4 text-xl leading-snug">{title}</h3><p className="mt-3 text-base leading-7 text-institutional-muted">{text}</p></article></Reveal>)}</div>
      </div></section>

      <section className="bg-institutional-white py-16 sm:py-20"><div className="institutional-container">
        <h2 className="institutional-title max-w-4xl text-3xl sm:text-4xl">Como aumentar as vendas da sua revenda de gás</h2>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-institutional-muted">O crescimento comercial de uma revenda envolve quatro pilares integrados. A Mercury não trabalha apenas com anúncios: atua em todo o desenvolvimento comercial da revenda de GLP.</p>
        <div className="mt-10 grid gap-10 md:grid-cols-2">{pillars.map((item, index) => <Reveal key={item.title}><article className="border-t border-institutional-line pt-6"><p className="text-lg text-institutional-muted">0{index + 1}</p><h3 className="mt-3 text-2xl">{item.title}</h3><p className="mt-3 text-lg leading-8 text-institutional-muted">{item.text}</p></article></Reveal>)}</div>
      </div></section>

      <section className="bg-institutional-light py-16 sm:py-20"><div className="institutional-container">
        <h2 className="institutional-title max-w-4xl text-3xl sm:text-4xl">Marketing especializado para revendas de gás e GLP</h2>
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <article className={card}><h3 className="text-2xl">Google Ads para revendas de gás</h3><p className="mt-3 text-base leading-7 text-institutional-muted">Conquiste consumidores que estão procurando gás no Google e no Google Maps. As campanhas são planejadas para a região efetivamente atendida pela revenda, com investimento concentrado onde a entrega acontece e acompanhamento dos contatos gerados. Não prometemos primeiras posições nem quantidade garantida de vendas.</p><Link to="/solucoes/gestao-de-trafego" className="mt-4 inline-flex items-center gap-2 text-sm underline underline-offset-4">Gestão de tráfego pago <ArrowRight size={14} /></Link></article>
          <article className={card}><h3 className="text-2xl">Presença digital para revendas de GLP</h3><p className="mt-3 text-base leading-7 text-institutional-muted">Aprimore a presença da sua empresa no Google, facilite a localização da revenda e fortaleça sua credibilidade: Perfil da Empresa completo, fotografias reais, horários, canais de contato e incentivo a avaliações legítimas de clientes, sem avaliações falsas ou recompensas por notas positivas.</p><Link to="/solucoes/presenca-digital" className="mt-4 inline-flex items-center gap-2 text-sm underline underline-offset-4">Presença digital <ArrowRight size={14} /></Link></article>
          <article className={card}><h3 className="text-2xl"><span className="inline-block bg-institutional-black px-2 py-1 text-institutional-white">Mercury Nexus®</span></h3><p className="mt-3 text-base leading-7 text-institutional-muted">Plataforma proprietária da Mercury que reúne atendimento, CRM, automação de WhatsApp, remarketing e análise de dados. Ajuda a organizar a comunicação com os clientes da revenda e a identificar consumidores que deixaram de comprar, para ações de reativação. Não é um ERP de estoque, emissão fiscal ou contabilidade.</p><Link to="/tecnologia" onClick={() => trackInstitutionalEvent("ViewContent", "Conhecer Mercury Nexus — Mercury GLP")} className="mt-4 inline-flex items-center gap-2 text-sm underline underline-offset-4">Tecnologia para revendas de gás <ArrowRight size={14} /></Link></article>
          <article className={card}><h3 className="text-2xl">Creatto</h3><p className="mt-3 text-base leading-7 text-institutional-muted">Materiais comerciais, placas NFC, soluções de identificação e brindes personalizados para revendas de gás, vendidos pela Mercury Loja.</p><Link to="/loja/segmento/revenda-de-gas" onClick={() => trackInstitutionalEvent("ViewContent", "Produtos Creatto — Mercury GLP")} className="mt-4 inline-flex items-center gap-2 text-sm underline underline-offset-4">Produtos para revendas de gás <ArrowRight size={14} /></Link></article>
        </div>
      </div></section>

      <section className="bg-institutional-white py-16 sm:py-20"><div className="institutional-container grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <div><h2 className="institutional-title text-3xl sm:text-4xl">Como estruturar sua revenda de gás para crescer</h2><p className="mt-5 text-lg leading-8 text-institutional-muted">Crescer com consistência exige mais do que anunciar. Uma revenda estruturada sabe qual região atende, de onde vêm seus clientes, quanto custa conquistar cada um e quando cada consumidor costuma voltar a comprar.</p><ul className="mt-6 grid gap-x-6 gap-y-3 text-base sm:grid-cols-2">{structureTopics.map((topic) => <li key={topic} className="flex items-start gap-3"><span className="mt-2.5 h-1 w-4 shrink-0 bg-institutional-yellow" />{topic}</li>)}</ul></div>
        <div><h3 className="text-2xl">Desafios comuns por porte de revenda</h3><p className="mt-2 text-sm text-institutional-muted">Faixas de classificação comercial da Mercury, não uma classificação oficial do mercado.</p><div className="mt-6 space-y-5">{sizes.map((item) => <article key={item.range} className="border-t border-institutional-line pt-5"><h4 className="text-xl">{item.range}</h4><p className="mt-2 text-base leading-7 text-institutional-muted">{item.text}</p></article>)}</div></div>
      </div></section>

      <section className="bg-institutional-black py-16 text-institutional-white sm:py-20"><div className="institutional-container grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <div>
          <p className="institutional-eyebrow text-institutional-yellow">COMUNIDADE MERCURY GLP BRASIL</p>
          <h2 className="institutional-title mt-5 text-3xl sm:text-4xl">Faça parte do grupo gratuito de revendedores de gás do Brasil</h2>
          <p className="mt-5 text-lg leading-8 text-institutional-white/80">A Comunidade Mercury GLP Brasil conecta empresários e profissionais do mercado de gás de diferentes regiões do país, promovendo troca de experiências, conhecimento, estratégias comerciais e desenvolvimento empresarial.</p>
          <ul className="mt-7 grid gap-4 sm:grid-cols-2">{[`Mais de ${communityAuthority.minimumMembers} integrantes`, `Presença em ${communityAuthority.representedStates} das ${communityAuthority.totalStates} unidades federativas`, `Presença nas ${communityAuthority.regions === 5 ? "cinco" : communityAuthority.regions} regiões brasileiras`, "Participação gratuita"].map((item) => <li key={item} className="flex items-center gap-3"><span className="h-1.5 w-1.5 shrink-0 rounded-full bg-institutional-yellow" />{item}</li>)}</ul>
          <p className="mt-5 text-xs leading-5 text-institutional-white/60">Indicadores da comunidade informados pela administração; não representam a carteira de clientes da Mercury.</p>
          <Link to="/comunidade" onClick={() => trackInstitutionalEvent("ViewContent", "Quero participar gratuitamente — Mercury GLP")} className="institutional-button mt-7 bg-institutional-yellow text-institutional-black">Quero participar gratuitamente <ArrowRight size={17} /></Link>
        </div>
        <BrazilCommunityMap />
      </div></section>

      <GlpEcosystem />
      <ClientGallery segment="glp" title="Conheça revendas de gás que trabalham com a Mercury" />
      <RealCases segment="glp" />
      <InstitutionalCta title="Qual é o próximo passo da sua revenda?" description="Conte para nossa equipe como sua revenda trabalha hoje, qual região você atende e quais desafios comerciais precisa resolver." />
    </InstitutionalLayout>
  </>;
};

export default GlpSegmentPage;
