# Relatório técnico — SEO avançado da Mercury Gestora

**Data:** 2 de dezembro de 2026. **Domínio solicitado:** https://mercurygestora.com.br.

**Guias utilizados:** SEO Review e User App Events para auditoria e medição; Media CLI orientou o uso de arquivos locais na otimização das imagens.

## Resumo executivo

As correções descritas abaixo foram implementadas e verificadas na versão de desenvolvimento. Não houve publicação nem migração da arquitetura. O domínio principal ainda depende da implantação na Vercel. Não é possível garantir posições no Google; os ganhos devem ser acompanhados com dados de busca e desempenho após a publicação.

**Resultado da verificação:** 33 URLs indexáveis, 47 caminhos testados no navegador, 36 testes automatizados aprovados, nenhum erro de execução ou imagem quebrada nos caminhos auditados. A etapa de HTML inicial e respostas HTTP 404 verdadeiras permanece pendente do projeto de renderização e da aprovação solicitada.

## 1. Problemas identificados

1. No domínio principal, `/`, `/segmentos/glp` e `/loja` entregam HTML com `#root` vazio, sem H1 e sem canônica inicial. O conteúdo depende do JavaScript. O resultado positivo do scanner de renderização da hospedagem Lovable não se aplica automaticamente à Vercel.
2. A URL inexistente `/pagina-inexistente-seo` retorna HTTP 200, em vez de 404.
3. O domínio sem `www` redireciona as páginas testadas para `www.mercurygestora.com.br`, enquanto a identidade canônica usa o domínio sem `www`. É necessário alinhar a configuração externa; as URLs canônicas solicitadas foram preservadas.
4. Metadados estáticos não estavam identificados como gerenciados pelo Helmet. A primeira rodada no navegador demonstrou duplicação de descrições e regras robots; a correção foi confirmada numa segunda rodada completa.
5. `googlebot=index, follow` coexistia com páginas `noindex`. Checkout vazio e telas administrativas podiam herdar metadados públicos.
6. Grupos específicos de Googlebot e Bingbot em robots.txt só tinham `Allow: /`, não as restrições do grupo geral.
7. A imagem social padrão era uma captura antiga de um ambiente de preview, utilizada indiscriminadamente em páginas de assuntos diferentes, com dimensões declaradas sem verificação.
8. O Organization indicava Goiânia sem comprovação no material atual. Havia marcação duplicada de Organization na Home.
9. Vendi.Mais estava identificado como Product/software com Offer sem preço e URLs `/vendi-mais`, embora a canônica seja `/vendimais` e a solução seja comercial integrada.
10. Produtos declaravam sempre `InStock` e preço base, mesmo quando havia produção sob encomenda, estoque zerado ou mudança de preço visível por quantidade/variação.
11. O sitemap não incluía os cinco produtos ativos nem páginas relevantes de categoria/segmento da loja. Não havia `<lastmod>`; nenhum timestamp artificial foi acrescentado.
12. Slugs inválidos de segmentos e soluções redirecionavam para listagens, ocultando a inexistência da página. Produtos inexistentes não tinham metadados próprios de erro.
13. Algumas descrições anteriores extrapolavam o conteúdo visível, por exemplo sites/redes sociais na página de presença digital.
14. A página de suporte não tinha `<main>`; cartões da listagem de produtos usavam H3 diretamente sob H1.
15. Fotos de capa carregavam o original mesmo em telas pequenas; faltavam prioridades e dimensões explícitas em algumas imagens relevantes.

## 2. Melhorias efetivamente implementadas

### Metadados e indexação
- Título, descrição, canônica, idioma e Open Graph por página pública, sem duplicações após o carregamento.
- `og:url` aponta para a própria página, não para a Home.
- Metadados estáticos conservados como fallback; o Helmet agora pode substituí-los corretamente.
- Robots e googlebot concordam nas páginas privadas, resultados filtrados e páginas inexistentes.
- Proteção de robots no nível do roteador para Admin, links rastreados, conta, pedido, carrinho e checkout, incluindo estados vazios e de carregamento.
- Cabeçalhos `X-Robots-Tag: noindex, nofollow` preparados no arquivo Vercel existente para áreas privadas. Precisam de implantação e verificação externa.
- Retirada da captura de preview como imagem social genérica. Nenhuma imagem social nova foi inventada; títulos e descrições continuam disponíveis. Previews realmente individuais sem JavaScript dependem de pré-renderização/SSG.
- Retirada de localização não comprovada e conta X/Twitter não verificada.

### Schema.org
- Organization sitewide com identificador estável, CNPJ confirmado, contato e abrangência brasileira.
- WebSite na Home, sem SearchAction que a aplicação não oferece.
- WebPage nas páginas públicas gerenciadas pelo componente SEO.
- Service nas soluções, nas três verticais, em Mercury Nexus, Creatto e Vendi.Mais; provider conectado ao Organization.
- Product apenas nos produtos reais da loja, com preço visível, moeda BRL, imagens reais e estado correto de disponibilidade (`InStock`, `OutOfStock` ou `MadeToOrder`).
- BreadcrumbList em soluções, verticais, tecnologia, Creatto, comunidade, loja, catálogo e produtos.
- ItemList nas listagens públicas da loja.
- **Article não foi criado:** não há rota de artigo editorial publicado no projeto. Não foram adicionadas avaliações, depoimentos, preços de serviço, resultados ou FAQPage artificiais.
- JSON-LD serializado com escape seguro de `<`.

### Sitemap e rastreamento
- Sitemap estático existente preservado e expandido para **33 URLs únicas**: 20 páginas/listagens públicas anteriores, 5 produtos ativos, 1 categoria com produtos e 7 segmentos da loja com produtos.
- Categorias vazias não foram acrescentadas; listagens vazias ou com filtros ficam `noindex`.
- Exclusão mantida para rotas privadas, rastreadas, desconhecidas e alias duplicado.
- Sem `<lastmod>` inventado, sem datas de build usadas como atualização de conteúdo.
- Regras de exclusão replicadas nos grupos específicos de crawlers.
- Alias `/vendi-mais` preservado no React e redirecionamento permanente preparado na Vercel para `/vendimais`.
- Sitemap continua estático: novas inclusões/remoções de catálogo exigem revisão até eventual automatização aprovada.

### Semântica e links internos
- Todas as 33 páginas indexáveis verificadas possuem um H1 e um main.
- H2 nos nomes de produtos da listagem geral; H3 permanece sob os títulos H2 das seções da Home da loja.
- Segmentos conectados a tráfego pago, automação, remarketing, Nexus e produtos relevantes.
- Soluções conectadas às três verticais e à tecnologia Nexus.
- Nexus conectada a automação, inteligência comercial e Vendi.Mais.
- Descrições de presença digital e inteligência comercial ajustadas ao conteúdo real, em português brasileiro natural.
- Link de Instagram do rodapé operacional passou a ter nome acessível.

### Imagens e desempenho
- Mantidos originais e recortes aprovados dos clientes.
- Criadas variantes locais WebP 480 e 800 px para GLP, Farma e Auto, usadas via `srcset`/`sizes` na Home, listagem e página do segmento.
- Originais: GLP 162.456 bytes, Farma 143.308 bytes, Auto 177.136 bytes. Variantes 480: 34.824, 32.512 e 41.910 bytes — redução de aproximadamente **76–79%** por foto nessa largura, antes de fatores de densidade de tela e cache.
- Variantes 800: 75.768, 67.504 e 84.918 bytes — redução aproximada de **52–53%**.
- Prioridade alta apenas para a imagem principal candidata ao LCP em cada página correspondente; imagens secundárias com carregamento adiado e decodificação assíncrona.
- Dimensões explícitas e quadros com proporção estável mantidos para reduzir risco de deslocamento visual.
- Imagens reais da loja, preços, variações e integrações preservados.
- Não foi introduzido lazy loading de rotas: não há evidência suficiente de LCP real para justificar esse ajuste nesta etapa.

## 3. Arquivos e componentes alterados

- `index.html`, `vercel.json`, `public/robots.txt`, `public/sitemap.xml`.
- `src/App.tsx`, `src/components/SEO.tsx`, `src/lib/seo.ts`, novo `src/lib/seo.test.ts`.
- `src/components/Footer.tsx`.
- Institucional: `data.ts`, `PageHero.tsx`, `HomeSegments.tsx`, `NexusShowcase.tsx`.
- Páginas institucionais: `SegmentDetailPage.tsx`, `SolutionDetailPage.tsx`, `TechnologyPage.tsx`, `CreattoPage.tsx`, `SegmentsPage.tsx`.
- `src/pages/Index.tsx`, `Comunidade.tsx`, `Privacidade.tsx`, `Suporte.tsx`, `VendiMais.tsx`, `NotFound.tsx`.
- Loja: `ProdutoPage.tsx`, `Catalogo.tsx`, `LojaHome.tsx`, `src/components/loja/ProductCard.tsx`.
- Novas fotos locais: `src/assets/institutional/{glp,farma,auto}-cliente-{480,800}.webp`.
- `AGENTS.md`, `roadmap.md`, documentos de relatório e proposta.

Não houve migração de banco, mudança de permissões, código de pagamento/frete, webhooks, autenticação, lógica de formulário, endpoint ou credencial. A alteração no Vendi.Mais limita-se à descrição estruturada de SEO, sem modificar seu conteúdo visual ou funcionamento.

## 4. Limitações técnicas e evidência de desempenho

**Janela consultada:** 25/11/2026 23:28:48 UTC a 02/12/2026 23:28:48 UTC.

Os dados disponíveis pertencem somente a `mercury-migration-muse.lovable.app`, não ao domínio Vercel principal. Há apenas 4 leituras FCP da Home (p75 **4.795 ms**, 0% na faixa boa), e 1 leitura por página em carrinho, conta, pedido e suporte. Não há leituras LCP, INP e CLS nessa consulta. Portanto não há base para afirmar que o domínio principal é lento, quantificar ganho de Core Web Vitals ou estabelecer ranking de páginas. Para concluir, medir novamente no domínio principal com pelo menos 30 leituras por série.

Referências: LCP bom ≤2.500 ms, FCP ≤1.800 ms, INP ≤200 ms, CLS ≤0,1. Não foram usados médias ou máximos como diagnóstico. Para score de laboratório, executar PageSpeed Insights em https://pagespeed.web.dev/ depois da implantação; nenhum score foi inventado.

O React/Helmet atual gera tags e conteúdo após executar JavaScript. Isso não garante previews individuais em redes sociais na Vercel. A resposta 404 verdadeira para URLs desconhecidas também depende do tratamento de hospedagem da próxima etapa. As páginas de erro visuais e noindex foram corrigidas, **não o status HTTP em produção**.

## 5. Melhorias dependentes de configuração externa

1. Implantar esta versão na Vercel após revisão. Nenhuma publicação foi feita.
2. Alinhar o domínio canônico sem `www` e os redirecionamentos na Vercel; evitar canônica que redireciona. Confirmar TLS e ausência de loops.
3. Após implantação, verificar cabeçalhos privados e o redirecionamento permanente do alias.
4. Aprovar o projeto de renderização híbrida, executar uma implantação de teste e só depois autorizar produção. Não há migração definitiva autorizada.
5. Configurar ou disponibilizar acesso ao Google Search Console do domínio real e enviar `https://mercurygestora.com.br/sitemap.xml`. Nenhuma propriedade foi verificada ou sitemap enviado nesta etapa.
6. Validar Schema.org/Rich Results no HTML publicado; sintaxe JSON-LD testada localmente não equivale à aprovação de rich results pelo Google.
7. Reavaliar sitemap quando produtos/taxonomias mudarem; automatização exige mudança explícita do mecanismo atual.
8. Medir Core Web Vitals no domínio Vercel e acompanhar cobertura, consultas, impressões e cliques no Search Console.

## 6. Testes realizados e resultados

| Verificação | Resultado |
| --- | --- |
| HTTP público antes das alterações | Home, GLP e Loja: 200, root vazio; URL desconhecida: 200; redirecionamento para www constatado |
| Scanner de fundamentos | Atual em 02/12: 7 verificações positivas, 2 alertas de domínio no sitemap/robots |
| Interpretação dos 2 alertas | Não alterados: o scanner espera domínio Lovable, mas o usuário pediu mercurygestora.com.br; não é justificativa para trocar o domínio do SEO |
| Playwright — 47 caminhos | 33 URLs indexáveis + privadas, filtros, alias e slugs inválidos; nenhum erro de execução ou imagem quebrada |
| Head das 33 indexáveis | 1 título, 1 descrição, 1 canônica própria, og:url igual à canônica; JSON-LD parseável |
| Estrutura pública | 1 H1 e 1 main por página indexável |
| Privadas e erros | robots e googlebot concordam com noindex; checkout vazio também protegido |
| Navegação | GLP → Automação de WhatsApp confirmado por clique real |
| Produto real e carrinho | Quantidade 10: preço visível e JSON-LD = R$39,90/unidade; adição ao carrinho e checkout com itens confirmados; nenhum pedido/pagamento enviado |
| Foto GLP mobile | Chromium 390×844, densidade 1: escolheu variante 480 WebP e carregou corretamente |
| Layout | Desktop 1280×1800 e mobile 390×844, sem overflow nas páginas auditadas; fotos preservadas |
| Sitemap | 33 URLs únicas, domínio oficial, sem timestamp sintético |
| Vitest | 4 arquivos, **36 testes aprovados** (23 específicos de SEO) |
| ESLint direcionado e diff | Aprovados nos arquivos verificados; sem erros de diff |
| Compilação automática da prévia | Últimos registros: `build OK` |
| Segurança operacional | Sem compra, cobrança, envio de formulário, mudança de banco ou publicação |

## 7. Estratégia comercial, sem prometer ranking

Pesquisa Semrush Brasil: **“automação whatsapp”**, 1.600 buscas/mês, dificuldade 33/100. Para **“marketing para revenda de gás”**, volume reportado 0 e dificuldade 0/100: isso não comprova ausência de procura nem facilidade de posicionamento. As verticais continuam importantes pela pertinência comercial, sem repetição artificial de palavras-chave.

Nesta etapa não foram inventados artigos/cases para aproveitar demanda. Artigos reais, quando fornecidos e publicados, deverão receber Article e BreadcrumbList, autoria e datas factuais e links internos. Priorizar conteúdo útil à decisão comercial: tráfego por segmento, organização de atendimento, recuperação de clientes e aplicações NFC.

**Conclusão:** melhorias implementadas de SEO verificadas; renderização inicial, HTTP 404 real, configuração de domínio e comprovação de Core Web Vitals permanecem claramente delimitadas e não foram declaradas concluídas.
