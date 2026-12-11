<<<<<<< HEAD
# WIZEN Frontend — Design System 3.0

Frontend React + TypeScript + Vite do WIZEN. A versão atual implementa a arquitetura visual **Design System 3.0** sobre **CSS Modules + custom properties semânticas**, preservando o backend como autoridade de autorização, ownership, estados, garantias e financeiro.

A landing pública usa a identidade aprovada: fotografia solar, Header sobre o hero, hierarquia branca, CTA azul e continuidade de fundo azul nas seções institucionais. A interface operacional reutiliza os mesmos fundamentos de marca, sem transformar tabelas/formulários em superfícies promocionais.

## Stack

- React 19;
- TypeScript 6;
- React Router 7;
- Vite 8;
- CSS Modules;
- testes de contrato com `node:test`;
- auditorias estáticas próprias em Python.

Não existe Tailwind, shadcn, MUI ou Mantine como segunda arquitetura de estilo. Uma biblioteca headless só deve entrar atrás de adapter WIZEN quando houver ganho mensurável.

## Estrutura e ownership

```text
src/
  app/                 bootstrap, providers e router
  design-system/
    tokens/             foundation/semantic/light/dark/severity/brand/compat
    primitives/         API visual WIZEN
    index.ts            barrel público
  shared/
    auth/               navegação transversal segura
    domain/             sessão, atendimento e owner compartilhados
  components/           componentes públicos/transversais existentes
  pages/
    home/               landing
    auth/               autenticação
    form/               novo atendimento
    painel/             shell + features operacionais
  services/             transporte HTTP genérico + contrato HTTP WIZEN
scripts/
  css_audit.py
  architecture_audit.py
```

Páginas e features devem importar primitives por:

```ts
import { Button, Heading, TextField } from "../../design-system";
```

Não importe detalhes internos de `src/ui` ou CSS interno do Design System. `src/ui` existe apenas como implementação/compatibilidade atrás da API pública durante a migração.

A matriz completa de ownership está em `WIZEN_DESIGN_SYSTEM_3_OWNERSHIP.md`.

## Design tokens

Os valores globais ficam em `src/design-system/tokens/`:

| Arquivo | Responsabilidade |
|---|---|
| `foundation.css` | marca, spacing, radius, tipografia, motion e camadas |
| `semantic.css` | estados semânticos, `on-primary`, `on-danger`, foco |
| `light.css` | canvas/surfaces/texto/bordas/ações no tema claro |
| `dark.css` | valores próprios do tema escuro; não é inversão do Light |
| `severity.css` | gravidade 1..5: `accent`, `fg`, `bg`, `border` |
| `brand-surfaces.css` | hero/sidebar/fundos institucionais invariantes |
| `compatibility.css` | aliases temporários `--wizen-*` para migração incremental |

Novo código não deve criar paleta local de superfície. Use `--color-*`, `--severity-*`, `--brand-*`, `--space-*`, `--radius-*` e tokens tipográficos/motion.

## Light / Dark / System

Preferências disponíveis:

- `system`: acompanha `prefers-color-scheme` quando não há escolha explícita persistida;
- `light`;
- `dark`.

A persistência de preferências respeita consentimento: preferência persistente quando permitido e sessão quando não permitido. Theme e **contexto visual** são conceitos separados:

- Landing hero/About/Soluções/Footer: superfícies de marca invariantes;
- Auth: fundo de marca + card/fields temáticos;
- Header `hero`: sobre fotografia/brand;
- Header `surface`: sobre canvas temático;
- Sidebar: brand/navy invariável;
- conteúdo operacional, table, card, field, dialog e toast: Light/Dark/System semântico.

## Landing pública

`src/pages/home/HomePage.tsx` reutiliza os assets existentes `solar-panels-bg.jpg` e `fundo.jpg`.

O CTA **Quero ser atendido** preserva o fluxo real:

```text
não autenticado: Landing → autenticação + returnTo → painel → novo atendimento
autenticado:     Landing → painel → novo atendimento
```

Não existe catálogo de varejo inventado. A referência de produtos foi traduzida em cards de soluções que possuem evidência no domínio WIZEN.

## WIZEN Permissions

O frontend não concede autorização. Visibilidade de ação consulta capacidade por identificador no backend; toda mutação é revalidada pelo servidor.

Exemplo de preflight:

```text
GET /permissions/check?action=CREATE_ATENDIMENTO
```

Ações contextuais de atendimento/garantia/sinistro/pagamento também usam os endpoints `/actions` quando existentes. Cargo pode ser apresentado como contexto, mas não substitui Permission/SituationPermission.

O catálogo frontend possui os mesmos **42** identificadores do `Permissao.java` auditado. `PAY_OWN_WARRANTY`, presente no baseline somente no frontend, foi removido.

## OwnerIdentity

Quando o backend fornece `proprietario` para um ADMIN, a UI usa `OwnerIdentity` para indicar explicitamente nome, identificador/contexto e e-mail do titular conforme o recurso. A identidade está tipada em `src/shared/domain/owner.ts`.

Ownership visual não é autorização; backend continua decidindo acesso.

## Forms

Fields WIZEN entregam valores de domínio. O evento DOM deve morrer na fronteira do Field:

```tsx
<TextField
  label="Nome"
  value={nome}
  onValueChange={setNome}
/>
```

Evite `value` + `defaultValue` simultâneos. Normalização de string, boolean, enum, data e arquivos pertence ao adapter/Field. Validações de UX não substituem validações do servidor.

## Overlays e acessibilidade

Modal/Drawer/Dialog permanecem atrás da API WIZEN e centralizam comportamento de foco. O piso de qualidade é WCAG 2.2 AA:

- foco `:focus-visible` perceptível;
- keyboard navigation;
- touch target preferencial de ~44×44 px;
- contraste semântico por surface/foreground;
- `prefers-reduced-motion`;
- `forced-colors` quando aplicável;
- reflow/zoom sem esconder função essencial;
- estado nunca significado apenas por cor.

## Responsividade

Faixas de referência:

- `<600px`: uma coluna, drawer/mobile navigation, forms full-width;
- `600–899px`: 1–2 colunas, filtros quebram linha;
- `900–1199px`: painel operacional;
- `>=1200px`: desktop completo;
- `>=1920px`: conteúdo continua limitado; largura extra é usada para contexto/dados, não para esticar texto indefinidamente.

Use `min-width: 0` em itens de flex/grid que podem truncar/overflow. Não esconda função essencial com `display:none` apenas para fazer o layout caber.

## Features operacionais

### Atendimento

Ticket é composto por overview, estágio atual, ações contextuais, técnico/comercial/garantia, anexos e timeline. Gravidade sempre usa tokens centrais.

### Fluxo técnico

Diagnóstico, manutenção, inviabilidade e devolução possuem DTOs explícitos. `Record<string, unknown>` é tolerado somente em fronteiras de parsing compatíveis, nunca como estado conhecido da UI.

### Financeiro

`FinancialCard` orquestra `BudgetSection`, `PaymentSection` e `CommercialActions`. O provider real tipado nesta versão é `SANDBOX`; simulação administrativa continua explicitamente rotulada.

### Garantias

Filtros, ofertas, coberturas, sinistros, payment status e dialogs possuem owners separados em `widgets/guarantees/`. `OrigemGarantia` é `PAGA | CORTESIA`, conforme backend.

### Pessoas

Filtros, lista, detalhe, sessões, auditoria e dialogs estão separados em `widgets/people/`. A senha temporária usa o campo oficial `temporaryPassword` e deve ser tratada como segredo de exibição única.

### Relatórios

Gráficos/status consomem a mesma semântica de gravidade da fila/ticket. Qualquer gráfico deve manter alternativa textual/tabela quando houver representação visual exclusiva.

## HTTP e contratos

A infraestrutura HTTP é dividida em duas responsabilidades explícitas:

- `src/services/Requesitor.ts` é o **único owner do transporte HTTP de baixo nível**. Ele resolve a URL, executa `fetch`, aplica credenciais, preserva headers, trata `FormData` sem definir `Content-Type` manualmente e interpreta respostas como JSON, texto, `Blob` ou `ArrayBuffer`. Não cria `AbortController`, não impõe timeout e não repete requisições automaticamente.
- `src/services/apiClient.ts` adapta esse transporte ao contrato do WIZEN. Ele mantém envelopes de resposta, `ApiHttpError`/`ApiNetworkError`, estado e renovação de CSRF, retry único de rejeição CSRF e os helpers `apiRequest`/`apiBlob` consumidos pelos services de domínio.

Status HTTP `4xx/5xx` continuam sendo respostas HTTP e são classificados pelo `apiClient`; somente a ausência de uma `Response` utilizável é classificada como falha de transporte. Dessa forma, erros como `ERR_CONNECTION_RESET` não são produzidos pelo `apiClient`: eles chegam do `fetch` executado pelo `Requesitor`.

Services de domínio não devem chamar `fetch` diretamente. O caminho normal é `service de feature -> apiClient -> Requesitor -> fetch`. Uso direto de `requesitor.request(...)` é reservado a infraestrutura que realmente precise do resultado HTTP bruto e não de regras WIZEN.

Compatibilidades de envelope/aliases antigos permanecem isoladas no `apiClient` e não devem ser propagadas para componentes ou para o `Requesitor`. O antigo cliente Axios em `src/res/ts/Request.ts` foi removido após prova de ausência de consumidores, e `axios` saiu das dependências.

A auditoria detalhada está em `WIZEN_FRONTEND_BACKEND_CONTRACT_AUDIT.md`.

## Como criar um componente

1. Defina o owner real: DS se transversal, feature se específico.
2. Escreva primeiro um teste de comportamento/contrato que falhe.
3. Use tokens semânticos, não cor operacional literal.
4. Exponha prop de domínio em vez de evento DOM cru quando aplicável.
5. Garanta nome acessível, foco e teclado.
6. Exporte pelo barrel do Design System apenas se for API transversal estável.
7. Rode testes, lint, TypeScript e auditorias.

## Como criar uma feature

1. Coloque contracts/services/hooks/componentes junto do domínio.
2. Não crie `shared2`, `utils.module.css` ou agregador genérico.
3. Não faça `fetch` em TSX nem em services de domínio; use `apiClient`. O `fetch` bruto pertence somente ao `Requesitor`.
4. Não consulte cargo para conceder ação.
5. Modele loading, empty, error, conflict e sessão expirada separadamente.
6. Use `OwnerIdentity` quando o recurso de terceiro vier com proprietário.

## Auditorias

```bash
npm run audit:css
npm run audit:architecture
```

`audit:css` mede `!important`, referências CSS Module, custom properties, cores literais runtime, possíveis classes órfãs, duplicação de severity e literais em override de tema.

`audit:architecture` detecta colisão de basename/capitalização, `console.log` de produção, imports de implementação interna do DS, `fetch` fora de `Requesitor.ts`, cliente HTTP legado e hotspots de tamanho. Hotspot de tamanho é **warning de coesão**, não falha cega.

## Gates locais

```bash
npm test
npm run lint
npx tsc -b
npm run audit:css
npm run audit:architecture
npm run build
```

Não trate lint/tsc como prova do bundle. `npm run build` precisa terminar com exit code 0 para ser declarado aprovado.

Neste ambiente Linux offline, Vite 8/Rolldown já demonstrou depender do binding opcional da plataforma; a validação final registra de forma explícita se ele permanece indisponível em vez de mascarar a limitação.

## Documentação da entrega

- `WIZEN_FRONTEND_BACKEND_CONTRACT_AUDIT.md` — cross-check frontend/backend;
- `WIZEN_DESIGN_SYSTEM_3_OWNERSHIP.md` — ownership e fronteiras;
- `WIZEN_DESIGN_SYSTEM_3_MIGRATION_REPORT.md` — baseline → resultado;
- `WIZEN_FRONTEND_DESIGN_SYSTEM_3_VALIDACAO.md` — evidência fresca dos gates finais.


## Documentos legais e preferências de privacidade

As páginas públicas em `public/legal/` são arquivos estáticos ligados no rodapé. As minutas editáveis, o anexo de tratamento B2B, a política interna de retenção e o inventário/checklist estão em `../wizen-backend-java/docs/legal/` (ou no pacote backend atualizado). O banner controla somente a persistência local das preferências visuais; não chama APIs nem envia consentimento ao backend.
=======
# wizen-frontend-react
>>>>>>> eba2334add97ecb7920c8616df255a2f2cd21b70
