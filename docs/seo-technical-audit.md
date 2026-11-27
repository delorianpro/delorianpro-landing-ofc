# Auditoria técnica de SEO — Delorian

Data: **27/11/2026**, referência de calendário `America/Sao_Paulo`.

Domínio oficial: **https://www.delorianpro.com**.

Escopo: investigação do repositório e consultas HTTP públicas, sem implementação. Este relatório é o único arquivo criado no projeto nesta atividade. Todas as propostas abaixo dependem de aprovação posterior.

## 1. Resumo executivo

A home está tecnicamente acessível e indexável: respondeu HTTP 200, tem uma única canonical para o domínio oficial, title e description únicos, idioma `pt-BR` e nenhuma diretiva `noindex` no HTML ou no cabeçalho HTTP consultado. A versão com User-Agent Googlebot apresentou os mesmos metadados. Isso é compatível com a indexação já informada pela equipe; não substitui a inspeção de URL no Search Console.

Os principais problemas confirmados em produção são:

1. **`/sitemap.xml` retorna 404**, embora o `robots.txt` já anuncie essa URL.
2. **`/imagem-compartilhamento.webp` retorna 404**. O Open Graph aponta para uma imagem que não está disponível e não existe no repositório inspecionado.
3. **`/qrcode?utm_source=teste_seo` retorna 307 com `Location: /`**, perdendo a query string na passagem da rota interna para a home. Isso é distinto da preservação de caminho e parâmetros nos redirecionamentos entre domínios, previamente validada pela equipe.
4. Canonical e Open Graph estão escritos manualmente no layout raiz. A canonical da home é adequada hoje, mas sua aplicação global é inadequada como padrão para futuras páginas independentes; ela também aparece na resposta 404 consultada.
5. Não foram encontrados JSON-LD, identificadores institucionais Schema.org nem Twitter Cards explícitos.

O inventário completo encontrou **duas páginas de navegação (`/` e `/qrcode`) e uma rota de API**. Apenas **`https://www.delorianpro.com/` deve entrar no futuro sitemap no estado atual**. Essa conclusão resulta da inspeção das rotas, links e parâmetros; não foi uma suposição de que o site tivesse somente uma página pública.

Contexto fornecido pela equipe, sem nova consulta autenticada: propriedade `delorianpro.com` no Search Console institucional, home indexada, nenhum sitemap cadastrado, 44 cliques, 797 impressões, CTR de 5,5% e posição média de 9,1 nos últimos três meses. Preservar a URL principal, o histórico da propriedade e os sinais de indexação existentes; esses números não foram medidos nesta auditoria.

## 2. Ambiente e relação com o remoto

| Item | Evidência local |
| --- | --- |
| Diretório | `/home/larissa/sites/delorianpro-landing-ofc` |
| Branch | `main` |
| HEAD | `06d722d1dce0163537499dd1aba2a9227e8f440b` |
| Último commit | `06d722d`, 26/11/2026, `Add Gavions Black Friday promotional banner` |
| Estado inicial | `git status --short --branch`: `## main...origin/main`, sem alterações locais listadas |
| Worktrees | Uma única árvore de trabalho, no diretório do projeto |
| Remoto | `origin`: `git@github-delorian:delorianpro/delorianpro-landing-ofc.git` |
| Referência local de acompanhamento | `origin/main` aponta para o mesmo SHA de HEAD |
| Ahead/behind local | `git rev-list --left-right --count HEAD...@{upstream}`: `0 0` |
| Consulta ao remoto ao vivo | `git ls-remote --heads origin main` falhou por permissões/configuração do cliente SSH: `Bad owner or permissions on /etc/ssh/ssh_config.d/20-systemd-ssh-proxy.conf` |

**Limite da conclusão:** `main` está alinhada à referência **local** `origin/main`. Não foi possível confirmar que essa referência corresponde ao estado mais recente do GitHub. Não foram executados fetch, pull, alterações de configuração SSH, criação de branches/worktrees, commit, push, merge ou deploy.

### Arquitetura e versões

- Next.js **16.4.6**, confirmado em `package.json`, `package-lock.json` e no pacote já instalado localmente.
- React e React DOM **19.0.0** no lockfile.
- App Router em `src/app`, com layout raiz, home cliente, página QR Code no servidor e Route Handler de API com runtime Node.js.
- `src/app/layout.tsx` é um Server Component que exporta `Metadata`; `src/app/page.tsx` contém `'use client'` e compõe as seções comerciais/institucionais.
- Não foram encontrados Pages Router, segmentos dinâmicos, páginas adicionais, middleware/proxy ou regras de redirects/rewrites no código/configuração inspecionados.
- `next.config.ts` contém apenas configuração de origens permitidas para desenvolvimento. Os redirecionamentos de domínio informados pertencem à infraestrutura Vercel e devem ser mantidos lá.
- Observação de manutenção futura: `eslint-config-next` está em **15.2.1**, diferente da versão principal do Next. Isso não demonstra um defeito de indexação; avaliar compatibilidade em trabalho separado, sem atualizar dependências nesta auditoria.

## 3. Recursos de SEO já implementados

- Metadata API nativa para title e description no layout raiz.
- Canonical absoluta e `og:url` no domínio oficial, sem parâmetros de campanha.
- Open Graph manual com title, description, URL, tipo `website`, imagem e locale `pt_BR`.
- `<html lang="pt-BR">`, charset UTF-8 e viewport responsivo no HTML entregue.
- Favicon por convenção de arquivo: `src/app/favicon.ico`, disponível publicamente.
- `src/app/robots.txt` estático, servido em `/robots.txt`, com as restrições existentes preservadas e diretiva Sitemap já presente.
- Conteúdo de serviços, planos, atendimento regional, avaliações e institucional presente no HTML inicial da home, mesmo sendo uma página cliente. Não se deve confundir Client Component com ausência automática de HTML no servidor.
- JavaScript, CSS e fontes referenciados pelo HTML consultado disponíveis por HTTP.
- Consolidação dos sete domínios na Vercel, conforme evidência previamente fornecida pela equipe, sem necessidade de adicionar redirecionamentos ao código.

## 4. Inventário das rotas públicas e indexáveis

| URL ou padrão | Implementação/finalidade | Evidência | Indexação e sitemap futuro |
| --- | --- | --- | --- |
| `/` | `src/app/page.tsx`: página comercial e institucional | Produção: 200; canonical da home; sem noindex | **Indexável; incluir** `https://www.delorianpro.com/` |
| `/qrcode` | `src/app/qrcode/page.tsx`: `redirect("/")` | Produção: 307 para `/`; bloqueada no robots | Não tratar como documento independente; **excluir** |
| `/qrcode?utm_source=teste_seo` | Mesma rota QR | Produção: 307 para `/`, sem a query no destino | Excluir; registrar perda de atribuição no redirecionamento interno |
| `/?utm_source=teste_seo` | Home com parâmetro de campanha | Produção: 200, sem redirect, canonical limpa da home | Variação acessível; **excluir como entrada separada** |
| `/?servico=<id>` | Home que abre modal de solução após hidratação | `ModalGlobal.tsx`; amostra `/?servico=1&utm_source=teste_seo`: 200 e canonical da home | Variação funcional, não página autônoma; **excluir** |
| `/#...` | Âncoras de navegação da home | Links e IDs nos componentes | Não são novas páginas; **excluir** |
| `/api/clientes` | `src/app/api/clientes/route.js`: somente POST para captação e gravação via Supabase | Código; nenhuma chamada à API realizada | Endpoint operacional, não documento de busca; **excluir** |
| `/private/` | Prefixo preventivamente bloqueado no robots | Não há implementação correspondente no código inspecionado | Não inventar página; **excluir** e preservar regra |
| `/robots.txt` | Arquivo de controle de rastreamento | Produção: 200, `text/plain` | Não incluir como página |
| `/sitemap.xml` | Ausente no código atual | Produção: 404, HTML de erro | Futuro arquivo de descoberta; não incluir a si próprio |
| `/favicon.ico`, `/assets/*`, `/fonts/*` | Recursos estáticos e identidade visual | Inventário de `public` e convenções do App Router | Não incluir como páginas no sitemap comum |
| `/_next/static/*`, `/_next/image?...` | Recursos gerados e otimização de imagens do Next | Amostras de produção: 200 | Recursos de renderização; não incluir como páginas nem bloquear |

### Conteúdo comercial e institucional efetivamente existente

A home concentra serviços de automação de portões, controle de acesso, câmeras, alarmes, porta social, manutenção e conserto de motores, fotocélulas, TX-Car, módulo Wi-Fi e sensores. Também contém planos Bronze/Prata/Ouro/Diamante, formulário de síndicos, casos de serviços recentes, atendimento a Curitiba e região metropolitana, avaliações, FAQ, apresentação da empresa e contatos.

As seções usam âncoras como `#inicioId`, `#servicosDelorianId`, `#plansDelorianId`, `#banner-sindico`, `#servicos-recentes` e `#google-reviews`. Os detalhes das soluções usam modais e o parâmetro `servico`; os casos recentes também têm modais. **Não existem hoje páginas independentes de serviços, planos, sobre ou contato.** Não criar entradas fictícias como `/servicos`, `/sobre` ou `/contato` no sitemap.

O banner Gavions aponta para `https://www.gavions.com.br/`, uma URL externa; não é uma rota Delorian e não deve integrar seu sitemap.

## 5. Situação dos metadados e canonical

Fontes principais: `src/app/layout.tsx:8`, `src/app/layout.tsx:16`, `src/app/page.tsx` e HTML de produção.

| Recurso | Código-fonte | Produção / avaliação |
| --- | --- | --- |
| `metadataBase` | Não definido | A ausência não invalida as URLs absolutas manuais atuais; falta centralizar a origem para futuras definições nativas |
| Canonical | `<link>` manual no layout: `https://www.delorianpro.com` | Uma na home, com e sem UTMs e na amostra `servico`; domínio correto |
| Title | Metadata API: `Delorian \| Automação e Manutenção de portões eletrônicos` | Um `<title>` na home, com o mesmo conteúdo |
| Description | Metadata API no layout | Uma; 226 caracteres, com grafia `instalção` e redação a revisar mediante aprovação |
| Idioma | `<html lang="pt-BR">` | Confirmado |
| Viewport | Sem exportação personalizada | Um `width=device-width, initial-scale=1`, gerado pelo Next |
| Favicon | `src/app/favicon.ico` | Um link de ícone no HTML; `/favicon.ico` responde 200 com MIME de ícone |
| Robots de página | Sem `metadata.robots` explícito | Home sem meta robots/googlebot e sem `X-Robots-Tag`; nenhum bloqueio de indexação observado |
| Open Graph | Seis tags manuais no layout | Cada propriedade aparece uma vez na home; imagem retorna 404 |
| Twitter Cards | Não definidos | Nenhuma tag `twitter:*` encontrada |
| Ícones adicionais/manifest | Sem convenções adicionais encontradas | Apple touch icon e manifest não identificados; melhorias opcionais, não bloqueios de indexação |

### Herança e duplicações

Não há duplicação efetiva de title, description ou canonical **na home consultada**. A divisão atual é: title/description pela Metadata API e canonical/OG pelo `<head>` manual. Ela cria risco de duplicação se uma futura alteração adicionar esses mesmos campos à API sem retirar as tags correspondentes.

A canonical e `og:url` foram fixados **globalmente** na raiz. Não existe hoje outra página de conteúdo independente para demonstrar uma canonical comercial incorreta; `/qrcode` redireciona e não entrega uma página de conteúdo própria. Entretanto, o HTML 404 retornado por `/sitemap.xml` herda canonical/OG da home e contém dois elementos `<title>`, além de `robots=noindex`. Essa duplicação foi observada na resposta de erro, não na home. O status 404 deve continuar sendo respeitado; não transformar erros em respostas 200.

Se novas páginas forem criadas, a canonical global apontando todas para `/` poderá prejudicar a diferenciação dessas URLs. O mecanismo aqui é a renderização do layout compartilhado; não uma configuração atual de `metadata.alternates.canonical`, que inexiste.

As URLs institucionais de SEO encontradas no código e no HTML usam `https://www.delorianpro.com`; não foram encontradas variantes antigas nesses campos. Links externos legítimos para WhatsApp, Google, redes sociais, YouTube e Gavions são integrações, não inconsistências do domínio institucional. A grafia com ou sem `/` final na raiz não representa dois caminhos diferentes; padronizar a apresentação sem criar redirect adicional.

### Organização sustentável proposta, sem implementação

- Manter no layout a origem oficial em `metadataBase`, identidade padrão, idioma, ícones e configurações compartilháveis. Concentrar canonical e OG na Metadata API, retirando as respectivas tags manuais na mesma mudança.
- Declarar canonical e URL social por página de conteúdo; a home terá `/`. Evitar canonical da home como valor obrigatório herdado por qualquer rota futura.
- A home atual é cliente: para metadados próprios da página, propor uma página de servidor que componha um componente cliente com a interação existente. O layout já pode exportar metadados; não é necessário migrar toda a interface para servidor.
- Compartilhar valores sociais com composição explícita quando necessário. Objetos aninhados da API, como `openGraph`, são substituídos entre segmentos, portanto uma página não deve perder campos comuns ao personalizá-los.
- Preservar `ModalProvider`, `ModalGlobal` e scripts Analytics durante essa reorganização. Manter UTMs na URL de navegação e a canonical limpa.
- Tratar a revisão editorial do title/description separadamente e mediante aprovação, preservando os termos e a intenção que já geram tráfego. O tamanho atual da description pode levar a truncamento; não é, isoladamente, erro de indexação.

Referência técnica: [Metadata API do Next.js](https://nextjs.org/docs/app/api-reference/functions/generate-metadata). A API de metadados é suportada em componentes de servidor; a proposta acima é uma decisão de organização para este projeto, não código já aplicado.

## 6. Robots.txt e sitemap.xml

### Robots existente

Implementação localizada em **`src/app/robots.txt`**. Resposta atual em produção: HTTP 200, `text/plain; charset=utf-8`:

```text
User-Agent: *
Allow: /
Disallow: /qrcode
Disallow: /private/

Sitemap: https://www.delorianpro.com/sitemap.xml
```

Há uma diferença em relação ao trecho inicial fornecido: **a diretiva Sitemap já existe tanto no repositório quanto em produção**. Não há necessidade de adicioná-la novamente; é necessário que seu destino passe a existir em uma implementação futura.

- `/qrcode`: restrição coerente com uma entrada operacional que somente encaminha para a home. A finalidade exata dos QR Codes físicos e sua atribuição deve ser confirmada com a equipe.
- `/private/`: não há rota correspondente no repositório; parece uma reserva preventiva, mas essa finalidade é uma inferência, não fato comprovado. Manter a regra e confirmar seu histórico.
- `/api/clientes` não é bloqueada pelo robots atual. Não é uma página para indexação e só há handler POST; não foi testada por HTTP. Avaliar regra específica para APIs como medida de organização futura, sem bloquear recursos de renderização ou confundir robots com controle de acesso.
- Não há motivo identificado para bloquear as variantes com UTM ou `servico`; a canonical da home consolida essas variantes sem quebrar as funções de campanha/compartilhamento.

Robots controla rastreamento, não garante remoção do índice nem protege conteúdo privado. Um crawler impedido de acessar a página também não consegue ler seu `noindex`. Essas restrições devem ser mantidas; páginas privadas reais precisarão de controle de acesso apropriado se vierem a existir. Referência: [orientação do Google sobre robots.txt](https://developers.google.com/search/docs/crawling-indexing/robots/intro).

### Acesso para renderização

As regras permitem `/`, `/assets/`, `/fonts/`, `/_next/static/` e `/_next/image`. Consultas GET com User-Agent Googlebot retornaram 200 para a home, robots e **todos os 17 recursos de JavaScript/CSS/fontes extraídos do HTML inicial**: 9 scripts, 2 folhas de estilo e 6 fontes. Uma URL de imagem otimizada do logotipo também respondeu 200.

Isso demonstra disponibilidade HTTP para esse User-Agent e ausência de bloqueio no robots inspecionado. Não comprova uma visita de um Googlebot real, a execução completa de JavaScript pelo Google ou acesso a todos os recursos carregados posteriormente por modais. Scripts de terceiros não foram executados.

### Sitemap proposto

**Estado confirmado:** `https://www.delorianpro.com/sitemap.xml` retorna **404**, com conteúdo HTML de erro. Não existe `src/app/sitemap.ts`, sitemap estático em `public` ou outra implementação equivalente localizada no projeto.

A arquitetura é compatível com **`MetadataRoute.Sitemap`**. Após aprovação, propor `src/app/sitemap.ts`, exportando a função tipada e retornando inicialmente apenas:

| URL | Motivo |
| --- | --- |
| `https://www.delorianpro.com/` | Única página de conteúdo canônica, pública e indexável encontrada |

Não incluir QR Codes, API, `/private/`, assets, URLs 404, links externos, fragmentos, UTMs ou variantes `?servico=`. Novas entradas só deverão ser adicionadas quando existirem páginas autônomas com 200, canonical própria e indexação permitida. Omitir `lastModified` se não houver data confiável de alteração; não publicar a data de cada requisição como se o conteúdo tivesse mudado.

Validar futuramente XML, status 200, URLs e consistência com o robots antes de cadastrar o sitemap na propriedade institucional já existente do Search Console. Não é necessário criar nova propriedade. Referência: [sitemap por convenção do Next.js](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap).

## 7. Dados estruturados JSON-LD

### Estado encontrado

Não foram encontrados `application/ld+json`, `schema.org`, `@context`, `@type`, `itemScope`, `itemType`, `itemProp` ou `aggregateRating` nos componentes/páginas inspecionados. O HTML inicial da home contém **zero scripts JSON-LD**, inclusive na consulta com User-Agent Googlebot. Não foram executados scripts de terceiros para investigar eventual injeção posterior.

| Informação | Evidência disponível | Situação estruturada |
| --- | --- | --- |
| Tipos Schema.org | Nenhum no código/HTML consultado | Ausentes |
| `@id` institucional | Nenhum | Ausente |
| Nome | Marca visível `Delorian`; link Maps nomeia `Delorian Pro` | Confirmar nome preferencial e razão social |
| Domínio | `https://www.delorianpro.com` | Confirmado pela equipe e consistente nos metadados |
| Logotipo | `/assets/logoDelorian.webp`, usado na interface; HTTP 200 `image/webp` | Candidato real, ainda sem `logo` em JSON-LD |
| Serviços | Automação, instalação/manutenção de portões e segurança eletrônica nas seções e modais | Conteúdo existente, sem `Service` |
| Área atendida | Curitiba e região metropolitana, em `SobreNos` e `CuritibaRegiao` | Confirmar municípios/limites antes de detalhar |
| Contato Delorian | `(41) 9 8501-1909`, links `wa.me/5541985011909` | Visível no código; validar padronização comercial |
| Avaliações | Três depoimentos locais; resumo fixo `5,0` e `+30 avaliações`; links Maps e avaliação | Sem marcação; dados ainda precisam de validação |
| Gavions | Banner, logotipos, link para o site e WhatsApp próprios | Relação comercial demonstrada; vínculo societário/institucional não comprovado |

`googleReviewsData.ts` contém comentário de que os depoimentos são provisórios e devem ser substituídos pelos oficiais. Embora a interface os apresente como avaliações do Google, o código não permite comprovar autenticidade, atualidade ou quantidade total. Não transformar `+30` em um `ratingCount` preciso inventado, nem derivar a média global de três depoimentos selecionados.

### Estrutura recomendada, condicionada às confirmações

Propor um grafo com uma entidade Delorian identificada de forma estável por **`https://www.delorianpro.com/#organization`**, além de `WebSite` em `/#website` e `WebPage` em `/#webpage`, vinculados por referências `@id`. Esses fragmentos são identificadores de entidades, não novas páginas nem entradas de sitemap.

Para a empresa, avaliar `LocalBusiness` ou seu subtipo `HomeAndConstructionBusiness`, coerente com serviços em imóveis. Se os dados locais necessários não forem confirmados/publicáveis, começar com `Organization` e os campos comprovados. Reutilizar o mesmo identificador para a empresa; não criar duas entidades Delorian desconectadas ao escolher um subtipo. Referência: [HomeAndConstructionBusiness no Schema.org](https://schema.org/HomeAndConstructionBusiness).

Representar os serviços visíveis com `Service`, `provider` apontando para a entidade Delorian e `areaServed` aprovado. Um catálogo pode organizar esses serviços; preços e condições só devem entrar se estiverem confirmados e coerentes com o conteúdo público. Referência: [Service no Schema.org](https://schema.org/Service).

Incluir logo real acessível, nome aprovado, domínio oficial, idioma, telefone e perfis oficiais confirmados. Não inferir endereço ou coordenadas do enquadramento da URL do Maps. Endereço público, horários, atendimento presencial e dados locais precisam ser confirmados antes de uma proposta elegível aos recursos locais do Google. Referência: [dados estruturados de empresas locais](https://developers.google.com/search/docs/appearance/structured-data/local-business).

Não adicionar `Review`/`AggregateRating` nesta primeira estrutura. Além da qualidade dos dados pendente, avaliações da própria empresa em seu próprio site não tornam a entidade elegível a estrelas de avaliação local por esse motivo, inclusive quando provenientes de widgets de terceiros. Referência: [regras de review snippets do Google](https://developers.google.com/search/docs/appearance/structured-data/review-snippet).

Gavions deve manter identidade distinta. Não usar seu domínio como `sameAs` da Delorian, nem declarar `parentOrganization`, `subOrganization` ou propriedade de marca com base apenas no banner. Confirmar se a relação é marca própria, parceria, revenda, unidade de negócio ou outra antes de representá-la.

## 8. Open Graph e compartilhamento

### Recurso solicitado: `/imagem-compartilhamento.webp`

| Verificação | Resultado |
| --- | --- |
| Referência no código | `src/app/layout.tsx:22`, em `og:image` |
| Existência no repositório | Arquivo não localizado em `public`, `src/app` ou no inventário do projeto |
| Disponibilidade pública | HTTP **404** no domínio oficial |
| Formato efetivamente servido | `text/html; charset=utf-8`, página de erro; não é uma imagem WebP disponível |
| Dimensões | Não verificáveis, pois não há arquivo de imagem acessível |
| Conteúdo visual | Não verificável |
| Correspondência com identidade Delorian | Não verificável para esse recurso ausente |

Não foi modificada nem criada imagem. O logotipo existente da interface não substitui automaticamente uma composição social aprovada.

Oportunidades futuras: disponibilizar imagem Delorian aprovada no caminho desejado ou apontar para recurso aprovado existente; declarar dimensões reais, tipo e texto alternativo; acrescentar `og:site_name`; definir Twitter Card `summary_large_image`, title, description e imagem coerentes. Um formato de composição como 1200 × 630 pode ser considerado, sem tratar essas dimensões como medidas do arquivo atual. Não presumir prévia social válida enquanto a imagem continuar em 404, mesmo que alguma plataforma reaproveite metadados Open Graph.

O compartilhamento de soluções é funcional, não uma página social específica: `ModalPortaoComProblemas` monta links com `?servico=<id>` e preserva outros parâmetros; `ModalGlobal` abre o modal no cliente. O HTML inicial da amostra consultada permanece o da home, com os mesmos metadados. Logo, não há evidência de OG individual para cada serviço. Se prévias específicas forem desejadas, isso exige decisão futura de arquitetura e conteúdo, preservando os links existentes.

## 9. Funcionalidades e integrações que devem ser preservadas

| Integração/fluxo | Localização e comportamento observado | Preservação necessária |
| --- | --- | --- |
| Google Analytics 4 | `layout.tsx`: `gtag.js`, medição `G-KHJB6BBN0S`, `dataLayer`, `gtag('config', ...)`, `afterInteractive` | Preservar ID, carregamento e inicialização sem duplicar pageviews ao reorganizar metadados |
| Google Tag Manager | Não foi localizado container `GTM-*`, `gtm.js` ou iframe `ns.html` | O host `googletagmanager.com` é usado pelo GA4; não comprova container GTM instalado. Confirmar configuração externa com a equipe |
| Conversões | Nenhum `gtag('event', ...)`, evento de conversão explícito ou outro pixel identificado no código inspecionado | Configurações no GA4/Google Ads podem existir fora do repositório; não alterá-las nem presumir ausência de conversões reais |
| Formulário de síndicos | `BannerSindico.tsx`: nome/WhatsApp, validação, estado de envio, prevenção de submissão repetida e POST `/api/clientes` | Preservar contrato de campos, estado de sucesso e continuidade via WhatsApp; não realizar envio de teste real |
| Persistência | Handler de `/api/clientes` usa Supabase para inserir em `clientes` | Preservar integração e contrato; nenhuma chamada ao banco foi necessária |
| WhatsApp Delorian | CTAs no cabeçalho, hero, planos, serviços, modais, FAQ, rodapé e outros componentes | Preservar número e mensagens contextualizadas; não abrir conversas durante validações de SEO |
| QR Codes | `/qrcode` redireciona à home e é bloqueada no robots | Preservar rota e destino; perda de query deve ser discutida como ajuste do comportamento existente, sem criar redirects adicionais |
| UTMs | Home aceita query sem redirect; manipulação de URL usa `URL`/`searchParams` em modais | Manter parâmetros de navegação. A canonical pode continuar limpa sem remover UTMs da barra de endereço |
| Compartilhamento | `ShareMenu`, `ModalPortaoComProblemas`, clipboard, WhatsApp, Telegram, e-mail e recursos de compartilhamento do navegador | Manter `servico`, links compartilhados e tratamento de histórico; fechar modal remove somente `servico`, mantendo os demais parâmetros |
| Campanhas publicitárias | Nenhuma configuração de campanha de mídia identificada no repositório | Confirmar destinos, UTMs e conversões externos antes de mudanças futuras |
| Black Friday/Gavions | Banner na home; `gavionsBlackFridayCampaign.ts` e countdown cliente | Preservar imagens, textos, links e comportamento da campanha |
| CTAs Gavions | Site `https://www.gavions.com.br/` e WhatsApp `554185276940` | Número diferente do Delorian é intencional no código; não unificar automaticamente |
| Modais e navegação | `ModalProvider`, `ModalGlobal`, soluções, serviços recentes, FAQ, âncoras e botões de rolagem | Preservar abertura, fechamento, navegação, query e interações existentes |
| Conteúdo comercial | Planos, serviços, casos, avaliações e apresentação institucional na home | Nenhuma futura refatoração SEO deve removê-los ou criar URLs fictícias |
| Mídia e fontes | `next/image`, assets locais, vídeos YouTube; Poppins/Roboto via `next/font`, fonte Racing Sans One em `public/fonts` | Manter recursos acessíveis e não bloquear `/_next/` por robots |

A campanha foi configurada para começar em **26/11/2026 às 19h, UTC−03**, com duração de **214 horas**, encerrando em **05/12/2026 às 17h, UTC−03**. Essas datas são derivadas do código, não confirmação comercial de vigência. O contador chega a zero; o componente do banner não contém condição que o remova automaticamente. Confirmar a ação comercial desejada após o término em atividade própria, sem alterar a campanha nesta auditoria.

Nenhum formulário foi submetido, nenhum WhatsApp foi aberto, nenhum vídeo/serviço externo comercial foi acionado e nenhum script de Analytics foi executado nas verificações HTTP. Os IDs de medição e telefones citados são referências públicas da integração, não credenciais de acesso.

## 10. Evidências de produção e método de validação

Consultas realizadas por GET em `https://www.delorianpro.com`, sem execução de JavaScript e com seguimento automático de redirects desativado para observar status e `Location`.

| Consulta | Status | Resultado relevante |
| --- | --- | --- |
| `/` | 200 | HTML, Vercel; uma canonical, um title e uma description; sem noindex |
| `/?utm_source=teste_seo` | 200 | Sem Location; mesma canonical limpa e metadados da home |
| `/?servico=1&utm_source=teste_seo` | 200 | Sem Location; mesma canonical e metadados da home |
| `/robots.txt` | 200 | Regras existentes e Sitemap já publicado |
| `/sitemap.xml` | 404 | HTML de erro, não XML; meta robots noindex do erro |
| `/imagem-compartilhamento.webp` | 404 | HTML de erro, não imagem |
| `/favicon.ico` | 200 | `image/vnd.microsoft.icon` |
| `/assets/logoDelorian.webp` | 200 | `image/webp` |
| `/qrcode` | 307 | `Location: /` |
| `/qrcode?utm_source=teste_seo` | 307 | `Location: /`, sem parâmetro; destino `/` consultado separadamente respondeu 200 |
| 17 recursos iniciais `/_next/static/` | Todos 200 | 9 JS, 2 CSS, 6 WOFF2, com User-Agent Googlebot |
| Imagem otimizada do logotipo em `/_next/image` | 200 | Resposta de imagem; recurso não bloqueado pelas regras atuais |

Na home, foram contados **1 charset, 1 viewport, 1 title, 1 description, 1 canonical e 1 tag para cada uma das 6 propriedades OG existentes**. Foram contados zero Twitter Cards, zero JSON-LD e zero meta robots/googlebot. Não havia `X-Robots-Tag` nas respostas da home consultadas.

Também foram encontrados **zero elementos `<h1>`** no HTML inicial e no código de componentes inspecionado; a chamada principal da hero usa `<p>`. É oportunidade futura de hierarquia semântica, não evidência de impedimento de indexação nem justificativa para alterar textos/layout nesta etapa.

Os sete domínios consolidados e os redirects 308 entre eles foram aceitos como informação confirmada da equipe: `www.delorianpro.com`, `delorianpro.com`, `delorianpro.com.br`, `www.delorianpro.com.br`, `delorian.com.br`, `www.delorian.com.br` e `delorianpro-landing-ofc.vercel.app`. Não foi repetida a matriz completa entre domínios. A perda de UTM documentada acima ocorre **na rota `/qrcode` já no domínio principal**.

### Evidência local versus produção

- **Código/local:** árvore de rotas, arquivos estáticos, metadados declarados, integração de formulário, eventos explícitos, versões, Git e comportamento programado de modais/campanha.
- **Produção:** respostas HTTP, cabeçalhos, HTML inicial, contagem das tags, status de assets e destino do redirect QR.
- **Informado pela equipe:** indexação e métricas Search Console, situação dos domínios na Vercel e validação anterior dos redirects entre domínios.
- **Não realizado:** build, servidor local, instalação de dependências, navegador com hidratação, testes de formulário, medição de desempenho ou acesso autenticado aos painéis. Assim, não há resultado de execução local da aplicação a comparar com produção.

## 11. Recomendações priorizadas

Todas as recomendações são propostas; nenhuma foi implementada.

### Prioridade imediata — rastreamento, indexação e consistência técnica

1. **Publicar sitemap nativo válido**, contendo inicialmente apenas a home canônica. Manter as restrições do robots e sua diretiva Sitemap existente. Critério de conclusão: `/sitemap.xml` com 200/XML válido e somente URLs públicas canônicas; posterior cadastro no Search Console institucional.
2. **Reorganizar canonical/metadados na Metadata API**, com domínio oficial centralizado e canonical por página, retirando tags manuais correspondentes de forma coordenada. Critério: home preservada com uma canonical, sem noindex, e nenhuma nova página herdando canonical incorreta.
3. **Confirmar e resolver a perda de UTMs no redirect QR existente**, se a preservação for requisito de atribuição. Não criar redirecionamentos adicionais nem alterar a consolidação de domínios na Vercel. Critério futuro: cadeia completa mantém os parâmetros aprovados até a home, sem mudar o contrato público do QR.
4. **Preservar os sinais existentes**: domínio, home, conteúdo, propriedade Search Console, regras robots, rotas, campanhas e integrações. Após mudanças aprovadas, repetir consultas HTTP e verificar a canonical escolhida pelo Google na inspeção de URL.

### Prioridade intermediária — metadados sociais e dados estruturados

1. **Corrigir a referência social em 404**, após identificar/aprovar o arquivo Delorian. Critério: URL de imagem retorna 200 e MIME de imagem, dimensões e identidade conferidas; não modificar a imagem sem autorização.
2. Completar Open Graph e Twitter Cards, mantendo unicidade e coerência com o domínio e o conteúdo; definir se haverá apenas prévia da home ou prévias específicas de serviço.
3. Implementar grafo institucional/serviços com dados confirmados, identificadores estáveis e validação Schema.org/Rich Results. Não incluir avaliações provisórias ou relações institucionais não comprovadas.
4. Revisar description/title e sua aderência ao conteúdo, com aprovação editorial; não alterar promessa comercial ou foco orgânico por iniciativa técnica isolada.

### Prioridade futura — conteúdo, posicionamento e desempenho

1. Planejar hierarquia de headings, incluindo H1 coerente com a proposta Delorian, sem alterar identidade visual por consequência automática.
2. Avaliar páginas próprias para serviços/áreas somente com estratégia de busca, conteúdo real e intenção distinta; preservar parâmetros e links de modais já divulgados. Não multiplicar páginas apenas para aumentar o sitemap.
3. Confirmar e manter depoimentos, resumo de avaliações, contatos e dados regionais atualizados; revisar o destino comercial do banner após a campanha.
4. Medir desempenho com ferramentas adequadas e dados de campo quando disponíveis. A quantidade de componentes cliente, imagens e fontes justifica investigação, mas **não há métricas Lighthouse, PageSpeed ou Core Web Vitals nesta auditoria**, nem conclusão de lentidão.
5. Avaliar a compatibilidade das ferramentas de lint com o Next instalado em manutenção separada.

## 12. Informações que precisam de confirmação

- Nome institucional preferencial: `Delorian` ou `Delorian Pro`; razão social e eventuais identificadores legais que a empresa deseje publicar.
- Endereço público elegível, atendimento presencial ou exclusivamente no local do cliente, horários reais, emergência e eventual atendimento 24 horas. Atendimento emergencial no texto não autoriza presumir operação 24/7.
- Municípios e limites da área de atendimento além de Curitiba; não inferir alcance nacional.
- Telefone/e-mail oficiais e perfis sociais que representam a mesma empresa; validar Google Business Profile/Maps antes de usá-lo como identidade estruturada.
- Arquivo original/aprovado de compartilhamento, suas dimensões, texto alternativo e identidade visual. O caminho atual não fornece imagem inspecionável.
- Relação formal entre Delorian e Gavions e titularidade da marca, sem deduzir sociedade a partir do banner.
- Origem e atualidade dos depoimentos, nota média e contagem exata no Google; resolver a indicação de conteúdo provisório no código.
- Uso real de `/private/` e histórico da restrição; finalidade dos QR Codes em circulação e parâmetros necessários às campanhas.
- Configurações de GTM, GA4, Google Ads e conversões fora do repositório; destinos/UTMs de campanhas de mídia.
- Vigência comercial da Black Friday e comportamento esperado após o contador zerar.
- Existência de páginas públicas mantidas fora deste repositório ou por infraestrutura externa, caso a equipe tenha conhecimento delas. Nenhuma foi identificada no inventário inspecionado.

## 13. Limitações e conclusão da atividade

- A falha SSH impediu verificar o HEAD remoto atual; o alinhamento informado é com a referência local de acompanhamento. Nenhuma configuração de autenticação foi alterada.
- As consultas HTTP inicialmente falharam por DNS na rede restrita; foram concluídas posteriormente em execução com acesso de rede autorizado, apenas contra recursos públicos necessários e documentação oficial.
- Não houve acesso autenticado a Search Console, Analytics, GTM, Google Ads ou Vercel. Não há prova nova de métricas, conversões, data de deploy ou canonical selecionada pelo Google.
- O HTML inspecionado é a resposta inicial de produção, não DOM pós-hidratação. O teste com User-Agent Googlebot não representa acesso de um robô verificado do Google.
- Formulários, Supabase, conversas WhatsApp, avaliações externas e vídeos não foram acionados. O comportamento interativo descrito se baseia no código; não constitui teste funcional ponta a ponta.
- Não foram lidos arquivos de ambiente nem consultados serviços de segredos. O relatório não reproduz chaves, tokens ou credenciais.
- Não foi possível conferir conteúdo visual, dimensões ou identidade da imagem social ausente. Não se produziu imagem substituta.
- Não foram executados build/lint/testes que gerassem artefatos locais; não foram instaladas dependências nem alterados arquivos da aplicação. Não foram medidos desempenho ou Core Web Vitals.
- O inventário foi feito a partir deste repositório e dos links do HTML; não equivale a acesso ao cadastro completo de URLs do Google ou a configurações privadas da infraestrutura.

**Entrega:** somente este relatório no projeto. A implementação de qualquer correção, configuração, imagem ou mudança comercial permanece aguardando aprovação da equipe.
