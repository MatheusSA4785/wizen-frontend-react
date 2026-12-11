# Arquitetura do WIZEN Frontend

## Visão estrutural

O WIZEN Frontend adota uma SPA React com separação entre bootstrap, roteamento, páginas, módulos de domínio, serviços HTTP, estado transversal e apresentação. O código de produção reside principalmente em `src/`; recursos de compatibilidade em `res/` não integram o entrypoint atual. O bundler Vite resolve os módulos TypeScript/TSX e gera os artefatos de produção em `dist/`.

A arquitetura favorece duas fronteiras explícitas. A primeira é a fronteira de transporte: componentes e hooks não devem executar `fetch` diretamente; o acesso HTTP converge para `apiClient.ts` e para services de feature. A segunda é a fronteira de autorização: visibilidade e ações do painel consultam permissões por ação e, quando necessário, disponibilidade contextual do recurso, em vez de derivar autorização do cargo exibido na sessão.

## Bootstrap e providers globais

`src/main.tsx` executa `bootstrapPreferences()` antes de montar React. Essa ordem aplica os atributos visuais persistidos ou da sessão antes da primeira renderização, reduzindo inconsistência entre o tema inicial do documento e a árvore React. Em seguida, `AppProviders` fornece `PreferencesProvider` e `ToastProvider`, e `RouterProvider` recebe `appRouter`.

O provider de preferências é global porque tema, contraste, densidade e movimento afetam toda a árvore. O provider de permissões não é global: ele é criado dentro do painel autenticado e recebe uma `key` derivada da identidade da sessão, o que descarta o cache de decisões quando a identidade muda.

## Roteamento

`src/app/router.tsx` define:

| Rota | Componente | Papel |
| --- | --- | --- |
| `/` | `HomePage` | landing page pública |
| `/auth` | `AuthPage` | autenticação e fluxos relacionados |
| `/reset-password` | `AuthPage` | entrada do fluxo de redefinição |
| `/painel` | `HomePanel` | painel autenticado e áreas funcionais |
| `/ticket` | `Navigate` | compatibilidade para abertura de atendimento no painel |

As rotas principais usam `RouteErrorBoundary` como `errorElement`. A validação de `returnTo` em `src/shared/auth/navigation.ts` limita redirecionamentos a destinos internos reconhecidos pelo frontend.

## Camada de transporte HTTP

`src/services/apiClient.ts` é o único ponto de `fetch` da árvore de produção auditada. A função `apiRequest` normaliza respostas JSON e a função `apiBlob` trata conteúdo binário. Requisições incluem credenciais do navegador. Operações mutáveis obtêm um token em `/auth/csrf`, mantêm cache em memória e adicionam o header `X-CSRF-Token`, exceto nos caminhos de autenticação explicitamente isentos no cliente.

Uma resposta 403 cuja mensagem seja reconhecida como erro CSRF invalida o token em memória, obtém um novo token e repete a requisição uma vez. A política de retry é deliberadamente restrita a esse caso; o cliente não implementa retry genérico para falhas de negócio ou rede.

`ApiHttpError` preserva status e payload de respostas HTTP malsucedidas. `ApiNetworkError` diferencia falhas de transporte produzidas pelo `fetch`. Helpers como `isConflict`, `isNotFound` e `isSessionError` permitem decisões locais sem duplicar interpretação de status.

## Autenticação

`auth.service.ts` compõe os contratos de login, cadastro, consulta de estado, sessão, logout e senha. `bootstrapAuth()` consulta o estado de autenticação e, quando existe sessão, combina a obtenção do perfil com a preparação do CSRF. Logout invalida o estado local de CSRF mesmo quando a chamada remota falha, evitando reaproveitamento acidental do token no cliente.

`usePainelAuth` concentra a resolução da sessão para `HomePanel`. As páginas públicas de autenticação usam o mesmo serviço e o shell visual definido em `formulario.module.css`.

## Painel e autorização por ação

`HomePanel` aguarda a sessão, monta `PermissionProvider` e carrega as permissões necessárias à navegação. `NAV_ITEMS` e `navVisivel` transformam as decisões em seções disponíveis. O parâmetro `secao` da URL somente é aceito quando corresponde a uma seção liberada; caso contrário, o painel escolhe uma seção fallback permitida.

`PermissionProvider` mantém três estruturas relevantes: o estado React das decisões conhecidas, uma referência com o estado atual para leituras estáveis durante callbacks e um mapa de promises em andamento por ação. Esse mapa evita consultas simultâneas duplicadas. As decisões não são gravadas em `localStorage` ou `sessionStorage`.

`usePermissions` garante a consulta do conjunto solicitado pelo consumidor e produz `ready`, `checking`, `hasError`, `can()` e `retry()`. Uma decisão ausente ou em erro não é tratada como autorização concedida. Componentes que dependem de ações contextuais combinam a permissão nominal com mapas retornados por `action-availability.service.ts`.

## Atendimentos

`useAtendimentos` gerencia a janela paginada e o resumo do painel. `atendimento.service.ts` normaliza o estado do atendimento, implementa paginação por cursor, consulta detalhes, fila e histórico e oferece operações de anexos. O painel diferencia leitura própria e leitura global por permissões, e a tabela recebe explicitamente a decisão de exibir identidade do proprietário.

`FormPage` implementa um fluxo separado para criação. `useFormSession` resolve o perfil da sessão e `useAtendimentoForm` mantém os campos, validações e anexos selecionados. `atendimentoForm.service.ts` envia `FormData` com uma parte JSON denominada `atendimento` e partes de arquivo em `arquivos`.

## Fluxo técnico

`technical.contracts.ts` define os valores de diagnóstico e devolução que a interface aceita, além dos payloads e registros retornados. `technical.service.ts` fornece leitura do registro e mutações de diagnóstico, manutenção, inviabilidade e devolução. `TechnicalFlowCards` e `TechnicalRecordDetails` apresentam esses estados e delegam as transições aos contratos do service.

## Orçamento e cobrança

`commercial.service.ts` pagina orçamentos associados a um atendimento e encapsula criação, publicação, aprovação, recusa e cancelamento. Cobranças podem ser consultadas, canceladas, reemitidas e, quando a interface obtém a permissão/ação correspondente, submetidas aos endpoints sandbox de confirmação, expiração ou falha.

`FinancialCard` agrega o estado comercial e delega partes de apresentação para `BudgetSection`, `PaymentSection` e `CommercialActions`. A disponibilidade de botões combina permissões com ações contextuais do atendimento ou pagamento.

## Garantias e sinistros

`guarantee.contract.ts` valida entradas de ofertas, incluindo faixa de dias e valor em centavos, e normaliza observações. `guarantee.service.ts` agrega garantias, ofertas e sinistros e implementa buscas administrativas paginadas. `GuaranteeCard` lida com proteção vinculada ao atendimento, enquanto `GarantiasPanel` organiza a visão mais ampla de garantias e sinistros.

Os widgets em `widgets/guarantees/` separam filtros, resumo, listas, ações, diálogos e status de pagamento. As transições dependem da combinação de permissões e ações contextuais, reduzindo duplicação de regra visual entre componentes.

## Administração de pessoas

`admin.service.ts` encapsula usuários e técnicos, com filtros, paginação por cursor, detalhe, mudança de dados, cargo, estado, sessões, auditoria e credenciais. `PeopleManagementPanel` coordena a feature, e os componentes em `widgets/people/` separam filtros, lista, detalhe, sessões, auditoria e diálogos de mutação.

## Privacidade e preferências

`CookieBanner` apresenta apenas opções locais: “Somente essenciais” ou persistência de preferências visuais. A escolha é gravada em `localStorage`, não é enviada ao backend e não existe catálogo ou endpoint de consentimento. O módulo de preferências mantém tema, contraste, densidade e movimento; quando autorizado, usa `localStorage`, e sem autorização usa `sessionStorage`.

`PreferencesProvider` reage ao evento customizado de mudança e ao evento `storage`. Os documentos legais são páginas HTML estáticas em `public/legal/` ligadas pelo rodapé. A interface atual não oferece gerenciamento administrativo de documentos ou operações de retenção.

## Design system e CSS

A superfície pública de componentes reutilizáveis é `src/design-system/index.ts`. Componentes de feature devem preferir essa superfície em vez de importar implementações internas de `src/ui`, restrição reforçada pelos testes e pelo script de auditoria arquitetural.

Tokens CSS em `src/design-system/tokens/` definem fundamentos, semântica, superfícies da marca, temas claro/escuro, compatibilidade e severidades. CSS Modules mantêm escopo por componente/domínio. Os arquivos do painel foram divididos por ownership (`financial`, `guarantees`, `people`, `technical`, `ticket`, entre outros), e testes de contrato protegem a arquitetura de seletores e imports.

## Testes e auditorias

A suíte `src/**/*.test.ts` combina testes funcionais de utilitários com testes de contrato que leem o código-fonte e os estilos. Esses contratos protegem rotas, boundaries de módulo, ownership de CSS, consistência de componentes, fluxos contextuais, relatórios e alinhamento dos services com os caminhos HTTP esperados.

`architecture_audit.py` executa verificações estruturais sobre os módulos de produção. `css_audit.py` verifica referências de CSS Modules, variáveis e regras do design system. Os scripts de divisão e reescrita de CSS são mutáveis e não integram a validação automática normal.

## Fronteiras externas

O serviço HTTP é uma dependência externa desta base. Endpoints, payloads e respostas documentados em `API.md` representam aquilo que o frontend envia ou espera receber. Eles não permitem afirmar tecnologia de servidor, implementação de banco, transações, migrations ou regras internas que não estejam expressas no contrato do cliente.


## Documentos legais estáticos

`public/legal/privacidade.html`, `public/legal/termos-de-uso.html` e `public/legal/cookies-e-armazenamento.html` são servidos como arquivos estáticos, não por uma API. As minutas editáveis e o DPA/retention checklist ficam na documentação do backend em `docs/legal/`. Antes de produção, substituir os campos [ENTRE COLCHETES], validar as identidades e revisar juridicamente.
