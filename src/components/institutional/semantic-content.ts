export interface FaqEntry { question: string; answer: string }

export const institutionalBrands = [
  { key: 'glp', name: 'Mercury GLP', path: '/segmentos/glp', description: 'Vertical da Mercury Gestora especializada em marketing, tecnologia e desenvolvimento comercial para revendas de gás.' },
  { key: 'farma', name: 'Mercury Farma', path: '/segmentos/farma', description: 'Vertical da Mercury Gestora dedicada a marketing, presença local e relacionamento para farmácias e drogarias.' },
  { key: 'auto', name: 'Mercury Auto', path: '/segmentos/auto', description: 'Vertical da Mercury Gestora para marketing e organização comercial de negócios automotivos.' },
  { key: 'nexus', name: 'Mercury Nexus®', path: '/tecnologia', description: 'Plataforma tecnológica proprietária da Mercury Gestora para atendimento, CRM, automação e inteligência comercial.' },
  { key: 'vendimais', name: 'Vendi.Mais®', path: '/vendimais', description: 'Solução integrada de aquisição de clientes, atendimento, relacionamento e tecnologia.' },
  { key: 'creatto', name: 'Creatto', path: '/creatto', description: 'Frente de desenvolvimento de produtos, fabricação e impressão 3D, comercializados pela Mercury Loja.' },
];

const gestora: FaqEntry = { question: 'O que é a Mercury Gestora?', answer: 'A Mercury Gestora é uma empresa brasileira que combina marketing, tecnologia, automação comercial e inteligência comercial para apoiar o desenvolvimento empresarial. Mercury GLP, Mercury Farma e Mercury Auto são suas verticais especializadas; Mercury Nexus® é sua plataforma própria.' };
const nexus: FaqEntry = { question: 'O que é a Mercury Nexus?', answer: 'Mercury Nexus® é a plataforma tecnológica proprietária da Mercury Gestora. Ela reúne atendimento, CRM, automação comercial, remarketing e análise de dados para organizar conversas, contatos e oportunidades.' };
const community: FaqEntry = { question: 'Como funciona a comunidade Mercury GLP?', answer: 'A Comunidade Mercury GLP Brasil conecta profissionais do setor de revenda de gás no WhatsApp para compartilhar experiências, conhecimento e estratégias comerciais. A solicitação de entrada é gratuita: o interessado preenche o cadastro e envia a mensagem no WhatsApp. A participação está sujeita a aprovação.' };

export const routeFaqs: Record<string, FaqEntry[]> = {
  '/': [gestora, { question: 'Quais segmentos a Mercury atende?', answer: 'A Mercury possui verticais para revendas de gás (Mercury GLP), farmácias e drogarias (Mercury Farma) e negócios automotivos (Mercury Auto). Empresas de outros segmentos podem conversar com a equipe para avaliar suas necessidades.' }, nexus],
  '/sobre': [gestora, { question: 'Qual é a relação entre a Mercury e suas marcas?', answer: 'Mercury Gestora é a empresa. GLP, Farma e Auto são verticais de mercado. Mercury Nexus® é a tecnologia própria; Vendi.Mais® é uma solução comercial integrada; Creatto desenvolve produtos comercializados pela Mercury Loja. A Comunidade Mercury GLP Brasil é uma iniciativa empresarial da Mercury.' }],
  '/segmentos/glp': [
    { question: 'O que é a Mercury GLP?', answer: 'Mercury GLP é o ecossistema especializado da Mercury Gestora para o desenvolvimento comercial de revendas de gás. Integra marketing, presença local, tecnologia Mercury Nexus®, automação, relacionamento e uma comunidade empresarial nacional.' },
    { question: 'A Mercury é especializada em marketing para revendas de gás?', answer: 'Sim. A Mercury GLP trabalha com estratégias para a rotina de revendas de gás: buscas locais, anúncios, atendimento por WhatsApp e relacionamento para a próxima compra. A atuação considera as características do mercado de GLP e da operação de cada revenda.' },
    { question: 'A Mercury atende revendedores de GLP em todo o Brasil?', answer: 'A atuação da Mercury GLP tem abrangência nacional. O atendimento e a proposta são avaliados conforme a operação de cada revenda. A presença da comunidade em diferentes estados não representa o número nem a distribuição de clientes contratantes.' },
    { question: 'Quais serviços a Mercury oferece para revendas de gás?', answer: 'Gestão de Google Ads e Meta Ads, otimização do Perfil da Empresa no Google, atendimento e automação comercial com Mercury Nexus®, remarketing, recuperação e fidelização de clientes. Também oferece uma comunidade nacional no WhatsApp e produtos personalizados pela Mercury Loja.' },
    community, nexus,
    { question: 'Como contratar gestão de tráfego especializada em GLP?', answer: 'Entre em contato com a equipe da Mercury para apresentar sua revenda, sua região de atuação e seus objetivos. A equipe avalia o cenário e define o escopo de campanhas, canais, acompanhamento e integração com a operação comercial, sem prometer resultados garantidos.' },
  ],
  '/segmentos/farma': [
    { question: 'O que é a Mercury Farma?', answer: 'Mercury Farma é a vertical da Mercury Gestora para farmácias e drogarias. Conecta marketing, presença local, atendimento e relacionamento comercial, respeitando as restrições regulatórias da publicidade farmacêutica.' },
    { question: 'Quais soluções são aplicadas às farmácias?', answer: 'Presença digital e Perfil da Empresa no Google, campanhas de Google Ads e Meta Ads, atendimento inteligente, CRM e ações de relacionamento. O planejamento considera as normas aplicáveis, sem estimular automedicação ou prometer resultados terapêuticos.' },
  ],
  '/segmentos/auto': [
    { question: 'O que é a Mercury Auto?', answer: 'Mercury Auto é a vertical da Mercury Gestora dedicada a autopeças, oficinas, borracharias, lojas de pneus, rodas e outros negócios automotivos. Trabalha marketing, atendimento e inteligência comercial para organizar contatos e oportunidades.' },
    { question: 'Como a Mercury apoia o atendimento de orçamentos?', answer: 'A Mercury organiza atendimento, CRM e acompanhamento de oportunidades para dar continuidade às solicitações de orçamento e ao relacionamento com clientes. As soluções são planejadas conforme os processos de cada empresa.' },
  ],
  '/segmentos': [{ question: 'Como funcionam as verticais da Mercury?', answer: 'Mercury GLP, Mercury Farma e Mercury Auto aplicam os pilares de marketing, tecnologia e inteligência comercial às necessidades de revendas de gás, farmácias e negócios automotivos. As verticais pertencem à Mercury Gestora, não são empresas independentes apresentadas no site.' }],
  '/tecnologia': [nexus, { question: 'A plataforma substitui o planejamento comercial?', answer: 'Não. A Mercury Nexus® organiza ferramentas e informações da operação. Sua implantação acompanha o diagnóstico, a configuração de processos e o uso pela equipe; tecnologia, marketing e inteligência comercial trabalham em conjunto.' }],
  '/solucoes': [{ question: 'Quais soluções a Mercury Gestora oferece?', answer: 'Gestão de tráfego pago, presença digital, atendimento e automação, e inteligência comercial. Essas frentes podem ser combinadas com a tecnologia Mercury Nexus® e a solução integrada Vendi.Mais®, conforme a necessidade de cada operação.' }],
  '/solucoes/gestao-de-trafego': [{ question: 'Quais canais fazem parte da gestão de tráfego?', answer: 'O serviço inclui planejamento e gestão de campanhas no Google Ads e Meta Ads, estruturação de públicos e acompanhamento de conversões. Os canais e o investimento são definidos conforme o diagnóstico e os objetivos comerciais da empresa.' }],
  '/solucoes/presenca-digital': [{ question: 'O que inclui a otimização da presença digital?', answer: 'Organização das informações da empresa, otimização do Perfil da Empresa no Google e revisão da jornada de contato. O objetivo é facilitar a descoberta local e a consistência da apresentação, sem garantir posições específicas nos resultados de busca.' }],
  '/solucoes/automacao': [{ question: 'Como funciona a automação comercial da Mercury?', answer: 'A Mercury mapeia o atendimento e configura fluxos de WhatsApp, CRM e integrações com a plataforma Mercury Nexus®. A implantação considera as responsabilidades da equipe e os processos que podem ser simplificados.' }],
  '/solucoes/inteligencia-comercial': [{ question: 'O que é inteligência comercial na Mercury?', answer: 'É o trabalho de organizar dados, processos e relacionamento para acompanhar oportunidades, recuperar contatos e apoiar decisões comerciais. Inclui remarketing, recorrência e análise das informações reais da operação.' }],
};
