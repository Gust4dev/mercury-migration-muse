import { ArrowRight, ArrowUpRight, Camera, MapPin, Megaphone, MessageCircle, Phone, Search, ShieldCheck, Star, ThumbsUp } from "lucide-react";
import { Link } from "react-router-dom";
import { useRef } from "react";
import SEO from "@/components/SEO";
import { breadcrumb, serviceSchema } from "@/lib/seo";
import InstitutionalLayout from "@/components/institutional/InstitutionalLayout";
import InstitutionalCta from "@/components/institutional/InstitutionalCta";
import Reveal from "@/components/institutional/Reveal";
import { solutionDetails, segmentDetails } from "@/components/institutional/data";
import { trackInstitutionalEvent, WHATSAPP_URL } from "@/components/institutional/config";
import pesquisaGoogle from "@/assets/institutional/pd-pesquisa-google.webp";
import jocigasProfile from "@/assets/institutional/glp-jocigas-google.webp";
import imperioProfile from "@/assets/institutional/glp-imperio-google.webp";
import expressProfile from "@/assets/institutional/glp-express-google.webp";

const PATH = "/solucoes/presenca-digital";

export const PRESENCA_DIGITAL_SEO = {
  title: "Presença Digital e Perfil da Empresa no Google | Mercury",
  description:
    "Organize a presença digital da sua empresa e seu Perfil da Empresa no Google para facilitar a descoberta local, o contato e o relacionamento com clientes.",
};

const steps = [
  { icon: Search, title: "Pesquisa no Google", text: "O consumidor procura o produto ou serviço que precisa na sua região." },
  { icon: MapPin, title: "Encontra empresas em destaque", text: "Os resultados locais mostram primeiro as empresas mais visíveis e melhor apresentadas." },
  { icon: Star, title: "Compara antes de decidir", text: "Avaliações, horários, fotografias e localização influenciam a escolha." },
  { icon: MessageCircle, title: "Escolhe com quem falar", text: "A decisão termina em uma ligação ou em uma mensagem no WhatsApp." },
];

const services = [
  { icon: MapPin, title: "Otimização do Perfil da Empresa no Google", text: "Revisão e organização das informações que o consumidor encontra quando pesquisa sua empresa." },
  { icon: Search, title: "Estratégia de posicionamento local", text: "Ação contínua para ampliar a visibilidade da empresa nas buscas da região atendida." },
  { icon: Camera, title: "Organização de fotografias e informações comerciais", text: "Apresentação consistente de serviços, diferenciais, horários e contatos." },
  { icon: ShieldCheck, title: "Gestão da reputação digital", text: "Acompanhamento da apresentação pública e das informações que circular sobre a empresa." },
  { icon: ThumbsUp, title: "Incentivo a avaliações legítimas", text: "Orientação para solicitar avaliações de clientes reais, sem compra de comentários." },
  { icon: Phone, title: "Facilitação do contato pelo telefone e WhatsApp", text: "Jornada clara para que o interessado fale com sua empresa no canal que preferir." },
];

const profiles = [
  { name: "Jocigás", location: "Caraguatatuba, SP", rating: "5,0 estrelas e 263 avaliações", image: jocigasProfile, width: 435, height: 275, alt: "Perfil público da Jocigás no Google, com 5,0 estrelas e 263 avaliações" },
  { name: "Império Gás & Água", location: "São José, SC", rating: "4,9 estrelas e 48 avaliações", image: imperioProfile, width: 952, height: 344, alt: "Perfil público da Império Gás & Água no Google, com 4,9 estrelas e 48 avaliações" },
  { name: "Gás Express Sul da Ilha", location: "Florianópolis, SC", rating: "4,6 estrelas e 22 avaliações", image: expressProfile, width: 941, height: 311, alt: "Perfil público da Gás Express Sul da Ilha no Google, com 4,6 estrelas e 22 avaliações" },
];

const PresencaDigitalPage = () => {
  const profilesRef = useRef<HTMLDivElement>(null);
  const moveProfile = (direction: number) => {
    const row = profilesRef.current;
    if (row) row.scrollBy({ left: direction * (row.firstElementChild!.getBoundingClientRect().width + 16), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };
  return (
  <>
    <SEO
      title={PRESENCA_DIGITAL_SEO.title}
      description={PRESENCA_DIGITAL_SEO.description}
      canonical={PATH}
      keywords="presença digital, Perfil da Empresa no Google, Google Meu Negócio, marketing local, Mercury Gestora"
      jsonLd={[
        breadcrumb([["Início", "/"], ["Soluções", "/solucoes"], ["Presença Digital", PATH]]),
        serviceSchema("Presença Digital e Perfil da Empresa no Google", PRESENCA_DIGITAL_SEO.description, PATH, services.map((service) => service.title)),
      ]}
    />
    <InstitutionalLayout>
      <section data-ga-section="hero" className="bg-institutional-black pb-16 pt-32 text-institutional-white sm:pb-20 sm:pt-40">
        <div className="institutional-container grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <div>
            <p className="institutional-eyebrow text-institutional-yellow">SOLUÇÕES MERCURY</p>
            <h1 className="institutional-display mt-5 text-4xl sm:text-5xl lg:text-[3.4rem]">
              Quando alguém procura pelo seu produto no Google, <span className="text-institutional-yellow">sua empresa aparece?</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-institutional-white/80">
              Seus próximos clientes estão pesquisando, comparando empresas e decidindo com quem entrar em contato. A Mercury ajuda sua empresa a conquistar visibilidade, fortalecer sua reputação e gerar mais oportunidades comerciais.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" onClick={() => trackInstitutionalEvent("Contact", "Interesse em Presença Digital")} className="institutional-button bg-institutional-yellow text-institutional-black">
                Fale com nossa equipe <ArrowUpRight size={17} />
              </a>
              <Link to="/solucoes" className="institutional-button border-institutional-white/25 text-institutional-white">Todas as soluções</Link>
            </div>
          </div>
          <figure className="w-full">
            <div className="pd-phone-stage">
              <div className="pd-phone">
                <div className="pd-screen">
                  <img src={pesquisaGoogle} width={540} height={1065} alt="Resultados locais do Google para a busca por gás de cozinha, com empresas em destaque, avaliações e botões de ligar, rotas e WhatsApp" loading="eager" decoding="async" />
                </div>
              </div>
            </div>
            <figcaption className="mt-4 text-center text-xs leading-5 text-institutional-white/55">
              Captura real de resultados locais no Google. A área do mapa foi desfocada para ocultar a localização de quem pesquisou.
            </figcaption>
          </figure>
        </div>
      </section>

      <section data-ga-section="jornada" className="bg-institutional-light py-14 sm:py-16">
        <div className="institutional-container">
          <p className="institutional-eyebrow text-institutional-muted">A DECISÃO DO CONSUMIDOR</p>
          <h2 className="institutional-title mt-4 max-w-3xl text-3xl sm:text-4xl">Como o consumidor escolhe uma empresa</h2>
          <ol className="commercial-journey mt-10 grid gap-6 md:grid-cols-4 md:gap-8">
            {steps.map(({ icon: Icon, title, text }, index) => (
              <li key={title} className="commercial-journey-step">
                <span className="commercial-journey-number">{String(index + 1).padStart(2, "0")}</span>
                <Icon aria-hidden="true" size={20} className="mt-4 text-institutional-muted" />
                <h3 className="mt-2 text-xl leading-snug">{title}</h3>
                <p className="mt-2 text-base leading-7 text-institutional-muted">{text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-3xl border-l-2 border-institutional-yellow pl-4 text-base leading-7 text-institutional-muted">
            Estar entre os primeiros resultados locais aumenta a chance de sua empresa ser considerada. A Mercury trabalha para ampliar essa visibilidade, sem prometer posições específicas nos resultados de busca.
          </p>
        </div>
      </section>

      <section data-ga-section="apresentacao" className="bg-institutional-white py-14 sm:py-16">
        <div className="institutional-container">
          <p className="institutional-eyebrow text-institutional-muted">EXEMPLOS REAIS</p>
          <h2 className="institutional-title mt-4 max-w-3xl text-3xl sm:text-4xl">Como sua empresa pode ser apresentada no Google</h2>
          <div ref={profilesRef} className="pd-profile-carousel mt-10 grid gap-5 md:grid-cols-3" role="region" aria-label="Exemplos reais de empresas no Google" tabIndex={0}>
            {profiles.map((profile) => (
              <figure key={profile.name} className="rounded-2xl border border-institutional-line/70 bg-institutional-white p-3">
                <div className="flex h-52 items-center justify-center overflow-hidden rounded-xl bg-institutional-light">
                  <img src={profile.image} width={profile.width} height={profile.height} alt={profile.alt} loading="lazy" decoding="async" className="max-h-full w-full object-contain" />
                </div>
                <figcaption className="p-3">
                  <h3 className="text-xl">{profile.name}</h3>
                  <p className="mt-1 text-sm text-institutional-muted">{profile.location}</p>
                  <p className="mt-2 text-sm">{profile.rating}</p>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="pd-profile-controls hidden">
            <p className="text-sm text-institutional-muted">Deslize para ver mais empresas</p>
            <div className="flex gap-2">
              <button type="button" aria-label="Exemplo anterior" onClick={() => moveProfile(-1)} className="flex h-11 w-11 items-center justify-center rounded-xl border border-institutional-line"><ArrowRight size={18} className="rotate-180" /></button>
              <button type="button" aria-label="Próximo exemplo" onClick={() => moveProfile(1)} className="flex h-11 w-11 items-center justify-center rounded-xl border border-institutional-line"><ArrowRight size={18} /></button>
            </div>
          </div>
          <p className="mt-5 text-xs leading-5 text-institutional-muted">
            Indicadores correspondentes às capturas fornecidas; não representam necessariamente resultados gerados pela Mercury.
          </p>
        </div>
      </section>

      <section data-ga-section="atuacao" className="bg-institutional-black py-14 text-institutional-white sm:py-16">
        <div className="institutional-container">
          <p className="institutional-eyebrow text-institutional-yellow">O QUE A MERCURY FAZ</p>
          <h2 className="institutional-title mt-4 max-w-3xl text-3xl sm:text-4xl">Uma presença digital organizada para facilitar a descoberta e o contato.</h2>
          <div className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {services.map(({ icon: Icon, title, text }) => (
              <article key={title} className="border-t border-institutional-white/25 pt-5">
                <Icon aria-hidden="true" size={21} className="text-institutional-yellow" />
                <h3 className="mt-3 text-xl leading-snug">{title}</h3>
                <p className="mt-2 text-base leading-7 text-institutional-white/75">{text}</p>
              </article>
            ))}
          </div>
          <div className="mt-12 grid gap-6 border-t border-institutional-white/25 pt-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <p className="max-w-3xl text-base leading-7 text-institutional-white/75">
              Presença local orgânica e anúncios pagos são frentes diferentes. A otimização do Perfil da Empresa no Google trabalha a apresentação que o consumidor encontra nas buscas e no Maps; os anúncios pagos compram espaço em posições patrocinadas. As duas podem se complementar.
            </p>
            <Link to="/solucoes/gestao-de-trafego" onClick={() => trackInstitutionalEvent("ViewContent", "Conhecer gestão de tráfego — Presença Digital")} className="institutional-button shrink-0 border-institutional-white/25 text-institutional-white">
              Conhecer gestão de tráfego <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="pd-explore bg-institutional-white py-12">
        <div className="institutional-container flex flex-wrap items-center gap-x-8 gap-y-4">
          <p className="mr-4 text-sm text-institutional-muted">Explore também:</p>
          {solutionDetails.filter((item) => item.slug !== "presenca-digital").map((item) => (
            <Link key={item.slug} to={`/solucoes/${item.slug}`} className="inline-flex items-center gap-2 text-institutional-black hover:text-institutional-muted">{item.name}<ArrowRight size={14} /></Link>
          ))}
          {segmentDetails.map((segment) => <Link key={segment.slug} to={`/segmentos/${segment.slug}`} className="text-institutional-black underline underline-offset-4">{segment.name}</Link>)}
          <Link to="/tecnologia" className="text-institutional-black underline underline-offset-4">Plataforma Nexus</Link>
          <Link to="/segmentos/glp" className="text-institutional-black underline underline-offset-4">Soluções para aumentar as vendas de GLP</Link>
        </div>
      </section>

      <InstitutionalCta title="Vamos conversar sobre presença digital?" description="Conte para nossa equipe como sua empresa trabalha hoje e quais desafios você precisa resolver." />
    </InstitutionalLayout>
  </>
);
};

export default PresencaDigitalPage;
