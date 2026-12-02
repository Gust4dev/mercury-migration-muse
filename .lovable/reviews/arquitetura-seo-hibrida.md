# Proposta de arquitetura — HTML inicial e HTTP corretos

**Status: planejamento apenas. Não implementada, não publicada.**

## Recomendação

Começar com **pré-renderização/SSG híbrida sobre o React + Vite existente**, sem migração integral de framework. Uma migração para TanStack Start deve ser alternativa posterior, se o protótipo demonstrar necessidade de renderização dinâmica, e não condição inicial para melhorar SEO.

### Comparação

| Opção | Vantagem | Limitação/riscos | Decisão proposta |
| --- | --- | --- | --- |
| Pré-renderização pública durante build | Reutiliza layout e aplicação; HTML real e metadados individuais sem servidor por visita | Conteúdo fica vinculado ao deploy; captura precisa aguardar dados e eliminar estado pessoal | Prototipar primeiro |
| SSG React específico | HTML determinístico e hidratação controlada | Exige separar dependências window/document e loaders; maior alteração de infraestrutura | Alternativa se captura não for confiável |
| Arquitetura híbrida com renderização dinâmica | Conteúdo fresco, tratamento de status por request | Funções/SSR, cache e possíveis custos de execução; mais testes de compatibilidade | Somente se necessário |
| Migração integral TanStack Start | SSR/rotas integradas | Maior superfície de mudança: router, auth e implantação; usa créditos | Não começar por ela |

## Fluxo proposto

1. Build Vite existente continua produzindo JavaScript e CSS.
2. Manifesto explícito de rotas públicas gera snapshots HTML reais: Home, institucionais, soluções, verticais, Nexus, Creatto, Vendi.Mais, suporte, privacidade, comunidade e produtos/taxonomias publicados.
3. Usar navegador isolado anônimo ou renderização React determinística, conforme o protótipo validar. Nunca copiar uma sessão real do administrador. Sem executar formulários, checkout, pagamentos, criação de pedidos ou cliques rastreados durante a geração.
4. Para loja: somente a fonte pública e os filtros já usados (`active=true`), sem acesso a pedidos, clientes ou dados restritos. Build deve falhar de forma explícita se a leitura do catálogo falhar; não publicar catálogo vazio silenciosamente.
5. HTML inclui conteúdo principal, um conjunto de tags de head, dados estruturados e a mesma folha de estilos. Decidir e testar hidratação versus remontagem antes de aprovar produção; não prometer hidratação perfeita de capturas DOM.
6. Admin, conta, carrinho, checkout, pedido e `/r/:slug` permanecem SPA, com as integrações atuais e noindex. Links rastreados mantêm resolução pelo RPC existente.
7. Vercel serve arquivos públicos gerados e deixa fallback SPA **apenas** para rotas operacionais reconhecidas. URLs inexistentes retornam página de erro com status 404.
8. Slugs públicos fora do manifesto: conferir existência antes de responder 404 quando o catálogo puder mudar entre deployments. Para novas publicações, definir gatilho de deploy ou resolução dinâmica pública; não tornar novos produtos inacessíveis.
9. Sitemap estático atual só terá mecanismo substituído depois de aprovação explícita. Até lá, mantê-lo sincronizado na implantação de teste.
10. Limitar geração a **1.000 páginas públicas** no primeiro protótipo, sem combinações de cidades/consultas/filtros. Ao atingir o limite, interromper com diagnóstico e decidir estratégia de long tail; não simplesmente omitir rotas acessíveis.

## Preservação

- Mesmo domínio `mercurygestora.com.br` e mesmas URLs; validar configuração apex/www externamente.
- Mesmas cores, fontes, layout e componentes visuais.
- Mesma autenticação, banco e funções existentes; sem novas migrações de dados.
- Mercado Pago, Melhor Envio, ViaCEP, webhooks, formulário e sincronização da comunidade intactos.
- Valores de estoque/preço lidos ao vivo após carregamento; snapshot não autoriza compras e o backend continua recalculando valores.
- Nenhum segredo privado inserido nos HTMLs. Sessão, carrinho e identificação sempre excluídos dos snapshots.

## Riscos e mitigação

- **Preço/estoque desatualizado:** atualização após carregar e deploy ao mudar catálogo; definir política de frescor antes da produção.
- **Hydration/remontagem e layout shift:** comparar screenshots, interações e DOM com app atual; medir CLS de laboratório, sem chamá-lo de dado real.
- **Efeitos do Pixel/analytics durante captura:** excluir instrumentação no processo de geração sem alterar o comportamento da versão publicada.
- **Forms/serviços externos:** bloquear side effects de escrita no gerador e verificar que somente leituras públicas ocorreram.
- **404 falso para novo produto:** atualização de manifesto e/ou resolução de existência; testes de criação/desativação usando catálogo de homologação.
- **Rewrites capturando arquivos, webhook ou rotas privadas:** testar matriz de URLs, recursos estáticos e POSTs de callback sem modificar seus destinos.
- **Rollback incompleto:** preservar deployment anterior e não alterar banco/secrets. Rollback de HTML não desfaz dados já gravados, por isso não haverá migração de dados nesta proposta.

## Teste antes da produção

Criar deployment de Preview na Vercel, sem apontar o domínio principal, protegido contra indexação no nível da hospedagem. O protótipo não foi criado nesta etapa. Não pressupor que o preview Lovable substitui a validação na Vercel.

Critérios de aceite:
- GET anônimo e navegador com JavaScript desligado: conteúdo e metadados próprios de todas as rotas públicas.
- HTTP 200 nas existentes, 404 nas inexistentes, 308/301 nos aliases definidos; recursos e arquivos com respostas adequadas.
- Login autorizado no Admin e leitura real das telas; conta cliente e recuperação de sessão.
- Produto com/sem variações, quantidade, cupom, frete e checkout validado, sem cobrança de produção.
- Webhooks e pagamentos em teste controlado autorizado; não enviar cobrança automática.
- Comunidade e sincronização testadas com identificação de homologação autorizada e limpeza dos registros.
- Comparação desktop/mobile, ausência de vazamento e de duplicação de head, JSON-LD e imagens.
- Documentar resultados e apresentar para aprovação expressa antes de promover produção.

## Rollback

Registrar o deployment de produção anterior e variáveis de ambiente aplicáveis; confirmar permissões e retenção no plano Vercel. Manter esse deployment intacto. Após aprovação e promoção, rollback via Instant Rollback ou reimplantação da versão anterior. Pro/Enterprise permitem escolher deployments anteriores; Hobby limita ao imediatamente anterior. Variáveis e definições externas podem não acompanhar o rollback: verificar compatibilidade antes da promoção. [2](https://vercel.com/docs/instant-rollback)

## Custos estimados e limites

- **SSG/pré-render sem serviço externo:** adicional fixo estimado **US$0/mês**, desde que o plano atual comporte builds, tráfego e armazenamento. Não é garantia de custo total zero.
- **Vercel Pro:** página oficial indica **US$20/mês** como preço-base; assentos, impostos, consumo e contrato podem alterar o valor. Plano atual e franquias desta conta não foram consultados. [1](https://vercel.com/pricing)
- **Builds:** geração aumenta minutos de build e consumo de recursos. Estimativa monetária por build não disponível sem plano, frequência, duração e uso atuais; medir no Preview antes de aprovar.
- **SSR/híbrido dinâmico:** pode acrescentar execução de funções e transferência; não estimar total mensal sem tráfego e medições.
- **Serviço externo de prerender:** não recomendado nesta proposta; nenhum serviço pago será contratado automaticamente.
- **Lovable:** planejamento/implementação consome créditos; migração integral também usa créditos.
- **Limites:** Vercel documenta 45 minutos de build por deployment e limites de rotas/arquivos por plano. O protótipo terá limite próprio menor e medição de saída. [4](https://vercel.com/docs/limits)

## Alterações necessárias após aprovação do protótipo

- Adicionar etapa de geração pública, manifesto e validações no processo de build, com limite de páginas.
- Ajustar inicialização React conforme decisão validada de hidratação/remontagem.
- Separar apenas dependências que impedem geração; preservar componentes e fluxos operacionais.
- Alterar rewrites/404 na configuração Vercel, restringindo fallback às rotas válidas.
- Configurar Preview, atualização de catálogo, orçamento e checklist de rollback.
- Nenhuma dessas mudanças estruturais foi aplicada agora.

**Aprovação solicitada futuramente:** primeiro autorizar implementar o protótipo; depois, somente com custos reais e testes aprovados, autorizar a publicação em produção.
