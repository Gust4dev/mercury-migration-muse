# Auditoria final — revisão automática de SEO

2 achados estão classificados como failing pelo scanner atual.

| Finding | Level | State |
| --- | --- | --- |
| Crawler rules need attention | mid | failing |
| Sitemap needs attention | mid | failing |
| Home page is reachable | low | passing |
| AI assistants can see your site as markdown | low | passing |
| Search engines see your fully-rendered pages | low | passing |
| Page basics are set | low | passing |
| Site icon is set up for search | low | passing |
| Home page search metadata is set | low | passing |
| Social preview basics are set | low | passing |

## Interpretação para a Mercury
O scanner compara os endereços do sitemap com o domínio Lovable. A Mercury utiliza intencionalmente mercurygestora.com.br como domínio institucional e o hospeda na Vercel. Não é adequado trocar o domínio do sitemap apenas para satisfazer o scanner.

Os resultados positivos de pré-renderização e Markdown descrevem a hospedagem Lovable e não comprovam entrega do conteúdo inicial no domínio externo da Mercury. A auditoria direta do domínio principal é apresentada separadamente.

Esta é uma revisão, não uma autorização para publicar ou migrar. Nenhum achado foi marcado como corrigido e nenhum código do site foi alterado.

## Correções autorizadas — 03/12/2026
A autorização posterior foi aplicada aos problemas de consistência confirmados na auditoria, sem migração estrutural ou publicação solicitada por ferramenta.

- Organization inicial e entidade compartilhada agora têm os mesmos dados. O fallback inicial é gerenciado pelo Helmet: substituído por uma única Organization nas páginas públicas e removido nas páginas privadas. Um teste impede divergência entre definições.
- O benefício compartilhado “Workshops e aprendizado” foi substituído por “Aprendizado entre profissionais”. Eventos/workshops continuam aparecendo na seção de iniciativas com o estágio publicado pela administração, não como benefício já disponível.
- As iniciativas GLP são ItemList institucional, não OfferCatalog de serviços. Todas as publicadas têm seu estágio na descrição; rascunhos ficam excluídos. Embaixadores não viram oferta comercial, Academy não vira Course e workshops não viram Event fictício.
- Serviços GLP, Nexus e automação referenciam o software próprio com o mesmo ID. A marca Nexus e o software são definidos nos documentos que os referenciam; o serviço GLP também referencia sua marca.

### Validação
53 testes passaram em quatro arquivos; verificação de código sem erros. Navegação real em Home, GLP, tecnologia, automação, Sobre, Comunidade e Loja confirmou uma Organization, uma H1 e uma canonical por página. As oito iniciativas publicadas apareceram no ItemList GLP. Admin permaneceu noindex e sem Organization pública; nenhum erro de execução foi observado. Logs da prévia: build OK.

### Pendências preservadas
- **Domínio:** canônicas e sitemap continuam em mercurygestora.com.br conforme escolha do usuário. A resposta externa ainda redireciona apex para www (307). Não foi adicionado redirecionamento inverso ao código, pois, sem remover a regra externa primeiro, isso poderia criar um ciclo e derrubar o acesso. O alinhamento depende da configuração do domínio na hospedagem e da implantação aprovada.
- **HTTP 404 e HTML inicial por rota:** aguardam protótipo/renderização proposta e teste na hospedagem. Não restringir o fallback com uma lista estática de produtos: isso poderia tornar novos produtos inacessíveis ou confundir falha de consulta com inexistência.
- **Compartilhamento específico sem JavaScript:** o fallback institucional permanece; o problema completo exige a renderização pública proposta. Não marcar o achado de social preview como corrigido.
- **Scanner robots/sitemap:** compara com o domínio Lovable; não trocar o domínio escolhido para satisfazê-lo. Nenhum desses achados foi marcado como corrigido.
- **Search Console:** conexão/verificação externa não foi concluída; permanece pendente.
- **Produção:** nenhuma ferramenta de publicação foi acionada. As alterações verificadas são do código/prévia; não há confirmação de promoção em Vercel. Caso exista deploy automático ligado ao repositório, sua política é externa e precisa ser conferida antes da etapa estrutural.

Nenhuma alteração em banco, autenticação, pagamentos, checkout, pedidos, webhooks ou formulários; layout e identidade visual preservados.
