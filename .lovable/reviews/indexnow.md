# Relatório técnico — IndexNow | Mercury Gestora

**Verificação:** 3 de dezembro de 2026, aproximadamente 01:12 UTC.  
**Resultado:** integração implementada e função de envio implantada; ativação no domínio oficial depende da publicação dos arquivos e de configurações externas. **Nenhuma URL foi enviada à API do IndexNow nesta verificação.**

## 1. O que foi implementado

- Chave IndexNow pública válida, em arquivo UTF-8. Esta chave é uma prova pública de controle do domínio, não uma senha de acesso ao painel.
- Endpoint oficial de envio: `https://api.indexnow.org/indexnow`, usando POST com `host`, `key`, `keyLocation` e `urlList`.
- Validação de origem HTTPS, host canônico, ausência de parâmetros/fragmentos e elegibilidade pública antes de qualquer envio manual.
- Verificação do arquivo da chave antes de chamar a API. Arquivos ausentes, respostas HTML ou redirecionamentos bloqueiam o envio.
- Fila durável por URL, revisões de alterações, agrupamento, controle de concorrência e intervalo mínimo de 60 segundos entre lotes.
- Proteção contra repetição de envios manuais recentes e deduplicação por impressão digital de conteúdo nas publicações.
- Histórico com URLs, origem, data, resposta HTTP, estado e mensagem de erro. Contadores agregam todo o histórico, não apenas a página exibida.
- Tratamento de falhas de rede, HTTP 429 e erros do provedor; até oito tentativas por revisão. Erros permanentes exigem correção e reprocessamento administrativo.

### Arquivos públicos preparados

- Validação: **https://mercurygestora.com.br/38c37df7cf3941a7a42337606adb53de.txt**
- Manifesto de publicação: **https://mercurygestora.com.br/indexnow-manifest.json**
- Callback público da hospedagem: **https://mercurygestora.com.br/api/seo/indexnow**
- Sitemap existente: **https://mercurygestora.com.br/sitemap.xml**
- Robots existente: **https://mercurygestora.com.br/robots.txt**

O callback da hospedagem é um endereço de POST, não uma página de conteúdo. Ele tem cabeçalho `noindex` e não entra no sitemap nem nos envios.

## 2. Automação

### Dados já administráveis — eventos, sem verificação permanente

Mudanças efetivas em registros públicos geram notificações pela infraestrutura atual:

| Alteração | Destinos |
|---|---|
| Indicador publicado, alterado, despublicado ou excluído | Páginas em que aparece/aparecia |
| Iniciativa pública do ecossistema GLP | Página Mercury GLP |
| Produto criado, alterado, desativado ou excluído | URL do produto e páginas gerais da loja |
| Slug público alterado | URL antiga e nova |
| Imagens, variações, opções, personalização e preços por quantidade | Página do produto correspondente |
| Categorias, segmentos e associações de produtos | URLs públicas correspondentes |

Rascunhos e atualizações sem alteração efetiva, como apenas timestamps, não geram novas notificações. O mecanismo não muda pedidos, pagamentos ou o cálculo de frete.

URLs removidas/despublicadas podem ser notificadas para informar a remoção ao mecanismo; isso não é um pedido para indexar conteúdo privado. As áreas de contas, pedidos, painel, carrinho e checkout nunca são elegíveis.

As continuações de processamento existem **somente enquanto há trabalho pendente** e respeitam a reserva de concorrência. Não foi criado um agendamento periódico permanente. Quando a chave é bloqueada, as continuações param, preservando a fila.

**Limite operacional:** continuações em segundo plano são de melhor esforço e podem ser interrompidas pelo provedor. A fila permanece no banco e é recuperada no próximo evento ou pelo botão “Reprocessar pendentes”. Não foi contratado um serviço externo de filas nem estabelecido SLA de entrega. O tempo de espera e reenvios usam a infraestrutura atual.

### Páginas, artigos, pesquisas, cases e SEO mantidos no código

Antes de cada compilação de produção, o projeto gera um manifesto com impressões digitais das páginas públicas e suas dependências de conteúdo. O processo de compilação **não envia URLs**.

Um webhook assinado de publicação concluída na Vercel lê o manifesto do domínio oficial e enfileira somente versões diferentes. Publicações de teste ou eventos de erro são ignorados. A assinatura HMAC é verificada no servidor; nenhuma URL fornecida no webhook é utilizada como destino.

Novas páginas de artigos, pesquisas ou cases entram por esse caminho quando forem efetivamente publicadas, registradas nas rotas públicas e no sitemap. Não foram criados artigos, cases fictícios ou um novo gerenciador editorial. Um futuro módulo editorial armazenado no banco deverá ter seu evento de publicação conectado à mesma fila.

As impressões digitais são conservadoras, baseadas no código e nas dependências: alterações de um conteúdo compartilhado podem notificar várias páginas afetadas. Elas não equivalem a uma comparação semântica perfeita do HTML visível. Compilações com o mesmo conteúdo produzem o mesmo manifesto; esse comportamento foi verificado.

## 3. Painel administrativo

**Caminho:** `/admin/seo-indexacao`, menu **Institucional → SEO e Indexação**.

Disponível no ambiente de teste:

- Estado da chave e da configuração da publicação;
- Quantidade total de URLs notificadas e quantidade de URLs distintas;
- Último envio recebido pela API;
- Fila pendente, tentativas e erros;
- Histórico das 100 notificações mais recentes;
- Respostas HTTP e lista de URLs de cada lote;
- Envio de URL manual, envio das URLs elegíveis do sitemap, reprocessamento e comparação do conteúdo publicado;
- Acesso ao Google Search Console e Bing Webmaster Tools.

Sessão e permissão administrativa são verificadas no servidor. As três tabelas da integração têm RLS e leitura restrita a administradores; apenas o serviço interno pode escrever e operar a fila. Chamadas públicas de despertar **não aceitam URLs** e só podem processar eventos previamente registrados.

## 4. Validações realizadas

- **33 testes automatizados aprovados**, incluindo regras de domínio, URLs privadas, sitemap, estados da API, intervalos de reenvio, novas páginas aprovadas e distinção entre publicação de produção e preview.
- Verificação de código sem erros nos arquivos novos testados; compilação automática do ambiente de teste com resultado OK.
- Painel aberto com conta administrativa autorizada, com status e histórico carregados.
- Tentativa de enviar `/admin` rejeitada pelo servidor.
- Visitante sem sessão impedido de consultar o status.
- Rascunho institucional temporário criado e excluído pelo painel: **nenhuma URL ou notificação desnecessária**. O registro de teste foi removido; o histórico institucional imutável mantém a auditoria prevista pelo sistema.
- Envio manual real de `https://mercurygestora.com.br/segmentos/glp`: enfileirado e bloqueado antes da API por falha na validação do domínio. O histórico e a URL pendente foram lidos de volta pelo painel.
- Verificação em computador e celular: formulário, mensagens e navegação acessíveis, sem transbordamento horizontal da página.
- Arquivo da chave disponível no ambiente local: HTTP 200 e conteúdo exato.
- Manifesto com **33 URLs públicas**, incluindo catálogo, estável em duas gerações sucessivas sem alterações.
- Banco confirmado: três políticas de leitura administrativa; URL GLP com revisão 1, revisão enviada 0 e nenhuma tentativa à API.

### O que ainda não foi validado ponta a ponta

O recebimento de um lote pelo IndexNow e um webhook real de publicação não puderam ser verificados: a chave ainda não estava publicada no domínio oficial e não há segredo/configuração do webhook da Vercel. O histórico registra HTTP **307 do arquivo de validação**, não uma resposta positiva da API.

Não houve pedido, cobrança, teste de cartão/PIX ou alteração de registros comerciais. A integração não substitui a correção de HTML inicial vazio, códigos HTTP de páginas inexistentes ou divergências entre domínio canônico e redirecionamentos.

## 5. Pendências externas — como concluir

### A. Publicar os arquivos na hospedagem atual

1. Na Vercel, abra o projeto que já atende `mercurygestora.com.br`.
2. Confira se usa o repositório atualizado e o comando `bun run build` ou `npm run build`, mantendo a pasta de saída `dist`. O comando do projeto executa a preparação do manifesto.
3. Faça a publicação normal nessa hospedagem, sem criar um novo projeto nem mudar DNS.
4. Abra o arquivo de validação acima: deve responder HTTP 200 com somente a chave, sem HTML e sem redirecionamento.
5. Abra o manifesto acima: deve responder JSON com versão 1 e a lista de páginas.
6. Confirme que o novo painel está disponível no domínio oficial.

Eu implantei a função da integração, mas **não acionei uma publicação do site na Vercel**, não alterei o domínio e não executei migração de arquitetura/renderização.

### B. Resolver o redirecionamento incompatível com a canônica

O domínio sem www continua redirecionando para www; a configuração SEO usa o domínio sem www. A verificação da chave recebeu HTTP 307.

1. Registre a configuração atual em Vercel → projeto → Settings → Domains e as regras de redirecionamento do Cloudflare.
2. Identifique onde existe a regra `mercurygestora.com.br → www.mercurygestora.com.br`.
3. Para preservar a canônica atual, configure o domínio sem www para atender o site diretamente; remova a regra conflitante apenas onde foi encontrada.
4. Somente depois configure `www → sem www`, preservando caminho e consulta, sem criar ciclo.
5. Teste página inicial, GLP, produto, conta, checkout, chave e callback.

Nenhuma dessas regras externas foi alterada por mim. Não altere as canônicas isoladamente para contornar o problema.

### C. Ativar notificações de publicações na Vercel

**O plano atual não foi confirmado.** A documentação da Vercel informa que webhooks de conta estão disponíveis em **Pro e Enterprise**. Não foi feito upgrade.

1. Confira o plano no escopo da equipe, em Billing/Plan.
2. Se já houver Pro/Enterprise, abra Settings → Webhooks na equipe.
3. Crie um webhook para **Deployment Succeeded**, limitado ao projeto Mercury, usando o callback público acima.
4. Copie o segredo mostrado pela Vercel e salve-o com o nome **`VERCEL_WEBHOOK_SECRET`**, em Project Settings → Secrets da Mercury no Lovable. Não envie esse valor no chat nem o coloque no repositório.
5. Publique uma alteração pública real e confirme o resultado em “SEO e Indexação”. Faça uma publicação idêntica e confira que não houve lote adicional.
6. Faça uma publicação de preview e confirme que ela não gerou notificações.

Se o plano for Hobby, **não contrate Pro automaticamente**: indicadores e catálogo continuam usando eventos do banco, e as páginas mantidas no código podem ser reconciliadas pelo botão “Verificar conteúdo publicado”. A automação de publicação dessas páginas permanecerá pendente até existir um gatilho de publicação autorizado e disponível na infraestrutura atual. Um caminho alternativo pelo processo de implantação do repositório poderá ser configurado após confirmar o acesso e os recursos já existentes.

### D. Confirmar o envio, sem confundir com indexação

1. Após publicar e validar a chave, entre no painel e use “Reprocessar pendentes”.
2. Confirme o registro HTTP 200 ou 202 da API e as URLs do lote.
3. Use “Enviar URLs do sitemap” para o lote inicial, se desejado; os endereços privados e itens inativos serão filtrados.
4. Consulte os relatórios IndexNow no Bing Webmaster Tools para verificar o recebimento e, separadamente, a situação de indexação.
5. Continue usando sitemap e inspeção de URLs no Google Search Console: o IndexNow não substitui esses recursos e não foi feita chamada de indexação ao Google.

## 6. Custos, preservação e reversão

- **IndexNow:** não exige contratação nem cobrança de API nesta integração.
- **Infraestrutura atual:** funções, solicitações e armazenamento do histórico podem consumir a franquia já contratada; não há uma nova assinatura fixa criada por este trabalho.
- **Vercel:** a automação via webhooks exige recurso de Pro/Enterprise já disponível; qualquer upgrade tem custo recorrente e depende de autorização separada. O plano atual é desconhecido, portanto nenhum preço adicional foi contratado ou presumido.
- Loja, autenticação, painel existente, pagamentos, checkout, pedidos, webhooks comerciais, domínio e hospedagem foram mantidos. As novas tabelas/eventos são isolados; não houve exclusão ou renomeação de estrutura operacional.
- Para reverter: desative o webhook externo e restaure a implantação anterior do site. Desativar os gatilhos específicos de IndexNow exige uma alteração administrativa própria; não é necessário apagar o histórico ou dados da loja. Notificações já recebidas por mecanismos não podem ser desfeitas por rollback.

**HTTP 200 significa recebimento; HTTP 202 significa recebimento com validação pendente. Nenhuma dessas respostas confirma indexação, posicionamento, tráfego, ranking ou citações por IA.**

## Referências

- Protocolo e respostas: https://www.indexnow.org/documentation
- Orientações de uso: https://www.indexnow.org/faq
- Webhooks e planos da Vercel: https://vercel.com/docs/webhooks
- Assinatura e payload dos eventos: https://vercel.com/docs/webhooks/webhooks-api
