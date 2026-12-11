# Contratos HTTP consumidos pelo WIZEN Frontend

## Escopo da interface HTTP

Esta referência descreve somente requisições, caminhos e formatos que o código do frontend utiliza. A presença de um caminho neste documento significa que existe código cliente preparado para consumi-lo; não define como o serviço externo implementa autenticação, persistência, transações, filas ou qualquer outra responsabilidade interna.

A URL base é resolvida por `apiClient.ts` a partir de `VITE_API_URL`, com fallback definido no próprio módulo. Em desenvolvimento, `vite.config.ts` pode encaminhar o prefixo `/api` para `WIZEN_PROXY_TARGET` ou para o destino padrão configurado.

## Convenções do cliente

`apiRequest()` usa `credentials: "include"`. Corpos não `FormData` são serializados como JSON quando necessário. `FormData` mantém o `Content-Type` sob controle do navegador para que o boundary multipart seja criado corretamente.

Operações `POST`, `PUT`, `PATCH` e `DELETE` solicitam CSRF por `GET /auth/csrf`, salvo os caminhos de autenticação isentos definidos no cliente. O token é enviado em `X-CSRF-Token`. Um erro 403 reconhecido como CSRF provoca uma única renovação e repetição da requisição.

O parser aceita um envelope com `response.data` e também o formato legado com `data`. Respostas malsucedidas geram `ApiHttpError`; falhas de transporte geram `ApiNetworkError`. `apiBlob()` retorna `Blob`, status, headers e metadados necessários para downloads.

## Autenticação

| Método | Caminho | Uso no frontend |
| --- | --- | --- |
| `POST` | `/auth/login` | autentica credenciais e aplica o resultado de autenticação |
| `POST` | `/auth/register` | cadastra nome, e-mail e senha informados pelo formulário |
| `GET` | `/auth/status` | consulta se existe autenticação ativa |
| `GET` | `/auth/me` | obtém o perfil da sessão |
| `POST` | `/auth/logout` | encerra a sessão e limpa o estado local de CSRF |
| `POST` | `/auth/password/change` | altera a senha da sessão atual |
| `POST` | `/auth/password/forgot` | inicia recuperação de senha por e-mail |
| `POST` | `/auth/password/reset` | redefine senha a partir de token informado |
| `GET` | `/auth/csrf` | obtém o token CSRF usado pelo cliente HTTP |

O resultado de autenticação aceito pela interface pode indicar transporte `COOKIE` ou `BEARER`. No modo `COOKIE`, o frontend mantém o token CSRF informado/obtido e continua usando credenciais do navegador. O código não persiste bearer token em storage.

## Permissões

| Método | Caminho | Parâmetros | Resultado usado |
| --- | --- | --- | --- |
| `GET` | `/permissions/check` | query `action` | `action_valid` e `action_allowed` determinam a decisão booleana |

Uma ação só é considerada permitida quando os dois campos são explicitamente `true`.

## Disponibilidade contextual de ações

`action-availability.contract.ts` define os caminhos de leitura de ações contextuais:

- `GET /atendimento/{id}/actions`
- `GET /garantias/{id}/actions`
- `GET /garantias/sinistros/{id}/actions`
- `GET /pagamentos/{id}/actions`

As respostas fornecem um mapa de ações cuja propriedade `allowed` é combinada com permissões nominais antes da exibição/execução de operações contextuais.

## Atendimentos

| Método | Caminho | Entrada/uso |
| --- | --- | --- |
| `POST` | `/atendimento` | criação multipart; parte `atendimento` contém JSON e partes `arquivos` contêm anexos |
| `GET` | `/atendimento/list/cursor` | paginação por `quantidade` e `cursor`, com filtros opcionais de gravidade e estado |
| `GET` | `/atendimento/resumo` | resumo quantitativo do painel |
| `GET` | `/atendimento/{id}` | detalhe de atendimento |
| `GET` | `/atendimento/{id}/fila` | posição/estado de fila exibido ao cliente |
| `GET` | `/atendimento/{id}/historico/cursor` | histórico paginado por cursor |
| `GET` | `/atendimento/{id}/anexos` | anexos paginados |
| `GET` | `/atendimento/anexos/{anexoId}/arquivo` | download binário do anexo |
| `POST` | `/atendimento/{id}/anexos` | upload de um arquivo em `FormData` com campo `file` |
| `DELETE` | `/atendimento/anexos/{anexoId}` | exclusão de anexo |
| `PATCH` | `/atendimento/{id}/gravidade` | corpo com `gravidade` |
| `PATCH` | `/atendimento/{id}/status` | corpo com `estado` |

A listagem aceita tanto `estado` quanto `estadoAtendimento` na resposta normalizada; ausência de ambos é tratada como contrato inválido pelo cliente. O download utiliza `Content-Disposition` quando disponível para derivar o nome do arquivo.

## Fluxo técnico

O domínio consultado por `GET /atendimento/{id}/{dominio}` é fornecido pelo chamador conforme os contratos da feature. As mutações explícitas são:

| Método | Caminho | Corpo principal |
| --- | --- | --- |
| `POST` | `/atendimento/{id}/diagnostico` | resultado/observação conforme `DiagnosticoInput` |
| `POST` | `/atendimento/{id}/manutencao` | dados definidos em `ManutencaoInput` |
| `POST` | `/atendimento/{id}/inviabilidade` | justificativa/dados de inviabilidade |
| `PATCH` | `/atendimento/{id}/inviabilidade/aprovar` | aprovação da inviabilidade |
| `POST` | `/atendimento/{id}/devolucao` | modo e dados de devolução |
| `PATCH` | `/atendimento/{id}/devolucao/confirmar` | confirmação da devolução |

Os valores de resultado de diagnóstico e modo de devolução aceitos pelo cliente estão tipados em `technical.contracts.ts`.

## Orçamentos e pagamentos

| Método | Caminho | Uso |
| --- | --- | --- |
| `GET` | `/atendimento/{id}/orcamentos` | paginação por `pageSize` e cursor `beforeId` |
| `POST` | `/atendimento/{id}/orcamentos` | criação de orçamento |
| `PATCH` | `/orcamentos/{id}/publicar` | publicação |
| `PATCH` | `/orcamentos/{id}/aprovar` | aprovação |
| `PATCH` | `/orcamentos/{id}/recusar` | recusa com motivo |
| `PATCH` | `/orcamentos/{id}/cancelar` | cancelamento |
| `GET` | `/pagamentos/{id}` | consulta de cobrança |
| `POST` | `/pagamentos/{id}/sandbox/confirmar` | simulação de confirmação |
| `POST` | `/pagamentos/{id}/sandbox/expirar` | simulação de expiração |
| `POST` | `/pagamentos/{id}/sandbox/falhar` | simulação de falha |
| `POST` | `/pagamentos/{id}/cancelar` | cancelamento de cobrança |
| `POST` | `/pagamentos/orcamentos/{orcamentoId}/reemissao` | reemissão associada ao orçamento |

A listagem de orçamentos percorre páginas de até 100 registros enquanto o contrato indicar continuação.

## Garantias, ofertas e sinistros

| Método | Caminho | Uso |
| --- | --- | --- |
| `GET` | `/garantias/atendimento/{id}` | garantia vinculada ao atendimento |
| `GET` | `/atendimento/{id}/garantias/ofertas` | ofertas do atendimento, paginadas |
| `GET` | `/garantias/ofertas` | busca/listagem de ofertas |
| `POST` | `/atendimento/{id}/garantias/ofertas` | criação de oferta validada pelo contrato local |
| `PATCH` | `/garantias/ofertas/{id}/aceitar` | aceitação de oferta |
| `PATCH` | `/garantias/ofertas/{id}/cancelar` | cancelamento de oferta |
| `POST` | `/admin/garantias/atendimento/{id}/cortesia` | concessão de cortesia |
| `GET` | `/garantias/{seguroId}/sinistros` | sinistros de uma garantia, paginados |
| `POST` | `/garantias/{seguroId}/sinistros` | abertura de sinistro |
| `GET` | `/garantias/sinistros/{id}` | detalhe de sinistro |
| `PATCH` | `/garantias/sinistros/{id}` | atualização de estado/justificativa |
| `GET` | `/garantias` | busca administrativa de garantias |
| `GET` | `/garantias/sinistros` | busca administrativa de sinistros |

As buscas administrativas usam páginas de até 100 registros e podem enviar filtros de texto, status, plano ou usuário conforme o método chamado. O termo de busca é limitado pelo cliente antes de compor a query.

`buildWarrantyOfferPayload()` exige `validadeDias` inteiro entre 1 e 30, `valorCentavos` inteiro positivo e normaliza observação vazia para `null`. `buildCourtesyPayload()` aplica normalização equivalente à observação de cortesia.

## Administração de usuários e técnicos

### Usuários

- `GET /admin/users` com filtros `cargo`, `status`, `search`, `cursor` e `size`.
- `GET /admin/users/{id}`.
- `PATCH /admin/users/{id}` para dados editáveis.
- `PATCH /admin/users/{id}/role` com novo cargo, motivo e confirmação explícita de promoção administrativa quando fornecida pela interface.
- `POST /admin/users/{id}/enable` e `POST /admin/users/{id}/disable` com motivo.
- `POST /admin/users/{id}/revoke-sessions`.
- `POST /admin/users/{id}/reset-credentials`.
- `GET /admin/users/{id}/sessions` com cursor, tamanho e filtro de ativas.
- `GET /admin/users/{id}/audit` com cursor e tamanho.

### Técnicos

- `GET /admin/technicians` com `status`, `search`, `cursor` e `size`.
- `GET /admin/technicians/{id}`.
- `POST /admin/technicians`.
- `PATCH /admin/technicians/{id}`.
- `POST /admin/technicians/{id}/regenerate-credentials`.
- `POST /admin/technicians/{id}/revoke-credentials`.
- `POST /admin/technicians/{id}/enable` e `POST /admin/technicians/{id}/disable`.
- `POST /admin/technicians/{id}/revoke-sessions`.
- `POST /admin/technicians/promote/{userId}`.

O service normaliza páginas cursor para oferecer uma forma estável aos widgets mesmo quando campos opcionais da resposta estão ausentes.

## Documentos legais e preferências locais

O frontend não chama endpoints de catálogo de cookies, consulta de políticas, aceite ou execução de retenção. Os documentos são arquivos estáticos em `/legal/`. A escolha de persistência de preferências e o tema/contraste/densidade/movimento são armazenados no próprio navegador (`localStorage` ou `sessionStorage`).

## Paginação

Há duas estratégias concretas no cliente. Listagens administrativas e de atendimentos usam cursor textual associado a `quantidade`/`size`. Orçamentos, ofertas e sinistros usam páginas baseadas em identificador com `beforeId` e `pageSize`. Services que precisam de uma coleção completa percorrem as páginas sequencialmente até o contrato indicar ausência de continuação.

## Erros e conflitos

`ApiHttpError` expõe `status` e `payload`. Os componentes reconhecem status 401, 404 e 409 por helpers do cliente. Em fluxos contextuais, um 409 pode disparar recarga de dados e do mapa de ações para refletir o estado mais recente do recurso antes de apresentar o erro ao usuário.
