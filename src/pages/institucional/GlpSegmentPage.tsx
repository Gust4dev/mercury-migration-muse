import { ArrowRight, ArrowUpRight, BarChart3, MessageCircle, Search, UserMinus } from "lucide-react";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription, DialogClose } from "@/components/ui/dialog";
import { breadcrumb, serviceSchema } from "@/lib/seo";
import InstitutionalLayout from "@/components/institutional/InstitutionalLayout";
import InstitutionalCta from "@/components/institutional/InstitutionalCta";
import GlpEcosystem from "@/components/institutional/GlpEcosystem";
import HomeLogos from "@/components/institutional/HomeLogos";
import BrazilCommunityMap from "@/components/institutional/BrazilCommunityMap";
import { communityAuthority, nexusCaptures } from "@/components/institutional/authority";
import { getSegment } from "@/components/institutional/data";
import { trackInstitutionalEvent, WHATSAPP_URL } from "@/components/institutional/config";
import glpHero from "@/assets/institutional/glp-operacao.webp";
import glpHeroMedium from "@/assets/institutional/glp-operacao-800.webp";
import glpHeroSmall from "@/assets/institutional/glp-operacao-480.webp";
import jocigasFacade from "@/assets/institutional/glp-jocigas-fachada.webp";
import jocigasProfile from "@/assets/institutional/glp-jocigas-google.webp";
import imperioProfile from "@/assets/institutional/glp-imperio-google.webp";
import expressProfile from "@/assets/institutional/glp-express-google.webp";
import campaignCapture from "@/assets/institutional/glp-campanhas-google.webp";
import mouragas from "@/assets/logos/mouragas.png";
import diskPopular from "@/assets/logos/disk-popular.png";
import fernandesGas from "@/assets/logos/fernandes-gas.jpg";
import consigaz from "@/assets/logos/consigaz.png";
import chamaViva from "@/assets/logos/chama-viva.webp";
import realGas from "@/assets/logos/real-gas-agua.webp";
import fogoGas from "@/assets/logos/fogo-gas.webp";
import imperioGas from "@/assets/logos/imperio-gas-agua.webp";
import viniGas from "@/assets/logos/vini-gas-agua.webp";
import divino from "@/assets/logos/divino-emporio.webp";
import fastGas from "@/assets/logos/fast-gas.webp";
import goias from "@/assets/logos/goias-distribuidora.webp";
import muniz from "@/assets/logos/muniz-gas.webp";

const pains = [
  { icon: Search, title: "Seus concorrentes aparecem primeiro no Google.", text: "Quando sua revenda não aparece nas buscas da região, o consumidor pode encontrar e chamar outro fornecedor antes de conhecer sua empresa." },
  { icon: UserMinus, title: "Seus antigos clientes deixaram de comprar.", text: "Sem acompanhamento da carteira, consumidores que já conheciam sua revenda podem ficar inativos sem que ninguém perceba o momento de reativar o relacionamento." },
  { icon: MessageCircle, title: "Seu WhatsApp recebe contatos que não viram pedidos.", text: "Atendimento organizado, respostas ágeis e automação ajudam a aproveitar melhor cada conversa e dar continuidade às oportunidades comerciais." },
  { icon: BarChart3, title: "Você não sabe quais canais realmente geram vendas.", text: "Indicadores e organização comercial mostram de onde vêm os contatos e quais ações merecem mais investimento, sem depender apenas de percepção." },
];

const pillars = [
  { title: "Aquisição de clientes", text: "Google Ads, presença digital e Google Maps para alcançar consumidores que procuram gás na região atendida pela revenda." },
  { title: "Recuperação de clientes", text: "Remarketing, relacionamento e identificação de consumidores inativos para criar oportunidades de reativação." },
  { title: "Atendimento e fidelização", text: "Automação de WhatsApp, CRM e inteligência artificial para organizar conversas, pedidos e relacionamento." },
  { title: "Inteligência comercial", text: "Indicadores, acompanhamento de desempenho e organização comercial para orientar as próximas decisões." },
];

const campaignMetrics = [
  { value: "34,5 mil", label: "impressões" },
  { value: "1,32 mil", label: "cliques nos anúncios" },
  { value: "R$ 1,63", label: "de custo médio por clique" },
  { value: "R$ 2,16 mil", label: "de investimento em mídia" },
];

const clientLogos = [
  { name: "Moura Gás", logo: mouragas },
  { name: "Disk Gás Popular", logo: diskPopular },
  { name: "Fernandes Gás", logo: fernandesGas },
  { name: "Consigaz", logo: consigaz },
  { name: "Chama Viva Gás e Água", logo: chamaViva },
  { name: "Real Gás e Água", logo: realGas },
  { name: "Fogo Gás", logo: fogoGas },
  { name: "Império Gás e Água", logo: imperioGas },
  { name: "Vini Gás e Água", logo: viniGas },
  { name: "Divino Empório e Conveniência", logo: divino },
  { name: "Fast Gás", logo: fastGas },
  { name: "Goiás Distribuidora", logo: goias },
  { name: "Muniz Gás", logo: muniz },
];

const profiles = [
  { name: "Jocigás", location: "Caraguatatuba, SP", rating: "5,0 estrelas e 263 avaliações", image: jocigasProfile, width: 435, height: 275, alt: "Perfil público da Jocigás no Google, com 5,0 estrelas e 263 avaliações" },
  { name: "Império Gás & Água", location: "São José, SC", rating: "4,9 estrelas e 48 avaliações", image: imperioProfile, width: 952, height: 344, alt: "Perfil público da Império Gás & Água no Google, com 4,9 estrelas e 48 avaliações" },
  { name: "Gás Express Sul da Ilha", location: "Florianópolis, SC", rating: "4,6 estrelas e 22 avaliações", image: expressProfile, width: 941, height: 311, alt: "Perfil público da Gás Express Sul da Ilha no Google, com 4,6 estrelas e 22 avaliações" },
];

const nexusFeatures = ["CRM", "Automação de WhatsApp", "Atendimento com inteligência artificial", "Remarketing", "Recuperação de clientes", "Análise de dados"];

const GlpSegmentPage = () => {
  const segment = getSegment("glp")!;
  const path = "/segmentos/glp";
  return <>
    <SEO title="Marketing para Revendas de Gás e GLP | Mercury" description="Venda mais gás e conquiste clientes na sua região com marketing especializado em GLP, Google Ads, automação de WhatsApp e recuperação de clientes." canonical={path} ogImage={segment.image} jsonLd={[breadcrumb([["Início", "/"], ["Segmentos", "/segmentos"], [segment.name, path]]), serviceSchema("Marketing para revendas de gás e GLP", "Marketing, tecnologia e inteligência comercial para revendas de gás: Google Ads, presença no Google, automação de WhatsApp, recuperação e fidelização de clientes.", path, segment.solutions)]} />
    <InstitutionalLayout>
      <section data-ga-section="hero" className="bg-institutional-black pb-14 pt-28 text-institutional-white sm:pb-20 sm:pt-36">
        <div className="institutional-container grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <div>
            <div className="flex items-center gap-4">
              <img src={segment.logo} alt="" aria-hidden="true" className="h-14 w-14 rounded-2xl" />
              <p className="institutional-eyebrow text-institutional-yellow">MERCURY GLP — MARKETING E TECNOLOGIA</p>
            </div>
            <h1 className="institutional-display mt-6 text-4xl sm:text-5xl lg:text-[3.65rem]">Venda mais gás. <span className="text-institutional-yellow">Pare de perder clientes na sua região.</span></h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-institutional-white/80">Marketing, tecnologia e inteligência comercial para revendas de gás que querem conquistar novos clientes, recuperar consumidores e aumentar suas vendas.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" onClick={() => trackInstitutionalEvent("Contact", "Quero aumentar minhas vendas — Mercury GLP")} className="institutional-button bg-institutional-yellow text-institutional-black">Quero aumentar minhas vendas <ArrowUpRight size={17} /></a>
              <Link to="/comunidade" onClick={() => trackInstitutionalEvent("ViewContent", "Participar da comunidade — hero Mercury GLP")} className="institutional-button border-institutional-white/25 text-institutional-white">Participar da comunidade gratuita</Link>
            </div>
          </div>
          <figure>
            <div className="aspect-[16/10] overflow-hidden rounded-[20px]">
              <img src={glpHero} srcSet={`${glpHeroSmall} 480w, ${glpHeroMedium} 800w, ${glpHero} 1600w`} sizes="(min-width: 1024px) 50vw, 100vw" width={1600} height={900} alt="Equipe e caminhão em operação de GLP com botijões" loading="eager" decoding="async" className="h-full w-full object-cover object-[62%_center]" />
            </div>
          </figure>
        </div>
      </section>

      <HomeLogos glp logos={clientLogos} title="Revendas de gás que fazem parte da nossa trajetória." />

      <section data-ga-section="desafios" className="bg-institutional-white py-14 sm:py-16">
        <div className="institutional-container grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14">
          <div>
            <p className="institutional-eyebrow text-institutional-muted">DESAFIOS COMERCIAIS</p>
            <h2 className="institutional-title mt-4 text-3xl sm:text-4xl">O que pode estar limitando as vendas da sua revenda?</h2>
          </div>
          <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {pains.map(({ icon: Icon, title, text }) => <article key={title} className="border-t border-institutional-line pt-5"><Icon aria-hidden="true" size={21} className="text-institutional-muted" /><h3 className="mt-3 text-xl leading-snug">{title}</h3><p className="mt-2 text-base leading-7 text-institutional-muted">{text}</p></article>)}
          </div>
        </div>
      </section>

      <section data-ga-section="metodologia" className="bg-institutional-light py-14 sm:py-16">
        <div className="institutional-container">
          <p className="institutional-eyebrow text-institutional-muted">COMO A MERCURY AJUDA SUA REVENDA</p>
          <div className="mt-4 grid gap-5 lg:grid-cols-2 lg:gap-14">
            <h2 className="institutional-title text-3xl sm:text-4xl">Quatro pilares para desenvolver sua operação comercial.</h2>
            <p className="max-w-2xl text-lg leading-8 text-institutional-muted">A Mercury integra marketing, tecnologia e inteligência comercial para que aquisição, relacionamento e atendimento trabalhem na mesma direção.</p>
          </div>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((item, index) => <article key={item.title} className="border-t-2 border-institutional-black pt-5"><p className="text-sm text-institutional-muted">0{index + 1}</p><h3 className="mt-4 text-2xl leading-tight">{item.title}</h3><p className="mt-3 text-base leading-7 text-institutional-muted">{item.text}</p></article>)}
          </div>
        </div>
      </section>

      <section data-ga-section="resultados" className="bg-institutional-black py-14 text-institutional-white sm:py-16">
        <div className="institutional-container">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-14">
            <div><p className="institutional-eyebrow text-institutional-yellow">RESULTADOS REAIS DE MARKETING</p><h2 className="institutional-title mt-4 text-3xl sm:text-4xl">Marketing especializado para revendas de gás.</h2></div>
            <p className="max-w-xl text-base leading-7 text-institutional-white/75">Indicadores das campanhas apresentadas no período de 26/11/2026 a 26/12/2026.</p>
          </div>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {campaignMetrics.map((metric) => <div key={metric.label} className="border-t border-institutional-white/25 pt-5"><p className="text-4xl leading-none text-institutional-yellow sm:text-5xl">{metric.value}</p><p className="mt-3 text-base leading-6 text-institutional-white/75">{metric.label}</p></div>)}
          </div>
          <figure className="mt-10 overflow-hidden rounded-2xl bg-institutional-white">
            <img src={campaignCapture} width={1210} height={275} alt="Captura real das campanhas no Google Ads com indicadores e gráfico do período" loading="lazy" decoding="async" className="w-full object-contain" />
          </figure>
          <Dialog>
            <DialogTrigger asChild><button type="button" className="mt-3 min-h-11 text-sm underline underline-offset-4 md:hidden">Ampliar captura do Google Ads</button></DialogTrigger>
            <DialogContent className="institutional-site w-[calc(100%-2rem)] max-w-5xl rounded-xl p-4 [&>button:last-child]:hidden">
              <div className="flex items-center justify-between gap-3">
                <DialogTitle className="text-lg">Captura do Google Ads</DialogTitle>
                <DialogClose asChild><button type="button" className="min-h-11 px-3 text-sm underline">Fechar imagem</button></DialogClose>
              </div>
              <DialogDescription>Deslize a imagem para os lados para consultar os indicadores e o gráfico.</DialogDescription>
              <div className="overflow-x-auto rounded-lg" tabIndex={0} role="region" aria-label="Captura ampliada do Google Ads">
                <img src={campaignCapture} width={1210} height={275} alt="Indicadores e gráfico das campanhas no Google Ads ampliados" className="block h-auto w-[1210px] max-w-none" />
              </div>
            </DialogContent>
          </Dialog>
          <div className="mt-7 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <p className="max-w-3xl text-sm leading-6 text-institutional-white/65">Cliques não representam vendas, pedidos ou leads confirmados. Os números acima correspondem às campanhas apresentadas e não a todos os clientes da Mercury.</p>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" onClick={() => trackInstitutionalEvent("Contact", "Conversar sobre campanhas — Mercury GLP")} className="institutional-button shrink-0 bg-institutional-yellow text-institutional-black">Conversar sobre minha revenda <ArrowUpRight size={17} /></a>
          </div>
        </div>
      </section>

      <section data-ga-section="presenca-digital" className="bg-institutional-light py-14 sm:py-16">
        <div className="institutional-container">
          <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            <figure><img src={jocigasFacade} width={680} height={431} alt="Fachada da revenda Jocigás, com veículo e botijões" loading="lazy" decoding="async" className="aspect-[16/10] w-full rounded-2xl object-cover" /></figure>
            <div>
              <p className="institutional-eyebrow text-institutional-muted">PRESENÇA DIGITAL E EXPERIÊNCIA COM REVENDAS</p>
              <h2 className="institutional-title mt-4 text-3xl sm:text-4xl">Revendas de gás presentes no mercado digital.</h2>
              <p className="mt-5 text-lg leading-8 text-institutional-muted">Uma presença bem organizada no Google ajuda o consumidor a encontrar a revenda, consultar informações e iniciar o contato com mais confiança.</p>
              <Link to="/solucoes/presenca-digital" className="mt-6 inline-flex items-center gap-2 text-sm underline underline-offset-4">Conhecer presença digital <ArrowRight size={15} /></Link>
            </div>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {profiles.map((profile) => <figure key={profile.name} className="rounded-2xl border border-institutional-line/70 bg-institutional-white p-3">
              <div className="flex h-52 items-center justify-center overflow-hidden rounded-xl bg-institutional-light">
                <img src={profile.image} width={profile.width} height={profile.height} alt={profile.alt} loading="lazy" decoding="async" className="max-h-full w-full object-contain" />
              </div>
              <figcaption className="p-3"><h3 className="text-xl">{profile.name}</h3><p className="mt-1 text-sm text-institutional-muted">{profile.location}</p><p className="mt-2 text-sm">{profile.rating}</p></figcaption>
            </figure>)}
          </div>
          <p className="mt-5 text-xs leading-5 text-institutional-muted">Indicadores correspondentes às capturas fornecidas; não representam necessariamente resultados gerados pela Mercury.</p>
        </div>
      </section>

      <section data-ga-section="tecnologia" className="bg-institutional-white py-14 sm:py-16">
        <div className="institutional-container grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div>
            <p className="institutional-eyebrow text-institutional-muted">TECNOLOGIA PROPRIETÁRIA</p>
            <h2 className="institutional-title mt-4 text-3xl sm:text-4xl"><span className="inline-block bg-institutional-black px-2 py-1 text-institutional-white">Mercury Nexus®</span> para o desenvolvimento comercial da sua revenda.</h2>
            <p className="mt-5 text-lg leading-8 text-institutional-muted">Tecnologia da Mercury para organizar o relacionamento com clientes, automatizar o atendimento e transformar dados da operação em ações comerciais.</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">{nexusFeatures.map((feature) => <li key={feature} className="flex items-start gap-3 text-base"><span className="mt-3 h-1 w-4 shrink-0 bg-institutional-yellow" />{feature}</li>)}</ul>
            <Link to="/tecnologia" onClick={() => trackInstitutionalEvent("ViewContent", "Conhecer Mercury Nexus — Mercury GLP")} className="mt-7 inline-flex items-center gap-2 text-sm underline underline-offset-4">Conhecer a tecnologia <ArrowRight size={15} /></Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {nexusCaptures.map((capture, index) => <figure key={capture.title} className={index === 0 ? "sm:col-span-2" : ""}><img src={capture.image} width={1055} height={486} alt={capture.alt} loading="lazy" decoding="async" className="w-full rounded-2xl border border-institutional-line/70 object-contain" /><figcaption className="mt-2 text-sm text-institutional-muted">{capture.title} · captura real da plataforma</figcaption></figure>)}
          </div>
        </div>
      </section>

      <section data-ga-section="comunidade" className="bg-institutional-black py-14 text-institutional-white sm:py-16">
        <div className="institutional-container grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div>
            <p className="institutional-eyebrow text-institutional-yellow">COMUNIDADE MERCURY GLP BRASIL</p>
            <h2 className="institutional-title mt-4 text-3xl sm:text-4xl">Conhecimento e conexões para revendedores de gás.</h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-institutional-white/80">Uma comunidade empresarial gratuita para trocar experiências, estratégias comerciais e conhecimento sobre o mercado de GLP.</p>
            <div className="mt-8 grid grid-cols-3 gap-3 sm:gap-6">
              <div><p className="text-3xl leading-none text-institutional-yellow sm:text-5xl">400+</p><p className="mt-3 text-sm leading-5 text-institutional-white/75">integrantes</p></div>
              <div><p className="text-3xl leading-none text-institutional-yellow sm:text-5xl">25<span className="text-xl sm:text-3xl">/27</span></p><p className="mt-3 text-sm leading-5 text-institutional-white/75">unidades federativas representadas</p></div>
              <div><p className="text-3xl leading-none text-institutional-yellow sm:text-5xl">5</p><p className="mt-3 text-sm leading-5 text-institutional-white/75">regiões brasileiras</p></div>
            </div>
            <p className="mt-6 text-xs leading-5 text-institutional-white/60">Indicadores da comunidade informados pela administração; não representam a carteira de clientes da Mercury.</p>
            <Link to={communityAuthority.destination} onClick={() => trackInstitutionalEvent("ViewContent", "Quero participar gratuitamente — Mercury GLP")} className="institutional-button mt-7 bg-institutional-yellow text-institutional-black">Participar da comunidade gratuita <ArrowRight size={17} /></Link>
          </div>
          <BrazilCommunityMap />
        </div>
      </section>

      <GlpEcosystem />
      <InstitutionalCta title="Qual é o próximo passo da sua revenda?" description="Conte para nossa equipe como sua revenda trabalha hoje, qual região você atende e quais desafios comerciais precisa resolver." />
    </InstitutionalLayout>
  </>;
};

export default GlpSegmentPage;
