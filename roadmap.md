## Limpeza visual GLP e Presença Digital
- [x] Retirar os avisos e o botão de pausa indicados nas capturas, mantendo a Home intacta
- [x] Restaurar o mapa original visível na captura do smartphone e validar as duas páginas

## Padrão mobile compartilhado GLP e Presença Digital
- [x] Reutilizar apresentação compacta somente nas duas páginas, preservando o desktop
- [x] Compactar jornada, serviços e links; permitir navegação manual nos três exemplos reais
- [x] Validar cinco larguras, altura reduzida, carrossel manual e preservação das demais páginas

## Otimização mobile Mercury GLP
- [x] Compactar tipografia, cabeçalho, capa e seções exclusivamente no mobile GLP
- [x] Apresentar resultados em grid 2×2 e preservar captura, conteúdo e links
- [x] Validar 320, 360, 390, 412 e 430px, alturas reduzidas e preservação do desktop e demais páginas

## Página Presença Digital — concluída no preview
- [x] Colocar a captura da busca do Google em um mockup de celular quadrado e centralizado na capa
- [x] Reorganizar a página em jornada do consumidor, apresentações reais e atuação da Mercury
- [x] Validar em 390px e 1440px sem publicar

## Carrossel exclusivo Mercury GLP
- [x] Reutilizar carrossel da Home com logos existentes e nove anexos identificados, preservando marcas completas
- [x] Validar movimento, pausa, mobile, movimento reduzido e preservação da Home
- [ ] Adicionar símbolo vermelho sem texto — aguarda nome da empresa

## Reformulação comercial Mercury GLP — concluída no preview
- [x] Aplicar a nova apresentação visual somente em `/segmentos/glp`, preservando SEO, FAQs, rastreamentos e integrações
- [x] Otimizar as imagens reais enviadas e reutilizar capturas autorizadas da Mercury Nexus
- [x] Validar a página em 390px, 768px e 1440px, sem publicar

# Roadmap

## Pré-renderização Mercury GLP — suspensa pelo proprietário (não executar na geração do site)
- [x] Criar entrada de servidor e hidratação exclusiva de `/segmentos/glp`, preservando `createRoot` nas demais rotas
- [x] Pré-carregar somente indicadores e iniciativas públicas, serializar o estado com segurança e falhar o build se os dados essenciais faltarem
- [x] Gerar HTML inicial completo com metadados, conteúdo, FAQ, links, imagens, breadcrumbs e dados estruturados sem duplicações
- [x] Testar HTML sem JavaScript, hidratação, desktop/mobile, navegação, botões, UTM, atribuição, Pixel e regressões operacionais sem eventos reais
- [x] Comparar HTML, TTFB, CLS, requisições e build; registrar evidências, rollback e viabilidade de expansão
- [ ] Medir LCP de forma confiável — PerformanceObserver não retornou LCP na nova versão e Lighthouse falhou com NO_FCP no sandbox; requer Preview real ou PageSpeed após deploy
- [ ] Preview Vercel e branch separada — sem token/CLI da Vercel e sem permissão para trocar branch neste ambiente; não publicar em produção

## Auditoria independente Bing — SEO semântico pontual
- [x] Comparar JSON-LD atual da Home, Mercury GLP, Comunidade e Mercury Nexus no HTML inicial e após JavaScript
- [x] Individualizar entidades e relações por página, preservando Mercury Gestora, estágios das iniciativas e indicadores dinâmicos
- [x] Auditar imagens públicas e corrigir somente atributos ALT ausentes ou inadequados
- [x] Validar Schema.org, conteúdo visível, testes e preservação do IndexNow sem alterar domínio, hospedagem ou integrações
- [x] Entregar comparação anterior/posterior, testes e pendências externas
- [ ] Revalidar as quatro páginas no Bing após publicação desta rodada — depende de implantação autorizada no domínio oficial

## Publicação autorizada e auditoria do domínio oficial
- [x] Confirmar a versão das correções no domínio oficial, sem alterar hospedagem ou estrutura
- [x] Auditar rastreadores, robots, sitemap, metadados, Schema.org e indicadores publicados
- [x] Verificar loja, autenticação, checkout com produto e painel autenticado no domínio oficial sem gerar cobrança
- [x] Entregar resultados e instruções das pendências externas
- [ ] Harmonizar robots de apex/www no Cloudflare — depende de configuração externa; www já inclui regras locais, apex serve apenas regras gerenciadas

## Correções autorizadas da auditoria final
- [x] Unificar Organization, retirar promessa de workshops atuais e separar iniciativas de ofertas comerciais
- [x] Verificar canônicas apex e registrar redirecionamento externo conflitante sem criar ciclo de redirecionamento
- [x] Validar alterações e registrar limitações de HTTP 404, renderização e verificações externas
- [ ] Remover redirecionamento externo apex → www — depende da configuração do domínio/hospedagem e aprovação da implantação

## Autoridade institucional, SEO semântico, GEO e AEO
- [x] Integrar entidades relacionadas, conteúdo objetivo e perguntas frequentes às páginas existentes
- [x] Fortalecer Mercury GLP com iniciativas e indicadores confirmados, fontes e metodologia
- [x] Verificar metadados, acessibilidade, rastreadores e preservação dos fluxos existentes
- [x] Entregar relatório de alterações e pendências sem executar migração ou publicação
- [x] Criar armazenamento isolado e seguro de indicadores por segmento, publicação e histórico de alterações
- [x] Criar seção Indicadores Institucionais no painel e atualizar páginas públicas sem implantação
- [x] Criar controle administrativo das iniciativas GLP com os estágios confirmados e atualização pública sem implantação

## SEO avançado — dezembro de 2026
- [x] Planejar renderização híbrida/pré-renderização antes de migrar; produção somente após aprovação
- [x] Auditar HTML inicial, metadados, semântica, rastreamento e desempenho real
- [x] Corrigir dados estruturados, canônicas e indexação das páginas públicas e privadas
- [x] Revisar imagens, links internos, sitemap e respostas de páginas inexistentes
- [x] Verificar páginas no navegador e executar testes direcionados
- [x] Entregar relatório técnico com limitações e configurações externas
- [ ] Protótipo GLP em Vercel Preview e HTTP 404 real — PoC local concluída; Preview e 404 global aguardam acesso e autorizações específicas
- [x] Confirmar melhorias já disponíveis no domínio oficial após autorização de publicação, sem acionar nova hospedagem
- [ ] Alinhamento apex/www — autorizado, depende de configuração externa e teste para evitar ciclo
- [ ] Core Web Vitals e Search Console no domínio principal — aguardam dados/acesso externos

## Reformulação institucional
- [x] Criar identidade, cabeçalho e rodapé isolados da área operacional
- [x] Reconstruir a Home com os três pilares, segmentos, Nexus, Vendi.Mais, comunidade, Creatto e Mercury
- [x] Criar páginas institucionais de soluções, segmentos, tecnologia, Creatto, sobre e contato
- [x] Atualizar SEO e sitemap somente das páginas institucionais
- [x] Validar desktop, mobile, navegação e preservação das rotas operacionais
- [ ] Cases públicos aguardam resultados reais, contextualizados e autorizados
- [ ] Logo oficial Mercury Farma aguarda envio

## Refinamento visual e autoridade institucional
- [x] Refinar tipografia, navegação, apresentação inicial e pilares sem estilos operacionais
- [x] Apresentar segmentos lado a lado e comunicação específica por mercado
- [x] Preparar galerias reais e cases ocultos até autorização dos materiais
- [x] Destacar comunidade com indicadores confirmados e mapa correto das 27 UFs
- [x] Valorizar capturas reais da Nexus, jornada Vendi.Mais e identidade Mercury
- [x] Validar páginas institucionais em desktop/mobile e preservação das rotas protegidas
- [ ] Fotografias Mercury, identificação de clientes, cases e materiais Creatto aguardam envio

## Pendências externas anteriores
- [ ] Confirmar o cadastro da URL do webhook no painel do Mercado Pago (ação do usuário)

## Mercury Admin (expansão do painel)
- [x] Fase 1: Mercury Admin, menu por módulos recolhíveis, tema claro/escuro/sistema no Admin, rotas antigas preservadas
- [x] Fase 2: embaixadores, campanhas, entregas, investimentos, links rastreáveis /r/slug com QR Code, cliques válidos e dashboard de marketing
- [x] Fase 3 (parcial): origem dos cadastros da comunidade (30 dias) e tela de cadastros com exportação
- [ ] Fase 3: registro de leads comerciais e contratos recorrentes atribuídos
- [ ] Fase 4: status separados de pedido, produção, expedição, custos e rentabilidade Creatto
- [ ] Fase 5: Loggi — aguarda credenciais e documentação de homologação da Loggi
- [ ] Tema claro/escuro na loja, carrinho, checkout e área do cliente
- [ ] Histórico de atividades e relatórios consolidados

## IndexNow
- [x] Criar chave pública, fila de alterações e envio protegido com histórico
- [x] Implementar eventos de indicadores, iniciativas e catálogo, além de manifesto e callback assinado de publicações
- [x] Criar SEO e Indexação e validar painel autenticado, rascunhos sem envios, rejeição de páginas privadas e fila/registro de bloqueio
- [x] Entregar relatório técnico com validações e limites reais
- [ ] Publicar chave, manifesto e callback no domínio oficial — depende de implantação na Vercel atual
- [ ] Validar chave sem redirecionamento no domínio canônico — depende de alinhar apex/www externamente
- [ ] Ativar webhook de publicações — plano Vercel desconhecido, acesso externo e VERCEL_WEBHOOK_SECRET pendentes; nenhum upgrade autorizado
- [ ] Confirmar recebimento de lote real pela API — depende da chave publicada/validada; teste atual foi bloqueado antes do envio
- [ ] GA4: ID G-3GM8LXBKJY retorna 404 no Google — aguardando confirmação do ID pelo proprietário; validar no domínio oficial após publicação na Vercel
