# Segurança do WIZEN Frontend

## Fronteira de responsabilidade

A segurança observável nesta base está concentrada no comportamento do cliente web: transporte de credenciais, CSRF, validação de navegação, consulta de permissões, visibilidade condicional, escolha local de persistência de preferências e tratamento de erros. A base não contém o servidor que autentica, autoriza ou persiste dados; portanto, não permite afirmar como essas garantias são implementadas fora do navegador.

Controles de interface não substituem autorização no serviço externo. O frontend usa decisões retornadas pelos contratos de permissão e ações contextuais para não oferecer operações incompatíveis com a sessão ou com o estado do recurso.

## Sessão e credenciais

`apiClient.ts` usa `credentials: "include"`, permitindo que cookies aplicáveis ao serviço acompanhem as requisições conforme as políticas do navegador. O código de produção não armazena senha nem bearer token em `localStorage` ou `sessionStorage`.

`auth.service.ts` aceita a indicação de transporte no resultado de autenticação. Quando o transporte informado é `COOKIE`, o token CSRF recebido pode atualizar o cache do cliente. Quando o transporte é `BEARER`, o cache CSRF é descartado; o service não implementa persistência local de token bearer.

Logout limpa o token CSRF em memória no bloco `finally`, mesmo que a requisição remota termine com erro. Redefinição de senha também reinicia o estado CSRF após conclusão do fluxo.

## Proteção CSRF no cliente

Métodos `POST`, `PUT`, `PATCH` e `DELETE` são classificados como mutáveis. Antes de uma operação mutável, `apiClient.ts` obtém o token por `/auth/csrf`, deduplica solicitações simultâneas por uma promise compartilhada e envia `X-CSRF-Token`.

Os caminhos de login, cadastro, logout e recuperação/redefinição de senha presentes na lista de isenção do cliente não exigem aquisição prévia do token por essa lógica. Essa lista representa a política implementada no frontend; a política do servidor externo não é definida por este repositório.

Quando um 403 contém mensagem reconhecida como relacionada a CSRF, o token local é invalidado e a requisição é repetida uma vez após nova aquisição. Outros 403 não recebem retry automático.

## Autorização por ação

`PermissionProvider` não deriva autorização do cargo. O provider consulta `/permissions/check?action=...`, aceita autorização somente quando `action_valid` e `action_allowed` são `true`, e armazena a decisão apenas em memória. Promises em andamento são agrupadas por nome da ação para evitar corridas e tráfego duplicado.

`usePermissions` trata ausência, carregamento e erro como estados distintos. `HomePanel` exibe aviso quando existem falhas de verificação e mantém ações dependentes ocultas até nova validação. O catálogo em `permission.types.ts` centraliza os identificadores usados pelos componentes, reduzindo strings de ação dispersas.

## Ações contextuais

Algumas permissões gerais precisam ser compatíveis com o estado corrente do recurso. O frontend consulta mapas de ações para atendimento, garantia, sinistro e pagamento e exige `allowed === true` antes de habilitar operações contextuais. Conflitos HTTP 409 em componentes financeiros ou de garantia provocam atualização do mapa e dos dados, evitando manter decisões visuais claramente obsoletas após uma disputa de estado.

## Navegação e redirecionamentos

`src/shared/auth/navigation.ts` valida destinos de retorno usados pelos fluxos de autenticação. O contrato aceita somente caminhos internos conhecidos/seguros pela lógica do módulo e impede que um parâmetro de retorno seja usado diretamente como URL externa.

## Preferências, consentimento e storage

O módulo de preferências usa a chave de consentimento reconhecida pelo frontend para decidir onde persistir tema, contraste, densidade e movimento. Com escolha local de persistência de preferências, o valor fica em `localStorage`; sem consentimento, fica em `sessionStorage`. A escolha local migra as preferências entre localStorage e sessionStorage; a decisão não é enviada ao backend.

Esse storage contém preferências de apresentação, não credenciais de autenticação. O evento customizado de mudança de consentimento e o evento `storage` sincronizam o estado entre componentes/abas quando aplicável.

## Dados públicos de configuração

Variáveis `VITE_*` podem ser incorporadas ao JavaScript entregue ao navegador. Elas devem conter somente configuração pública. O repositório usa essas variáveis para nome da aplicação/empresa, URL da API e metadados do local físico. Chaves privadas, senhas, tokens permanentes e credenciais de banco não pertencem a esse mecanismo.

## Uploads e downloads

Uploads de atendimento/anexos usam `FormData`; o cliente não define manualmente o boundary multipart. Downloads passam por `apiBlob()`, que mantém status e headers para que o chamador interprete `Content-Disposition`. O frontend não executa inspeção de conteúdo binário nem validação antivírus; qualquer garantia adicional desse tipo pertence a uma camada externa não presente nesta base.

## Tratamento de erros

Falhas HTTP são representadas por `ApiHttpError` e falhas de transporte por `ApiNetworkError`. Helpers por status evitam decisões baseadas somente em texto em parte dos fluxos. Existe, porém, acoplamento textual em `guarantee.service.ts`: uma falha cuja mensagem corresponda a “não encontrado” é convertida em lista vazia para a consulta de garantia do atendimento. Alterações de mensagem do serviço externo podem modificar esse comportamento.

## Superfície de desenvolvimento e scripts

`architecture_audit.py` procura chamadas diretas a `fetch` fora do cliente central, imports que violam boundaries e `console.log` em produção. `css_audit.py` verifica contratos de estilo, não segurança de aplicação.

Os utilitários `split_panel_css.py` e `rewrite_panel_style_imports.py` escrevem arquivos no repositório. Eles devem ser executados em ambiente controlado e revisados por diff; não são comandos de runtime da aplicação.

## Limitações observáveis

- Não há Content Security Policy configurada no código desta base.
- Não há implementação de servidor, portanto atributos de cookies, hashing de senha, políticas de sessão e validação de autorização no servidor não podem ser confirmados por este repositório.
- Não há mecanismo de armazenamento de segredo no frontend; qualquer valor `VITE_*` deve ser tratado como público.
- As verificações de permissão controlam comportamento da interface, mas a proteção efetiva de dados e operações depende do serviço HTTP externo compatível com os contratos consumidos.


## Documentos legais e armazenamento no navegador

Os avisos legais são páginas HTML estáticas em `public/legal/`. A escolha exibida pelo banner não é um consentimento remoto: é uma preferência local para persistir tema, contraste, densidade e movimento. Cookies de autenticação/CSRF são responsabilidade do backend; o frontend não oferece configuração de analytics nem chama endpoints de catálogo ou aceite de políticas nesta versão.
