# Referência do código do WIZEN Frontend

Este documento é a referência canônica arquivo por arquivo da base autoral e tecnicamente relevante. Dependências em `node_modules/`, cache npm em `wizen-npm-cache/` e saída gerada em `dist/` não recebem entradas individuais porque não constituem fonte autoral mantida pela aplicação.

Cada entrada descreve o papel atual do arquivo, seus contratos, dependências e efeitos observáveis. Quando um arquivo consome uma API externa, a descrição se limita ao contrato usado pelo cliente. Assets binários são catalogados por função e relação de consumo, sem interpretação do conteúdo interno além do que o próprio uso no código evidencia.

## Configuração e tooling

### `.env`

**Tipo:** `sem extensão`.  
**Responsabilidade:** Define valores públicos de configuração Vite usados pelo frontend no ambiente local desta base.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entradas e saídas determinadas pelo tooling ou consumidor correspondente.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Valores `VITE_*` são públicos no bundle e não devem conter segredos.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `.env.example`

**Tipo:** `example`.  
**Responsabilidade:** Documenta os nomes de variáveis Vite esperados pelo frontend sem constituir armazenamento seguro de segredos.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entradas e saídas determinadas pelo tooling ou consumidor correspondente.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `.gitignore`

**Tipo:** `sem extensão`.  
**Responsabilidade:** Define artefatos locais, dependências, builds, logs e arquivos de editor que não devem integrar o versionamento.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entradas e saídas determinadas pelo tooling ou consumidor correspondente.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `eslint.config.js`

**Tipo:** `js`.  
**Responsabilidade:** Configura a análise estática de JavaScript/TypeScript/React e ignora artefatos de build.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada/saída: valores internos consumidos por imports do módulo; não há export nomeado identificado.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `@eslint/js`, `globals`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `typescript-eslint`, `eslint`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `index.html`

**Tipo:** `html`.  
**Responsabilidade:** Define o shell HTML da SPA, o elemento raiz de montagem e o carregamento do entrypoint TypeScript.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: assets e módulo de bootstrap. Saída: documento HTML inicial com ponto de montagem da SPA.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `package-lock.json`

**Tipo:** `json`.  
**Responsabilidade:** Fixa a resolução exata da árvore de dependências npm usada por instalações reprodutíveis.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: tooling npm/TypeScript. Saída: configuração ou resolução de dependências consumida pelas ferramentas do projeto.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Deve permanecer coerente com `package.json`; edições manuais da resolução de dependências não são o fluxo normal de manutenção.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `package.json`

**Tipo:** `json`.  
**Responsabilidade:** Declara metadados, scripts e dependências de execução/desenvolvimento do frontend.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: tooling npm/TypeScript. Saída: configuração ou resolução de dependências consumida pelas ferramentas do projeto.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `tsconfig.app.json`

**Tipo:** `json`.  
**Responsabilidade:** Define as regras de compilação e typecheck do código da aplicação React.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: tooling npm/TypeScript. Saída: configuração ou resolução de dependências consumida pelas ferramentas do projeto.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `tsconfig.json`

**Tipo:** `json`.  
**Responsabilidade:** Agrega as configurações TypeScript usadas pela aplicação e pela configuração do bundler.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: tooling npm/TypeScript. Saída: configuração ou resolução de dependências consumida pelas ferramentas do projeto.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `tsconfig.node.json`

**Tipo:** `json`.  
**Responsabilidade:** Define as regras TypeScript aplicadas aos arquivos executados no contexto Node, incluindo a configuração do Vite.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: tooling npm/TypeScript. Saída: configuração ou resolução de dependências consumida pelas ferramentas do projeto.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `vite.config.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Configura o bundler Vite, o servidor de desenvolvimento e o proxy /api para o serviço HTTP externo.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada/saída: valores internos consumidos por imports do módulo; não há export nomeado identificado.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `@vitejs/plugin-react`, `vite`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** O proxy `/api` reescreve o prefixo antes de encaminhar ao target configurado.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

## Bootstrap e roteamento

### `src/app/AppProviders.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Compõe os providers globais de preferências e notificações utilizados pela árvore React.  
**Símbolos/contratos principais:** `AppProviders`  
**Entradas e saídas:** Entrada: props e estado/contextos React. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/components/toast/Toast.tsx`, `src/preferences/index.ts` Dependências externas relevantes: `react`.  
**Consumidores:** `src/main.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/app/router.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Define as rotas públicas e autenticadas da SPA e associa o boundary de erro às rotas principais.  
**Símbolos/contratos principais:** `appRouter`  
**Entradas e saídas:** Entrada: props e estado/contextos React. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/pages/auth/AuthPage.tsx`, `src/pages/home/HomePage.tsx`, `src/pages/painel/homePanel.tsx`, `src/router/RouteErrorBoundary.tsx` Dependências externas relevantes: `react-router-dom`.  
**Consumidores:** `src/main.tsx`  
**Efeitos colaterais:** navegação de rota.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/main.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Inicializa a aplicação React, aplica preferências antes da montagem visual e conecta os providers globais ao roteador.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: props e estado/contextos React. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/index.css`, `src/app/AppProviders.tsx`, `src/app/router.tsx`, `src/preferences/preferences.ts` Dependências externas relevantes: `react`, `react-dom`, `react-router-dom`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** alteração/leitura do DOM.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/router/RouteErrorBoundary.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Renderiza a recuperação visual de erros de rota e oferece retorno seguro para pontos conhecidos da aplicação.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); `RouteErrorBoundary`  
**Entradas e saídas:** Entrada: props e estado/contextos React. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/design-system/index.ts`, `src/router/routeErrorBoundary.module.css` Dependências externas relevantes: `react-router-dom`.  
**Consumidores:** `src/app/router.tsx`  
**Efeitos colaterais:** listeners/eventos do navegador, saída de console.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/router/app-router.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste automatizado o contrato e as invariantes observáveis associados a app router.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/router/routeErrorBoundary.module.css`

**Tipo:** `css`.  
**Responsabilidade:** Define estilos CSS Module de propriedade de route Error Boundary, mantendo escopo local para a composição visual correspondente.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: seletores/classes/tokens consumidos pelo CSS ou por componentes. Saída: regras de apresentação aplicadas pelo navegador.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** `src/router/RouteErrorBoundary.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Escopo de classes local ao módulo CSS; consumidores importam o objeto de classes gerado pelo bundler.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

## Componentes compartilhados

### `src/components/Header.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente compartilhado Header e o comportamento de interface associado a Header.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); `Header`  
**Entradas e saídas:** Entrada: props e estado/contextos React. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/design-system/index.ts`, `src/assets/logowpp.png`, `None`, `src/components/header.module.css` Dependências externas relevantes: `react`, `react-router-dom`.  
**Consumidores:** `src/pages/auth/AuthPage.tsx`, `src/pages/form/widgets/FormShell.tsx`, `src/pages/home/HomePage.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/components/footer.module.css`

**Tipo:** `css`.  
**Responsabilidade:** Define estilos CSS Module de propriedade de footer, mantendo escopo local para a composição visual correspondente.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: seletores/classes/tokens consumidos pelo CSS ou por componentes. Saída: regras de apresentação aplicadas pelo navegador.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** `src/components/footer.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Escopo de classes local ao módulo CSS; consumidores importam o objeto de classes gerado pelo bundler.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/components/footer.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente compartilhado footer e o comportamento de interface associado a footer.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); `Footer`  
**Entradas e saídas:** Entrada: props e estado/contextos React. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/design-system/index.ts`, `src/components/privacy/.tsx`, `src/components/footer.module.css` Dependências externas relevantes: `react`.  
**Consumidores:** `src/pages/auth/AuthPage.tsx`, `src/pages/home/HomePage.tsx`  
**Efeitos colaterais:** listeners/eventos do navegador.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/components/header.module.css`

**Tipo:** `css`.  
**Responsabilidade:** Define estilos CSS Module de propriedade de header, mantendo escopo local para a composição visual correspondente.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: seletores/classes/tokens consumidos pelo CSS ou por componentes. Saída: regras de apresentação aplicadas pelo navegador.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** `src/components/Header.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Escopo de classes local ao módulo CSS; consumidores importam o objeto de classes gerado pelo bundler.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/components/physical/PhysicalLocationNotice.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente compartilhado PhysicalLocationNotice e o comportamento de interface associado a Physical Location Notice.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); `PhysicalLocationNotice`  
**Entradas e saídas:** Entrada: props e estado/contextos React; props principais: `context`, `compact`, `className`. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/config/physicalLocation.ts`, `src/components/physical/physicalLocation.module.css`  
**Consumidores:** `src/pages/form/widgets/AtendimentoForm.tsx`, `src/pages/home/HomePage.tsx`, `src/pages/painel/widgets/AtendimentoTable.tsx`, `src/pages/painel/widgets/ClientOverview.tsx`, `src/pages/painel/widgets/GarantiasPanel.tsx`, `src/pages/painel/widgets/GuaranteeCard.tsx`, `src/pages/painel/widgets/ReportsPanel.tsx`, `src/pages/painel/widgets/RulesPanel.tsx`, `src/pages/painel/widgets/SummaryPanel.tsx`, `src/pages/painel/widgets/TechnicalFlowCards.tsx`, `src/pages/painel/widgets/ticket/TicketOverview.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/components/physical/physicalLocation.module.css`

**Tipo:** `css`.  
**Responsabilidade:** Define estilos CSS Module de propriedade de physical Location, mantendo escopo local para a composição visual correspondente.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: seletores/classes/tokens consumidos pelo CSS ou por componentes. Saída: regras de apresentação aplicadas pelo navegador.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** `src/components/physical/PhysicalLocationNotice.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Escopo de classes local ao módulo CSS; consumidores importam o objeto de classes gerado pelo bundler.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/components/privacy/CookieBanner.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente compartilhado CookieBanner e o comportamento de interface associado a Cookie Banner.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); `CookieBanner`  
**Entradas e saídas:** Entrada: props e estado/contextos React. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/design-system/index.ts`, `src/services/apiClient.ts`, `None`, `src/components/privacy/privacy.module.css` Dependências externas relevantes: `react`.  
**Consumidores:** `src/pages/auth/AuthPage.tsx`, `src/pages/home/HomePage.tsx`, `src/pages/painel/homePanel.tsx`  
**Efeitos colaterais:** persistência em localStorage, listeners/eventos do navegador.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Persiste somente os dados explicitamente manipulados pelo módulo no storage do navegador.  
**Persistência:** Usa storage do navegador conforme descrito nos efeitos e contratos do módulo.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/components/privacy/privacy.module.css`

**Tipo:** `css`.  
**Responsabilidade:** Define estilos CSS Module de propriedade de privacy, mantendo escopo local para a composição visual correspondente.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: seletores/classes/tokens consumidos pelo CSS ou por componentes. Saída: regras de apresentação aplicadas pelo navegador.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** `src/components/privacy/CookieBanner.tsx`, `src/components/privacy/.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Escopo de classes local ao módulo CSS; consumidores importam o objeto de classes gerado pelo bundler.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/components/toast/Toast.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente compartilhado Toast e o comportamento de interface associado a Toast.  
**Símbolos/contratos principais:** `ToastProvider`  
**Entradas e saídas:** Entrada: props e estado/contextos React. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/design-system/index.ts`, `src/components/toast/toast.module.css` Dependências externas relevantes: `react-dom`.  
**Consumidores:** `src/app/AppProviders.tsx`  
**Efeitos colaterais:** alteração/leitura do DOM, listeners/eventos do navegador, temporizadores.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/components/toast/toast-context.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente compartilhado toast-context e o comportamento de interface associado a toast context.  
**Símbolos/contratos principais:** `DEFAULT_DURATION`, `DEFAULT_TITLES`, `EXIT_DURATION`, `ToastContext`, `ToastContextData`, `ToastData`, `ToastOptions`, `ToastType`, `generateId`  
**Entradas e saídas:** Entrada: props e estado/contextos React. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `react`.  
**Consumidores:** `src/components/toast/use-toast.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/components/toast/toast.module.css`

**Tipo:** `css`.  
**Responsabilidade:** Define estilos CSS Module de propriedade de toast, mantendo escopo local para a composição visual correspondente.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: seletores/classes/tokens consumidos pelo CSS ou por componentes. Saída: regras de apresentação aplicadas pelo navegador.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** `src/components/toast/Toast.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Escopo de classes local ao módulo CSS; consumidores importam o objeto de classes gerado pelo bundler.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/components/toast/use-toast.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente compartilhado use-toast e o comportamento de interface associado a use toast.  
**Símbolos/contratos principais:** `useToast`  
**Entradas e saídas:** Entrada: props e estado/contextos React. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/components/toast/toast-context.tsx` Dependências externas relevantes: `react`.  
**Consumidores:** `src/pages/auth/ForgotPasswordPage.tsx`, `src/pages/auth/LoginPage.tsx`, `src/pages/auth/RegisterPage.tsx`, `src/pages/auth/ResetPasswordPage.tsx`, `src/pages/form/FormPage.tsx`, `src/pages/form/hooks/useFormSession.ts`, `src/pages/painel/widgets/NewAtendimentoPanel.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

## Design system

### `src/design-system/consumer-boundary.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste automatizado o contrato e as invariantes observáveis associados a consumer boundary.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:path`, `node:test`, `node:url`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/design-system/design-system.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste de contrato a estrutura de estilos, layout ou design associada a design system, evitando regressões observáveis na base de código.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:test`, `node:url`, `node:path`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/design-system/index.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Define contratos, funções ou utilidades TypeScript associados a index.  
**Símbolos/contratos principais:** `Badge`, `Button`, `Card`, `CheckboxField`, `ConfirmDialog`, `Drawer`, `EmailField`, `FileField`, `Heading`, `IconButton`, `MinorTitle`, `Modal`, `Notice`, `PageTitle`, `PasswordField`, `SearchField`, `SectionTitle`, `SelectField`, `SeverityBadge`, `Skeleton`, `Spinner`, `SubsectionTitle`, `Surface`, `Text`, `TextField`, `TextareaField`, `WizenDialog`, `useInsideModal`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `Badge`, `Button`, `Card`, `CheckboxField`, `ConfirmDialog`, `Drawer`, `EmailField`, `FileField`, `Heading`, `IconButton`, `MinorTitle`, `Modal`, `Notice`, `PageTitle`, `PasswordField`, `SearchField`, `SectionTitle`, `SelectField` e outros símbolos.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** `src/components/Header.tsx`, `src/components/footer.tsx`, `src/components/privacy/CookieBanner.tsx`, `src/components/privacy/.tsx`, `src/components/toast/Toast.tsx`, `src/pages/auth/AuthPage.tsx`, `src/pages/auth/ForgotPasswordPage.tsx`, `src/pages/auth/LoginPage.tsx`, `src/pages/auth/PasswordChangePage.tsx`, `src/pages/auth/RegisterPage.tsx`, `src/pages/auth/ResetPasswordPage.tsx`, `src/pages/form/widgets/AtendimentoForm.tsx`, `src/pages/form/widgets/AttachmentsSection.tsx`, `src/pages/form/widgets/DeviceSection.tsx`, `src/pages/form/widgets/FormActions.tsx`, `src/pages/form/widgets/PersonalInfoSection.tsx`, `src/pages/form/widgets/ProblemSection.tsx`, `src/pages/home/HomePage.tsx`, `src/pages/painel/homePanel.tsx`, `src/pages/painel/widgets/AccountPanel.tsx`, `src/pages/painel/widgets/AtendimentoStages.tsx`, `src/pages/painel/widgets/AtendimentoTable.tsx`, `src/pages/painel/widgets/ClientOverview.tsx`, `src/pages/painel/widgets/GarantiasPanel.tsx` e mais 28 consumidores  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/design-system/primitives/IconButton.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente React IconButton e coordena sua responsabilidade de interface no fluxo em que é consumido.  
**Símbolos/contratos principais:** `IconButton`  
**Entradas e saídas:** Entrada: props e estado/contextos React. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/design-system/primitives/iconButton.module.css` Dependências externas relevantes: `react`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/design-system/primitives/Primitives.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente React Primitives e coordena sua responsabilidade de interface no fluxo em que é consumido.  
**Símbolos/contratos principais:** `Badge`, `Card`, `Heading`, `PageTitle`, `SectionTitle`, `SeverityBadge`, `SeverityLevel`, `Skeleton`, `Spinner`, `Surface`, `Text`  
**Entradas e saídas:** Entrada: props e estado/contextos React. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/design-system/primitives/primitives.module.css` Dependências externas relevantes: `react`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/design-system/primitives/iconButton.module.css`

**Tipo:** `css`.  
**Responsabilidade:** Define estilos CSS Module de propriedade de icon Button, mantendo escopo local para a composição visual correspondente.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: seletores/classes/tokens consumidos pelo CSS ou por componentes. Saída: regras de apresentação aplicadas pelo navegador.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** `src/design-system/primitives/IconButton.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Escopo de classes local ao módulo CSS; consumidores importam o objeto de classes gerado pelo bundler.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/design-system/primitives/primitives.module.css`

**Tipo:** `css`.  
**Responsabilidade:** Define estilos CSS Module de propriedade de primitives, mantendo escopo local para a composição visual correspondente.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: seletores/classes/tokens consumidos pelo CSS ou por componentes. Saída: regras de apresentação aplicadas pelo navegador.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** `src/design-system/primitives/Primitives.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Escopo de classes local ao módulo CSS; consumidores importam o objeto de classes gerado pelo bundler.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/design-system/tokens/brand-surfaces.css`

**Tipo:** `css`.  
**Responsabilidade:** Define tokens CSS de brand surfaces consumidos pela fundação visual e pelos temas do design system.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: seletores/classes/tokens consumidos pelo CSS ou por componentes. Saída: regras de apresentação aplicadas pelo navegador.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Os nomes de tokens formam contrato compartilhado entre temas e consumidores; renomeações exigem rastrear usos de `var(...)`.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/design-system/tokens/compatibility.css`

**Tipo:** `css`.  
**Responsabilidade:** Define tokens CSS de compatibility consumidos pela fundação visual e pelos temas do design system.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: seletores/classes/tokens consumidos pelo CSS ou por componentes. Saída: regras de apresentação aplicadas pelo navegador.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Os nomes de tokens formam contrato compartilhado entre temas e consumidores; renomeações exigem rastrear usos de `var(...)`.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/design-system/tokens/dark.css`

**Tipo:** `css`.  
**Responsabilidade:** Define tokens CSS de dark consumidos pela fundação visual e pelos temas do design system.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: seletores/classes/tokens consumidos pelo CSS ou por componentes. Saída: regras de apresentação aplicadas pelo navegador.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Os nomes de tokens formam contrato compartilhado entre temas e consumidores; renomeações exigem rastrear usos de `var(...)`.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/design-system/tokens/foundation.css`

**Tipo:** `css`.  
**Responsabilidade:** Define tokens CSS de foundation consumidos pela fundação visual e pelos temas do design system.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: seletores/classes/tokens consumidos pelo CSS ou por componentes. Saída: regras de apresentação aplicadas pelo navegador.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Os nomes de tokens formam contrato compartilhado entre temas e consumidores; renomeações exigem rastrear usos de `var(...)`.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/design-system/tokens/light.css`

**Tipo:** `css`.  
**Responsabilidade:** Define tokens CSS de light consumidos pela fundação visual e pelos temas do design system.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: seletores/classes/tokens consumidos pelo CSS ou por componentes. Saída: regras de apresentação aplicadas pelo navegador.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Os nomes de tokens formam contrato compartilhado entre temas e consumidores; renomeações exigem rastrear usos de `var(...)`.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/design-system/tokens/semantic.css`

**Tipo:** `css`.  
**Responsabilidade:** Define tokens CSS de semantic consumidos pela fundação visual e pelos temas do design system.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: seletores/classes/tokens consumidos pelo CSS ou por componentes. Saída: regras de apresentação aplicadas pelo navegador.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Os nomes de tokens formam contrato compartilhado entre temas e consumidores; renomeações exigem rastrear usos de `var(...)`.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/design-system/tokens/severity.css`

**Tipo:** `css`.  
**Responsabilidade:** Define tokens CSS de severity consumidos pela fundação visual e pelos temas do design system.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: seletores/classes/tokens consumidos pelo CSS ou por componentes. Saída: regras de apresentação aplicadas pelo navegador.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Os nomes de tokens formam contrato compartilhado entre temas e consumidores; renomeações exigem rastrear usos de `var(...)`.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

## Autenticação

### `src/pages/auth/AuthPage.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Seleciona e coordena os fluxos de autenticação disponíveis na rota pública de acesso e recuperação de credenciais.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); `AuthManager`  
**Entradas e saídas:** Entrada: props e estado/contextos React. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/design-system/index.ts`, `src/components/privacy/CookieBanner.tsx`, `src/components/footer.tsx`, `src/components/Header.tsx`, `None`, `src/services/apiClient.ts`, `src/shared/auth/navigation.ts`, `src/pages/auth/ForgotPasswordPage.tsx`, `src/pages/auth/LoginPage.tsx`, `src/pages/auth/PasswordChangePage.tsx`, `src/pages/auth/RegisterPage.tsx`, `src/pages/auth/ResetPasswordPage.tsx`, `src/pages/auth/formulario.module.css` Dependências externas relevantes: `react`, `react-router-dom`.  
**Consumidores:** `src/app/router.tsx`  
**Efeitos colaterais:** navegação de rota.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Restringe destinos de redirecionamento a rotas internas aceitas.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/auth/ForgotPasswordPage.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa a etapa de autenticação ForgotPasswordPage, incluindo estado de formulário, validações e integração com o serviço de autenticação quando aplicável.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); `ForgotPasswordPage`  
**Entradas e saídas:** Entrada: props e estado/contextos React. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/design-system/index.ts`, `src/components/toast/use-toast.tsx`, `src/services/apiClient.ts`, `None`, `src/pages/auth/formulario.module.css` Dependências externas relevantes: `react`.  
**Consumidores:** `src/pages/auth/AuthPage.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/auth/LoginPage.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa a etapa de autenticação LoginPage, incluindo estado de formulário, validações e integração com o serviço de autenticação quando aplicável.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); `LoginPage`  
**Entradas e saídas:** Entrada: props e estado/contextos React; props principais: `onSwitchToRegister`, `onForgotPassword`, `onAuthenticated`. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/design-system/index.ts`, `src/components/toast/use-toast.tsx`, `src/services/apiClient.ts`, `None`, `src/pages/auth/formulario.module.css` Dependências externas relevantes: `react`.  
**Consumidores:** `src/pages/auth/AuthPage.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/auth/PasswordChangePage.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa a etapa de autenticação PasswordChangePage, incluindo estado de formulário, validações e integração com o serviço de autenticação quando aplicável.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); `PasswordChangePage`  
**Entradas e saídas:** Entrada: props e estado/contextos React. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/design-system/index.ts`, `src/services/apiClient.ts`, `None`, `src/pages/auth/formulario.module.css` Dependências externas relevantes: `react`.  
**Consumidores:** `src/pages/auth/AuthPage.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/auth/RegisterPage.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa a etapa de autenticação RegisterPage, incluindo estado de formulário, validações e integração com o serviço de autenticação quando aplicável.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); `RegisterPage`  
**Entradas e saídas:** Entrada: props e estado/contextos React. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/design-system/index.ts`, `src/components/toast/use-toast.tsx`, `src/services/apiClient.ts`, `None`, `src/pages/auth/formulario.module.css` Dependências externas relevantes: `react`.  
**Consumidores:** `src/pages/auth/AuthPage.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/auth/ResetPasswordPage.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa a etapa de autenticação ResetPasswordPage, incluindo estado de formulário, validações e integração com o serviço de autenticação quando aplicável.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); `ResetPasswordPage`  
**Entradas e saídas:** Entrada: props e estado/contextos React. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/design-system/index.ts`, `src/components/toast/use-toast.tsx`, `src/services/apiClient.ts`, `None`, `src/pages/auth/formulario.module.css` Dependências externas relevantes: `react`.  
**Consumidores:** `src/pages/auth/AuthPage.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/auth/auth-shell.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste automatizado o contrato e as invariantes observáveis associados a auth shell.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/pages/auth/formulario.module.css`

**Tipo:** `css`.  
**Responsabilidade:** Define estilos CSS Module de propriedade de formulario, mantendo escopo local para a composição visual correspondente.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: seletores/classes/tokens consumidos pelo CSS ou por componentes. Saída: regras de apresentação aplicadas pelo navegador.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** `src/pages/auth/AuthPage.tsx`, `src/pages/auth/ForgotPasswordPage.tsx`, `src/pages/auth/LoginPage.tsx`, `src/pages/auth/PasswordChangePage.tsx`, `src/pages/auth/RegisterPage.tsx`, `src/pages/auth/ResetPasswordPage.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Escopo de classes local ao módulo CSS; consumidores importam o objeto de classes gerado pelo bundler.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

## Formulário de atendimento

### `src/pages/form/AttachmentsSection.layout.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste de contrato a estrutura de estilos, layout ou design associada a Attachments Section.layout, evitando regressões observáveis na base de código.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/pages/form/FormPage.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Coordena sessão, estado, validação e envio do formulário de criação de atendimento.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); `FormPage`  
**Entradas e saídas:** Entrada: props e estado/contextos React. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/components/toast/use-toast.tsx`, `None`, `src/pages/form/hooks/useAtendimentoForm.ts`, `src/pages/form/hooks/useFormSession.ts`, `src/pages/form/widgets/AtendimentoForm.tsx`, `src/pages/form/widgets/FormLoading.tsx`, `src/pages/form/widgets/FormShell.tsx` Dependências externas relevantes: `react`, `react-router-dom`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData, navegação de rota.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/form/constants/formPage.constants.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Centraliza constantes e metadados estáveis usados pelo fluxo de form Page.  
**Símbolos/contratos principais:** `ACCEPT_ARQUIVOS`, `FORM_INICIAL`, `MAX_ARQUIVO_BYTES`, `MAX_TOTAL_ARQUIVOS_BYTES`, `ROTAS_FORM`, `TIPOS_APARELHO`, `TIPOS_MIME_ARQUIVO_PERMITIDOS`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `ACCEPT_ARQUIVOS`, `FORM_INICIAL`, `MAX_ARQUIVO_BYTES`, `MAX_TOTAL_ARQUIVOS_BYTES`, `ROTAS_FORM`, `TIPOS_APARELHO`, `TIPOS_MIME_ARQUIVO_PERMITIDOS`.  
**Dependências:** `None`  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/form/formPage.module.css`

**Tipo:** `css`.  
**Responsabilidade:** Define estilos CSS Module de propriedade de form Page, mantendo escopo local para a composição visual correspondente.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: seletores/classes/tokens consumidos pelo CSS ou por componentes. Saída: regras de apresentação aplicadas pelo navegador.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** `src/pages/form/widgets/AtendimentoForm.tsx`, `src/pages/form/widgets/AttachmentsSection.tsx`, `src/pages/form/widgets/DeviceSection.tsx`, `src/pages/form/widgets/FormActions.tsx`, `src/pages/form/widgets/FormLoading.tsx`, `src/pages/form/widgets/FormShell.tsx`, `src/pages/form/widgets/PersonalInfoSection.tsx`, `src/pages/form/widgets/ProblemSection.tsx`  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Escopo de classes local ao módulo CSS; consumidores importam o objeto de classes gerado pelo bundler.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/form/hooks/useAtendimentoForm.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Implementa o hook useAtendimentoForm, encapsulando estado e ciclo de vida associados ao fluxo de Atendimento Form.  
**Símbolos/contratos principais:** `useAtendimentoForm`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `useAtendimentoForm`.  
**Dependências:** `None` Dependências externas relevantes: `react`.  
**Consumidores:** `src/pages/form/FormPage.tsx`, `src/pages/painel/widgets/NewAtendimentoPanel.tsx`  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/form/hooks/useFormSession.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Implementa o hook useFormSession, encapsulando estado e ciclo de vida associados ao fluxo de Form Session.  
**Símbolos/contratos principais:** `useFormSession`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `useFormSession`.  
**Dependências:** `src/components/toast/use-toast.tsx`, `None` Dependências externas relevantes: `react`, `react-router-dom`.  
**Consumidores:** `src/pages/form/FormPage.tsx`  
**Efeitos colaterais:** navegação de rota.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/form/services/atendimentoForm.service.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Encapsula a consulta da sessão e a criação multipart de atendimento usada pelo formulário de abertura.  
**Símbolos/contratos principais:** `AtendimentoApiError`, `criarAtendimento`, `obterPerfilSessao`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `AtendimentoApiError`, `criarAtendimento`, `obterPerfilSessao`.  
**Dependências:** `src/services/apiClient.ts`, `None`  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** requisições HTTP, processamento de arquivos/FormData.  
**Regras e invariantes:** Criação usa multipart com JSON em `atendimento` e arquivos em `arquivos`.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/form/types/formPage.types.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Declara os contratos de dados do formulário de atendimento e os tipos compartilhados entre hooks, widgets e serviço de envio.  
**Símbolos/contratos principais:** `AnexoCriado`, `AtendimentoCriado`, `CampoFormulario`, `CargoSessao`, `FormularioAtendimento`, `PerfilSessao`, `ResultadoSelecaoArquivos`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `AnexoCriado`, `AtendimentoCriado`, `CampoFormulario`, `CargoSessao`, `FormularioAtendimento`, `PerfilSessao`, `ResultadoSelecaoArquivos`.  
**Dependências:** `src/shared/domain/session.ts`, `src/shared/domain/atendimento.ts`, `src/shared/domain/owner.ts`  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/form/utils/formPage.utils.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Reúne funções utilitárias e normalizações usadas pelo domínio de form Page.  
**Símbolos/contratos principais:** `cpfValido`, `formatarBytes`, `formatarCpf`, `selecionarArquivosValidos`, `somenteDigitos`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `cpfValido`, `formatarBytes`, `formatarCpf`, `selecionarArquivosValidos`, `somenteDigitos`.  
**Dependências:** `None`  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/form/widgets/AtendimentoForm.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente de painel AtendimentoForm, responsável pela interface e interação do domínio Atendimento Form.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); `AtendimentoForm`  
**Entradas e saídas:** Entrada: props e estado/contextos React; props principais: `perfil`, `form`, `arquivos`, `enviando`, `embedded`, `onCampo`, `onSelecionarArquivos`, `onRemoverArquivo`, `onSubmit`, `onVoltar`. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/design-system/index.ts`, `src/components/physical/PhysicalLocationNotice.tsx`, `src/pages/form/widgets/AttachmentsSection.tsx`, `src/pages/form/widgets/DeviceSection.tsx`, `src/pages/form/widgets/FormActions.tsx`, `src/pages/form/widgets/PersonalInfoSection.tsx`, `src/pages/form/widgets/ProblemSection.tsx`, `src/pages/form/formPage.module.css` Dependências externas relevantes: `react`.  
**Consumidores:** `src/pages/form/FormPage.tsx`, `src/pages/painel/widgets/NewAtendimentoPanel.tsx`  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/form/widgets/AttachmentsSection.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente de painel AttachmentsSection, responsável pela interface e interação do domínio Attachments Section.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); `AttachmentsSection`  
**Entradas e saídas:** Entrada: props e estado/contextos React. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/design-system/index.ts`, `None`, `src/pages/form/formPage.module.css` Dependências externas relevantes: `react`.  
**Consumidores:** `src/pages/form/widgets/AtendimentoForm.tsx`  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/form/widgets/DeviceSection.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente de painel DeviceSection, responsável pela interface e interação do domínio Device Section.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); `DeviceSection`  
**Entradas e saídas:** Entrada: props e estado/contextos React; props principais: `form`. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/design-system/index.ts`, `None`, `src/pages/form/formPage.module.css`  
**Consumidores:** `src/pages/form/widgets/AtendimentoForm.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/form/widgets/FormActions.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente de painel FormActions, responsável pela interface e interação do domínio Form Actions.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); `FormActions`  
**Entradas e saídas:** Entrada: props e estado/contextos React; props principais: `enviando`, `onVoltar`. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/design-system/index.ts`, `src/pages/form/formPage.module.css`  
**Consumidores:** `src/pages/form/widgets/AtendimentoForm.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/form/widgets/FormLoading.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente de painel FormLoading, responsável pela interface e interação do domínio Form Loading.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); `FormLoading`  
**Entradas e saídas:** Entrada: props e estado/contextos React. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/pages/form/formPage.module.css`  
**Consumidores:** `src/pages/form/FormPage.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/form/widgets/FormShell.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente de painel FormShell, responsável pela interface e interação do domínio Form Shell.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); `FormShell`  
**Entradas e saídas:** Entrada: props e estado/contextos React; props principais: `children`. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/components/Header.tsx`, `src/pages/form/formPage.module.css` Dependências externas relevantes: `react`.  
**Consumidores:** `src/pages/form/FormPage.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/form/widgets/PersonalInfoSection.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente de painel PersonalInfoSection, responsável pela interface e interação do domínio Personal Info Section.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); `PersonalInfoSection`  
**Entradas e saídas:** Entrada: props e estado/contextos React; props principais: `form`. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/design-system/index.ts`, `None`, `src/pages/form/formPage.module.css`  
**Consumidores:** `src/pages/form/widgets/AtendimentoForm.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/form/widgets/ProblemSection.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente de painel ProblemSection, responsável pela interface e interação do domínio Problem Section.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); `ProblemSection`  
**Entradas e saídas:** Entrada: props e estado/contextos React; props principais: `form`. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/design-system/index.ts`, `None`, `src/pages/form/formPage.module.css`  
**Consumidores:** `src/pages/form/widgets/AtendimentoForm.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

## Landing page

### `src/pages/home/HomePage.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Renderiza a landing page, resolve o destino das chamadas para ação conforme o estado de autenticação e controla a interação do carrossel.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); `LandingPage`  
**Entradas e saídas:** Entrada: props e estado/contextos React. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/design-system/index.ts`, `src/components/privacy/CookieBanner.tsx`, `src/components/physical/PhysicalLocationNotice.tsx`, `src/components/footer.tsx`, `src/components/Header.tsx`, `None`, `src/shared/auth/navigation.ts`, `src/pages/home/home.module.css` Dependências externas relevantes: `react`, `react-router-dom`.  
**Consumidores:** `src/app/router.tsx`  
**Efeitos colaterais:** navegação de rota.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/home/home.module.css`

**Tipo:** `css`.  
**Responsabilidade:** Define estilos CSS Module de propriedade de home, mantendo escopo local para a composição visual correspondente.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: seletores/classes/tokens consumidos pelo CSS ou por componentes. Saída: regras de apresentação aplicadas pelo navegador.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** `src/pages/home/HomePage.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Escopo de classes local ao módulo CSS; consumidores importam o objeto de classes gerado pelo bundler.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/home/landing-redesign.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste automatizado o contrato e as invariantes observáveis associados a landing redesign.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

## Painel autenticado

### `src/pages/painel/constants/homePanel.constants.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Centraliza constantes e metadados estáveis usados pelo fluxo de home Panel.  
**Símbolos/contratos principais:** `ESTADOS_ATENDIMENTO`, `ESTADOS_TERMINAIS`, `FLUXO_PRINCIPAL`, `GRAVIDADES`, `NAV_ITEMS`, `NAV_PERMISSION_NAMES`, `NavItem`, `TERMINAIS`, `navVisivel`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `ESTADOS_ATENDIMENTO`, `ESTADOS_TERMINAIS`, `FLUXO_PRINCIPAL`, `GRAVIDADES`, `NAV_ITEMS`, `NAV_PERMISSION_NAMES`, `NavItem`, `TERMINAIS`, `navVisivel`.  
**Dependências:** `None`  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Condiciona comportamento/visibilidade por permissões consultadas em tempo de execução.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/homePanel.module.css`

**Tipo:** `css`.  
**Responsabilidade:** Define estilos CSS Module de propriedade de home Panel, mantendo escopo local para a composição visual correspondente.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: seletores/classes/tokens consumidos pelo CSS ou por componentes. Saída: regras de apresentação aplicadas pelo navegador.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** `src/pages/painel/homePanel.tsx`, `src/pages/painel/widgets/PanelTabs.tsx`, `src/pages/painel/widgets/Sidebar.tsx`, `src/pages/painel/widgets/Topbar.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Escopo de classes local ao módulo CSS; consumidores importam o objeto de classes gerado pelo bundler.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** A folha possui volume elevado de regras; ownership e tokens devem ser preservados para evitar vazamento de estilos.

### `src/pages/painel/homePanel.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Coordena autenticação do painel, permissões por ação, navegação entre seções, listagem de atendimentos e composição dos widgets funcionais.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); `HomePanel`  
**Entradas e saídas:** Entrada: props e estado/contextos React. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/design-system/index.ts`, `src/components/privacy/CookieBanner.tsx`, `src/pages/painel/hooks/useAtendimentoDetalhe.ts`, `src/pages/painel/hooks/useAtendimentos.ts`, `src/pages/painel/hooks/usePainelAuth.ts`, `src/pages/painel/hooks/usePanelEntryRefresh.ts`, `src/pages/painel/permissions/PermissionProvider.tsx`, `src/pages/painel/permissions/usePermissions.ts`, `None`, `src/pages/painel/widgets/AccountPanel.tsx`, `src/pages/painel/widgets/AtendimentoTable.tsx`, `src/pages/painel/widgets/ClientOverview.tsx`, `src/pages/painel/widgets/GarantiasPanel.tsx`, `src/pages/painel/widgets/LoadingPanel.tsx`, `src/pages/painel/widgets/NewAtendimentoPanel.tsx`, `src/pages/painel/widgets/PageHeader.tsx`, `src/pages/painel/widgets/PanelTabs.tsx`, `src/pages/painel/widgets/PeopleManagementPanel.tsx`, `src/pages/painel/widgets/.tsx`, `src/pages/painel/widgets/ReportsPanel.tsx`, `src/pages/painel/widgets/RulesPanel.tsx`, `src/pages/painel/widgets/Sidebar.tsx`, `src/pages/painel/widgets/SummaryPanel.tsx`, `src/pages/painel/widgets/TicketPanel.tsx` e mais 3 módulos internos Dependências externas relevantes: `react`, `react-router-dom`.  
**Consumidores:** `src/app/router.tsx`  
**Efeitos colaterais:** navegação de rota.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Condiciona comportamento/visibilidade por permissões consultadas em tempo de execução.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/hooks/contextualActionsState.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste automatizado o contrato e as invariantes observáveis associados a contextual Actions State.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/pages/painel/hooks/contextualActionsState.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Define contratos, funções ou utilidades TypeScript associados a contextual Actions State.  
**Símbolos/contratos principais:** `ContextualActionsEvent`, `ContextualActionsState`, `actionAllowed`, `contextualActionsInitialState`, `contextualActionsReducer`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `ContextualActionsEvent`, `ContextualActionsState`, `actionAllowed`, `contextualActionsInitialState`, `contextualActionsReducer`.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/hooks/useAtendimentoAnexos.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Implementa o hook useAtendimentoAnexos, encapsulando estado e ciclo de vida associados ao fluxo de Atendimento Anexos.  
**Símbolos/contratos principais:** `useAtendimentoAnexos`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `useAtendimentoAnexos`.  
**Dependências:** `None` Dependências externas relevantes: `react`.  
**Consumidores:** `src/pages/painel/widgets/AttachmentsPanel.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/hooks/useAtendimentoDetalhe.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Implementa o hook useAtendimentoDetalhe, encapsulando estado e ciclo de vida associados ao fluxo de Atendimento Detalhe.  
**Símbolos/contratos principais:** `useAtendimentoDetalhe`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `useAtendimentoDetalhe`.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `react`.  
**Consumidores:** `src/pages/painel/homePanel.tsx`, `src/pages/painel/widgets/TicketPanel.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/hooks/useAtendimentos.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Implementa o hook useAtendimentos, encapsulando estado e ciclo de vida associados ao fluxo de Atendimentos.  
**Símbolos/contratos principais:** `useAtendimentos`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `useAtendimentos`.  
**Dependências:** `None` Dependências externas relevantes: `react`.  
**Consumidores:** `src/pages/painel/homePanel.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/hooks/useContextualActions.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Implementa o hook useContextualActions, encapsulando estado e ciclo de vida associados ao fluxo de Contextual Actions.  
**Símbolos/contratos principais:** `useContextualActions`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `useContextualActions`.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `react`.  
**Consumidores:** `src/pages/painel/widgets/FinancialCard.tsx`, `src/pages/painel/widgets/TicketPanel.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/hooks/useHybridSearch.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste automatizado o contrato e as invariantes observáveis associados a use Hybrid Search.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** temporizadores, processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/pages/painel/hooks/useHybridSearch.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Implementa o hook useHybridSearch, encapsulando estado e ciclo de vida associados ao fluxo de Hybrid Search.  
**Símbolos/contratos principais:** `useHybridSearch`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `useHybridSearch`.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `react`.  
**Consumidores:** `src/pages/painel/widgets/GarantiasPanel.tsx`  
**Efeitos colaterais:** listeners/eventos do navegador, temporizadores.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/hooks/usePainelAuth.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Implementa o hook usePainelAuth, encapsulando estado e ciclo de vida associados ao fluxo de Painel Auth.  
**Símbolos/contratos principais:** `usePainelAuth`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `usePainelAuth`.  
**Dependências:** `None` Dependências externas relevantes: `react`, `react-router-dom`.  
**Consumidores:** `src/pages/painel/homePanel.tsx`  
**Efeitos colaterais:** navegação de rota.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/hooks/usePanelEntryRefresh.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste automatizado o contrato e as invariantes observáveis associados a use Panel Entry Refresh.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/pages/painel/hooks/usePanelEntryRefresh.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Implementa o hook usePanelEntryRefresh, encapsulando estado e ciclo de vida associados ao fluxo de Panel Entry Refresh.  
**Símbolos/contratos principais:** `usePanelEntryRefresh`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `usePanelEntryRefresh`.  
**Dependências:** `None` Dependências externas relevantes: `react`.  
**Consumidores:** `src/pages/painel/homePanel.tsx`  
**Efeitos colaterais:** alteração/leitura do DOM, listeners/eventos do navegador.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/permissions/PermissionGate.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Controla renderização condicional a partir do resultado de uma permissão solicitada ao provider.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); `PermissionGate`  
**Entradas e saídas:** Entrada: props e estado/contextos React; props principais: `permission`, `children`, `fallback`. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/pages/painel/permissions/usePermissions.ts`, `None` Dependências externas relevantes: `react`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Condiciona comportamento/visibilidade por permissões consultadas em tempo de execução.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/permissions/PermissionProvider.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Gerencia o cache em memória e a deduplicação de verificações de permissões durante a sessão visual do painel.  
**Símbolos/contratos principais:** `PermissionProvider`  
**Entradas e saídas:** Entrada: props e estado/contextos React. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `None`, `src/pages/painel/permissions/permissionContextValue.ts` Dependências externas relevantes: `react`.  
**Consumidores:** `src/pages/painel/homePanel.tsx`  
**Efeitos colaterais:** persistência em localStorage, persistência em sessionStorage.  
**Regras e invariantes:** Decisões de permissão permanecem em memória e requests simultâneos da mesma ação compartilham a mesma promise em andamento.  
**Segurança e permissões:** Condiciona comportamento/visibilidade por permissões consultadas em tempo de execução; persiste somente os dados explicitamente manipulados pelo módulo no storage do navegador.  
**Persistência:** Usa storage do navegador conforme descrito nos efeitos e contratos do módulo.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/permissions/permission.types.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Declara o catálogo de nomes de permissões e os estados usados pelas verificações de autorização do painel.  
**Símbolos/contratos principais:** `EstadoPermissao`, `PERMISSOES`, `PermissaoNome`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `EstadoPermissao`, `PERMISSOES`, `PermissaoNome`.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/permissions/permissionContextValue.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Define o contrato e a instância do contexto que compartilha verificações de permissão.  
**Símbolos/contratos principais:** `PermissionContext`, `PermissionContextValue`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `PermissionContext`, `PermissionContextValue`.  
**Dependências:** `None` Dependências externas relevantes: `react`.  
**Consumidores:** `src/pages/painel/permissions/PermissionProvider.tsx`, `src/pages/painel/permissions/usePermissions.ts`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/permissions/permissionExports.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste automatizado o contrato e as invariantes observáveis associados a permission Exports.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Condiciona comportamento/visibilidade por permissões consultadas em tempo de execução; envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/pages/painel/permissions/usePermissions.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Orquestra a verificação de um conjunto de permissões e expõe estados de prontidão, erro e consulta aos componentes.  
**Símbolos/contratos principais:** `usePermissions`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `usePermissions`.  
**Dependências:** `src/pages/painel/permissions/permissionContextValue.ts`, `None` Dependências externas relevantes: `react`.  
**Consumidores:** `src/pages/painel/homePanel.tsx`, `src/pages/painel/permissions/PermissionGate.tsx`, `src/pages/painel/widgets/AttachmentsPanel.tsx`, `src/pages/painel/widgets/ClientOverview.tsx`, `src/pages/painel/widgets/FinancialCard.tsx`, `src/pages/painel/widgets/GarantiasPanel.tsx`, `src/pages/painel/widgets/GuaranteeCard.tsx`, `src/pages/painel/widgets/NewAtendimentoPanel.tsx`, `src/pages/painel/widgets/PeopleManagementPanel.tsx`, `src/pages/painel/widgets/.tsx`, `src/pages/painel/widgets/TechnicalFlowCards.tsx`, `src/pages/painel/widgets/TicketPanel.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Condiciona comportamento/visibilidade por permissões consultadas em tempo de execução.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/services/action-availability.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste automatizado o contrato e as invariantes observáveis associados a action availability.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/pages/painel/services/action-availability.contract.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Define caminhos e tipos do contrato de disponibilidade contextual de ações usado pelos componentes do painel.  
**Símbolos/contratos principais:** `atendimentoActionsPath`, `garantiaActionsPath`, `pagamentoActionsPath`, `sinistroActionsPath`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `atendimentoActionsPath`, `garantiaActionsPath`, `pagamentoActionsPath`, `sinistroActionsPath`.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/services/action-availability.service.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Consulta mapas de ações contextuais disponibilizados para recursos de atendimento, garantia, sinistro ou pagamento.  
**Símbolos/contratos principais:** `getAtendimentoActions`, `getGarantiaActions`, `getPagamentoActions`, `getSinistroActions`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `getAtendimentoActions`, `getGarantiaActions`, `getPagamentoActions`, `getSinistroActions`.  
**Dependências:** `src/services/apiClient.ts`, `None`  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** requisições HTTP.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/services/admin-api-ownership.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste automatizado o contrato e as invariantes observáveis associados a admin api ownership.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/pages/painel/services/admin.service.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Encapsula os contratos administrativos de usuários, técnicos, sessões, auditoria, credenciais e alterações de estado/cargo.  
**Símbolos/contratos principais:** `alterarCargo`, `atualizarTecnico`, `atualizarUsuario`, `criarTecnicoAdmin`, `definirContaAtiva`, `definirTecnicoAtivo`, `encerrarSessoesTecnico`, `encerrarSessoesUsuario`, `listarAuditoriaUsuario`, `listarSessoesUsuario`, `listarTecnicos`, `listarUsuarios`, `obterTecnico`, `obterUsuario`, `promoverParaTecnico`, `redefinirCredenciaisUsuario`, `regenerarCredencialTecnico`, `revogarCredencialTecnico`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `alterarCargo`, `atualizarTecnico`, `atualizarUsuario`, `criarTecnicoAdmin`, `definirContaAtiva`, `definirTecnicoAtivo`, `encerrarSessoesTecnico`, `encerrarSessoesUsuario`, `listarAuditoriaUsuario`, `listarSessoesUsuario`, `listarTecnicos`, `listarUsuarios`, `obterTecnico`, `obterUsuario`, `promoverParaTecnico`, `redefinirCredenciaisUsuario`, `regenerarCredencialTecnico`, `revogarCredencialTecnico`.  
**Dependências:** `src/services/apiClient.ts`  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** requisições HTTP.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/services/atendimento.service.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Encapsula leitura, paginação, histórico, anexos e mutações de gravidade/estado dos atendimentos consumidos pelo painel.  
**Símbolos/contratos principais:** `adicionarAnexos`, `alterarEstado`, `alterarGravidade`, `excluirAnexo`, `fazerLogout`, `listarAnexos`, `listarAtendimentos`, `obterArquivoAnexo`, `obterDetalhe`, `obterFila`, `obterHistorico`, `obterHistoricoCursor`, `obterPerfil`, `obterResumo`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `adicionarAnexos`, `alterarEstado`, `alterarGravidade`, `excluirAnexo`, `fazerLogout`, `listarAnexos`, `listarAtendimentos`, `obterArquivoAnexo`, `obterDetalhe`, `obterFila`, `obterHistorico`, `obterHistoricoCursor`, `obterPerfil`, `obterResumo`.  
**Dependências:** `src/services/apiClient.ts`, `None`  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** requisições HTTP, processamento de arquivos/FormData.  
**Regras e invariantes:** Uploads adicionais de anexos são sequenciais; a listagem normaliza campos de estado aceitos pelo contrato atual/legado.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/services/backend-contract-alignment.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste automatizado o contrato e as invariantes observáveis associados a backend contract alignment.  
**Símbolos/contratos principais:** `AuditOutcome`, `CredencialTecnico`, `OrigemGarantia`, `PaymentProviderName`  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/pages/painel/services/commercial.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste automatizado o contrato e as invariantes observáveis associados a commercial.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** `src/pages/painel/services/commercial.contract.ts` Dependências externas relevantes: `node:assert`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/pages/painel/services/commercial.contract.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Define contratos auxiliares e caminhos estáveis usados pelo fluxo comercial e de cobrança.  
**Símbolos/contratos principais:** `repairChargeReissuePath`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `repairChargeReissuePath`.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** `src/pages/painel/services/commercial.contract.test.ts`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/services/commercial.service.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Encapsula contratos de orçamento e cobrança, incluindo publicação, decisão, cancelamento, simulação sandbox e reemissão.  
**Símbolos/contratos principais:** `aprovarOrcamento`, `cancelarOrcamento`, `cancelarPagamento`, `confirmarPagamentoSandbox`, `criarOrcamento`, `expirarPagamentoSandbox`, `falharPagamentoSandbox`, `listarOrcamentos`, `obterPagamento`, `publicarOrcamento`, `recusarOrcamento`, `reemitirCobrancaReparo`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `aprovarOrcamento`, `cancelarOrcamento`, `cancelarPagamento`, `confirmarPagamentoSandbox`, `criarOrcamento`, `expirarPagamentoSandbox`, `falharPagamentoSandbox`, `listarOrcamentos`, `obterPagamento`, `publicarOrcamento`, `recusarOrcamento`, `reemitirCobrancaReparo`.  
**Dependências:** `src/services/apiClient.ts`, `None`  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** requisições HTTP.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/services/guarantee.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste automatizado o contrato e as invariantes observáveis associados a guarantee.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/pages/painel/services/guarantee.contract.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Valida e normaliza dados de oferta e cortesia de garantia antes de enviá-los pelo serviço HTTP.  
**Símbolos/contratos principais:** `CortesiaPayload`, `CourtesyInput`, `CriarOfertaPayload`, `WarrantyOfferInput`, `buildCourtesyPayload`, `buildWarrantyOfferPayload`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `CortesiaPayload`, `CourtesyInput`, `CriarOfertaPayload`, `WarrantyOfferInput`, `buildCourtesyPayload`, `buildWarrantyOfferPayload`.  
**Dependências:** `src/pages/painel/types/homePanel.types.ts`  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Oferta exige validade inteira de 1 a 30 dias e valor em centavos inteiro positivo; observação vazia é normalizada para `null`.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/services/guarantee.service.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Encapsula contratos de garantias, ofertas, cortesias e sinistros, incluindo buscas administrativas paginadas.  
**Símbolos/contratos principais:** `abrirSinistro`, `aceitarOferta`, `buscarGarantias`, `buscarOfertasGarantia`, `buscarSinistrosAdministrativos`, `cancelarOferta`, `concederCortesia`, `criarOferta`, `decidirSinistro`, `listarOfertas`, `listarOfertasVisiveis`, `listarSinistros`, `obterGarantiasAtendimento`, `obterSinistro`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `abrirSinistro`, `aceitarOferta`, `buscarGarantias`, `buscarOfertasGarantia`, `buscarSinistrosAdministrativos`, `cancelarOferta`, `concederCortesia`, `criarOferta`, `decidirSinistro`, `listarOfertas`, `listarOfertasVisiveis`, `listarSinistros`, `obterGarantiasAtendimento`, `obterSinistro`.  
**Dependências:** `src/services/apiClient.ts`, `None`  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** requisições HTTP.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** A conversão de “não encontrado” para lista vazia depende do texto da mensagem de erro; mudanças de mensagem no serviço externo podem alterar esse comportamento.

### `src/pages/painel/services/permission.service.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Consulta o contrato HTTP de autorização por ação e normaliza a decisão para uso pelo frontend.  
**Símbolos/contratos principais:** `PermissionCheckResponse`, `verificarPermissao`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `PermissionCheckResponse`, `verificarPermissao`.  
**Dependências:** `src/services/apiClient.ts`, `None`  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** requisições HTTP.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/services/technical-contracts.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste automatizado o contrato e as invariantes observáveis associados a technical contracts.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/pages/painel/services/technical.contracts.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Declara tipos de entrada, resultados e registros usados pelo fluxo técnico do atendimento.  
**Símbolos/contratos principais:** `DevolucaoDto`, `DevolucaoInput`, `DiagnosticoDto`, `DiagnosticoInput`, `DominioTecnico`, `InviabilidadeDto`, `InviabilidadeInput`, `ManutencaoDto`, `ManutencaoInput`, `ModoDevolucao`, `RegistroTecnico`, `ResultadoDiagnostico`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `DevolucaoDto`, `DevolucaoInput`, `DiagnosticoDto`, `DiagnosticoInput`, `DominioTecnico`, `InviabilidadeDto`, `InviabilidadeInput`, `ManutencaoDto`, `ManutencaoInput`, `ModoDevolucao`, `RegistroTecnico`, `ResultadoDiagnostico`.  
**Dependências:** `None`  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/services/technical.service.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Encapsula os contratos do fluxo técnico de diagnóstico, manutenção, inviabilidade e devolução de atendimentos.  
**Símbolos/contratos principais:** `aprovarInviabilidade`, `confirmarDevolucao`, `obterRegistroTecnico`, `registrarDevolucao`, `registrarDiagnostico`, `registrarInviabilidade`, `registrarManutencao`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `aprovarInviabilidade`, `confirmarDevolucao`, `obterRegistroTecnico`, `registrarDevolucao`, `registrarDiagnostico`, `registrarInviabilidade`, `registrarManutencao`.  
**Dependências:** `src/services/apiClient.ts`  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** requisições HTTP.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/services/warranty-payment.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste automatizado o contrato e as invariantes observáveis associados a warranty payment.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/pages/painel/types/homePanel.types.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Centraliza contratos de tipos usados pelo painel para sessão, atendimento, paginação, garantia, pagamentos, pessoas e demais recursos representados na interface.  
**Símbolos/contratos principais:** `ActionAvailability`, `ActionMapResponse`, `AdminAuditEvent`, `AdminCursorPage`, `AdminSession`, `AdminSessionSummary`, `AdminUserDetail`, `AdminUserListItem`, `AnexoAtendimento`, `ArquivoAnexo`, `Atendimento`, `AtendimentoApi`, `AuditOutcome`, `BudgetStatus`, `Cobranca`, `ContextualAction`, `CredencialTecnico`, `CursorPage`, `EtapaAtendimento`, `FilaAtendimento`, `FiltroGravidade`, `Garantia`, `GarantiaStatus`, `HistoricoEvento`, `OfertaGarantia`, `Orcamento`, `OrigemGarantia`, `Pagamento`, `Pagina`, `PaymentProviderName`, `PaymentPurpose`, `PaymentStatus`, `PerfilSessao`, `PlanoGarantia`, `ResumoPainel`, `SecaoPainel`, `Sinistro`, `SinistroStatus`, `TipoEtapa`, `WarrantyOfferStatus`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `ActionAvailability`, `ActionMapResponse`, `AdminAuditEvent`, `AdminCursorPage`, `AdminSession`, `AdminSessionSummary`, `AdminUserDetail`, `AdminUserListItem`, `AnexoAtendimento`, `ArquivoAnexo`, `Atendimento`, `AtendimentoApi`, `AuditOutcome`, `BudgetStatus`, `Cobranca`, `ContextualAction`, `CredencialTecnico`, `CursorPage` e outros símbolos.  
**Dependências:** `src/shared/domain/owner.ts`  
**Consumidores:** `src/pages/painel/services/guarantee.contract.ts`  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/utils/dateInput.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Reúne funções utilitárias e normalizações usadas pelo domínio de date Input.  
**Símbolos/contratos principais:** `MAX_BUDGET_VALIDITY_DAYS`, `budgetValidityBounds`, `isBudgetValidityAllowed`, `toBudgetValidityIso`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `MAX_BUDGET_VALIDITY_DAYS`, `budgetValidityBounds`, `isBudgetValidityAllowed`, `toBudgetValidityIso`.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/utils/homePanel.utils.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Reúne funções utilitárias e normalizações usadas pelo domínio de home Panel.  
**Símbolos/contratos principais:** `atendimentoPrincipal`, `cargoLabel`, `cpfFormatado`, `dataHora`, `estadoEhTerminal`, `estadosVisitados`, `extensaoArquivo`, `filtrarBusca`, `filtroParaApi`, `formatarDescricaoHistorico`, `gravidadeEhClassificada`, `gravidadeLabel`, `moedaBRL`, `nivelGravidade`, `normalizarBusca`, `numeroEtapa`, `percentualFluxo`, `protocolo`, `statusDescricao`, `statusLabel`, `tamanhoArquivo`, `transicoesPermitidas`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `atendimentoPrincipal`, `cargoLabel`, `cpfFormatado`, `dataHora`, `estadoEhTerminal`, `estadosVisitados`, `extensaoArquivo`, `filtrarBusca`, `filtroParaApi`, `formatarDescricaoHistorico`, `gravidadeEhClassificada`, `gravidadeLabel`, `moedaBRL`, `nivelGravidade`, `normalizarBusca`, `numeroEtapa`, `percentualFluxo`, `protocolo` e outros símbolos.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/AccountPanel.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente de painel AccountPanel, responsável pela interface e interação do domínio Account Panel.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); `AccountPanel`  
**Entradas e saídas:** Entrada: props e estado/contextos React. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `None`, `src/design-system/index.ts`, `src/pages/painel/widgets/accountPrivacy.module.css`, `src/pages/painel/widgets/shared.module.css` Dependências externas relevantes: `react`.  
**Consumidores:** `src/pages/painel/homePanel.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/AdminOwnerVisibility.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste automatizado o contrato e as invariantes observáveis associados a Admin Owner Visibility.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/pages/painel/widgets/AtendimentoDetailsButton.layout.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste de contrato a estrutura de estilos, layout ou design associada a Atendimento Details Button.layout, evitando regressões observáveis na base de código.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/pages/painel/widgets/AtendimentoFlexWrap.layout.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste de contrato a estrutura de estilos, layout ou design associada a Atendimento Flex Wrap.layout, evitando regressões observáveis na base de código.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/pages/painel/widgets/AtendimentoProfessionalResponsiveList.layout.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste de contrato a estrutura de estilos, layout ou design associada a Atendimento Professional Responsive List.layout, evitando regressões observáveis na base de código.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/pages/painel/widgets/AtendimentoResponsiveList.layout.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste de contrato a estrutura de estilos, layout ou design associada a Atendimento Responsive List.layout, evitando regressões observáveis na base de código.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/pages/painel/widgets/AtendimentoStages.module.css`

**Tipo:** `css`.  
**Responsabilidade:** Define estilos CSS Module de propriedade de Atendimento Stages, mantendo escopo local para a composição visual correspondente.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: seletores/classes/tokens consumidos pelo CSS ou por componentes. Saída: regras de apresentação aplicadas pelo navegador.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** `src/pages/painel/widgets/AtendimentoStages.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Escopo de classes local ao módulo CSS; consumidores importam o objeto de classes gerado pelo bundler.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/AtendimentoStages.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente de painel AtendimentoStages, responsável pela interface e interação do domínio Atendimento Stages.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); `AtendimentoStages`  
**Entradas e saídas:** Entrada: props e estado/contextos React; props principais: `estado`, `historico`, `compacto`. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/design-system/index.ts`, `None`, `src/pages/painel/widgets/AtendimentoStages.module.css`, `src/pages/painel/widgets/shared.module.css`  
**Consumidores:** `src/pages/painel/widgets/ClientOverview.tsx`, `src/pages/painel/widgets/ticket/TicketOverview.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/AtendimentoTable.module.css`

**Tipo:** `css`.  
**Responsabilidade:** Define estilos CSS Module de propriedade de Atendimento Table, mantendo escopo local para a composição visual correspondente.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: seletores/classes/tokens consumidos pelo CSS ou por componentes. Saída: regras de apresentação aplicadas pelo navegador.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** `src/pages/painel/widgets/AtendimentoTable.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Escopo de classes local ao módulo CSS; consumidores importam o objeto de classes gerado pelo bundler.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/AtendimentoTable.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente de painel AtendimentoTable, responsável pela interface e interação do domínio Atendimento Table.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); `AtendimentoTable`  
**Entradas e saídas:** Entrada: props e estado/contextos React; props principais: `atendimentos`, `pagina`, `loading`, `selecionado`, `clientMode`, `showOwner`, `onSelecionar`, `onAnterior`, `onProxima`. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/design-system/index.ts`, `src/components/physical/PhysicalLocationNotice.tsx`, `src/pages/painel/widgets/OwnerIdentity.tsx`, `None`, `src/pages/painel/widgets/AtendimentoTable.module.css`, `src/pages/painel/widgets/shared.module.css` Dependências externas relevantes: `react`.  
**Consumidores:** `src/pages/painel/homePanel.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/AtendimentoTextSpacing.layout.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste de contrato a estrutura de estilos, layout ou design associada a Atendimento Text Spacing.layout, evitando regressões observáveis na base de código.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/pages/painel/widgets/AttachmentsPanel.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente de painel AttachmentsPanel, responsável pela interface e interação do domínio Attachments Panel.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); `AttachmentsPanel`  
**Entradas e saídas:** Entrada: props e estado/contextos React; props principais: `atendimentoId`. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/pages/painel/hooks/useAtendimentoAnexos.ts`, `None`, `src/pages/painel/permissions/usePermissions.ts`, `src/pages/painel/widgets/OwnerIdentity.tsx`, `src/pages/painel/widgets/attachments.module.css`, `src/pages/painel/widgets/shared.module.css` Dependências externas relevantes: `react`.  
**Consumidores:** `src/pages/painel/widgets/TicketPanel.tsx`  
**Efeitos colaterais:** alteração/leitura do DOM, listeners/eventos do navegador, temporizadores, processamento de arquivos/FormData, download/objetos URL.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Condiciona comportamento/visibilidade por permissões consultadas em tempo de execução; envia dados multipart sem serializar arquivos como json.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/ClientOverview.module.css`

**Tipo:** `css`.  
**Responsabilidade:** Define estilos CSS Module de propriedade de Client Overview, mantendo escopo local para a composição visual correspondente.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: seletores/classes/tokens consumidos pelo CSS ou por componentes. Saída: regras de apresentação aplicadas pelo navegador.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** `src/pages/painel/widgets/ClientOverview.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Escopo de classes local ao módulo CSS; consumidores importam o objeto de classes gerado pelo bundler.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/ClientOverview.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente de painel ClientOverview, responsável pela interface e interação do domínio Client Overview.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); `ClientOverview`  
**Entradas e saídas:** Entrada: props e estado/contextos React; props principais: `perfil`, `atual`, `fila`, `onDetalhe`, `onNovo`. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/design-system/index.ts`, `src/components/physical/PhysicalLocationNotice.tsx`, `None`, `src/pages/painel/permissions/usePermissions.ts`, `src/pages/painel/widgets/AtendimentoStages.tsx`, `src/pages/painel/widgets/ClientOverview.module.css`, `src/pages/painel/widgets/shared.module.css`  
**Consumidores:** `src/pages/painel/homePanel.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Condiciona comportamento/visibilidade por permissões consultadas em tempo de execução.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/FinancialCard.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente de painel FinancialCard, responsável pela interface e interação do domínio Financial Card.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); `FinancialCard`  
**Entradas e saídas:** Entrada: props e estado/contextos React; props principais: `atendimentoId`, `estado`, `isOwner`, `showOwner`, `atendimentoActions`, `reloadAtendimentoActions`, `onUpdated`. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/services/apiClient.ts`, `src/pages/painel/hooks/useContextualActions.ts`, `src/pages/painel/permissions/usePermissions.ts`, `None`, `src/pages/painel/widgets/financial/BudgetSection.tsx`, `src/pages/painel/widgets/financial/CommercialActions.tsx`, `src/pages/painel/widgets/financial/PaymentSection.tsx`, `src/pages/painel/widgets/financial.module.css`, `src/pages/painel/widgets/shared.module.css` Dependências externas relevantes: `react`.  
**Consumidores:** `src/pages/painel/widgets/TicketPanel.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Condiciona comportamento/visibilidade por permissões consultadas em tempo de execução.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O arquivo possui alta concentração de responsabilidades visuais; mudanças devem preservar os contratos de estrutura protegidos pelos testes existentes.

### `src/pages/painel/widgets/GarantiasPanel.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste automatizado o contrato e as invariantes observáveis associados a Garantias Panel.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/pages/painel/widgets/GarantiasPanel.post-claim-payment.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste automatizado o contrato e as invariantes observáveis associados a Garantias Panel.post claim payment.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/pages/painel/widgets/GarantiasPanel.search.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste automatizado o contrato e as invariantes observáveis associados a Garantias Panel.search.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/pages/painel/widgets/GarantiasPanel.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente de painel GarantiasPanel, responsável pela interface e interação do domínio Garantias Panel.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); `GarantiasPanel`  
**Entradas e saídas:** Entrada: props e estado/contextos React; props principais: `currentUserId`, `atendimentos`, `sinistros`, `showOwner`, `onOpenTicket`. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/design-system/index.ts`, `src/services/apiClient.ts`, `src/components/physical/PhysicalLocationNotice.tsx`, `src/pages/painel/hooks/useHybridSearch.ts`, `src/pages/painel/permissions/usePermissions.ts`, `None`, `src/pages/painel/widgets/guarantees/ClaimList.tsx`, `src/pages/painel/widgets/guarantees/CoverageList.tsx`, `src/pages/painel/widgets/guarantees/GuaranteeActionDialogs.tsx`, `src/pages/painel/widgets/guarantees/GuaranteeFilters.tsx`, `src/pages/painel/widgets/guarantees/OfferList.tsx`, `src/pages/painel/widgets/guarantees.module.css`, `src/pages/painel/widgets/shared.module.css` Dependências externas relevantes: `react`.  
**Consumidores:** `src/pages/painel/homePanel.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Condiciona comportamento/visibilidade por permissões consultadas em tempo de execução.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O arquivo possui alta concentração de responsabilidades visuais; mudanças devem preservar os contratos de estrutura protegidos pelos testes existentes.

### `src/pages/painel/widgets/GarantiasPanel.user-filter.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste automatizado o contrato e as invariantes observáveis associados a Garantias Panel.user filter.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/pages/painel/widgets/GuaranteeCard.payment.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste automatizado o contrato e as invariantes observáveis associados a Guarantee Card.payment.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/pages/painel/widgets/GuaranteeCard.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente de painel GuaranteeCard, responsável pela interface e interação do domínio Guarantee Card.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); `GuaranteeCard`  
**Entradas e saídas:** Entrada: props e estado/contextos React; props principais: `id`, `isOwner`, `showOwner`, `atendimentoActions`, `reloadAtendimentoActions`, `onUpdated`. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/components/physical/PhysicalLocationNotice.tsx`, `src/services/apiClient.ts`, `src/pages/painel/permissions/usePermissions.ts`, `None`, `src/pages/painel/widgets/guarantees/CoverageActions.tsx`, `src/pages/painel/widgets/guarantees/GuaranteeSummary.tsx`, `src/pages/painel/widgets/guarantees.module.css`, `src/pages/painel/widgets/shared.module.css` Dependências externas relevantes: `react`.  
**Consumidores:** `src/pages/painel/widgets/TicketPanel.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Condiciona comportamento/visibilidade por permissões consultadas em tempo de execução.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O arquivo possui alta concentração de responsabilidades visuais; mudanças devem preservar os contratos de estrutura protegidos pelos testes existentes.

### `src/pages/painel/widgets/LoadingPanel.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente de painel LoadingPanel, responsável pela interface e interação do domínio Loading Panel.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); `LoadingPanel`  
**Entradas e saídas:** Entrada: props e estado/contextos React. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/pages/painel/widgets/accountPrivacy.module.css`  
**Consumidores:** `src/pages/painel/homePanel.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/NewAtendimentoPanel.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente de painel NewAtendimentoPanel, responsável pela interface e interação do domínio New Atendimento Panel.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); `NewAtendimentoPanel`  
**Entradas e saídas:** Entrada: props e estado/contextos React; props principais: `perfil`, `onDone`, `onBack`. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/components/toast/use-toast.tsx`, `src/pages/form/hooks/useAtendimentoForm.ts`, `None`, `src/pages/form/widgets/AtendimentoForm.tsx`, `src/pages/painel/permissions/usePermissions.ts`, `src/pages/painel/widgets/accountPrivacy.module.css`, `src/pages/painel/widgets/shared.module.css` Dependências externas relevantes: `react`.  
**Consumidores:** `src/pages/painel/homePanel.tsx`  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Condiciona comportamento/visibilidade por permissões consultadas em tempo de execução; envia dados multipart sem serializar arquivos como json.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/OwnerIdentity.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste automatizado o contrato e as invariantes observáveis associados a Owner Identity.  
**Símbolos/contratos principais:** `ProprietarioReferencia`  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/pages/painel/widgets/OwnerIdentity.layout.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste de contrato a estrutura de estilos, layout ou design associada a Owner Identity.layout, evitando regressões observáveis na base de código.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/pages/painel/widgets/OwnerIdentity.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente de painel OwnerIdentity, responsável pela interface e interação do domínio Owner Identity.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); `OwnerIdentity`  
**Entradas e saídas:** Entrada: props e estado/contextos React; props principais: `owner`, `visible`, `compact`, `label`, `className`. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `None`, `src/pages/painel/widgets/ownerIdentity.module.css`  
**Consumidores:** `src/pages/painel/widgets/AtendimentoTable.tsx`, `src/pages/painel/widgets/AttachmentsPanel.tsx`, `src/pages/painel/widgets/TechnicalFlowCards.tsx`, `src/pages/painel/widgets/financial/BudgetSection.tsx`, `src/pages/painel/widgets/financial/PaymentSection.tsx`, `src/pages/painel/widgets/guarantees/ClaimList.tsx`, `src/pages/painel/widgets/guarantees/CoverageActions.tsx`, `src/pages/painel/widgets/guarantees/CoverageList.tsx`, `src/pages/painel/widgets/guarantees/GuaranteeSummary.tsx`, `src/pages/painel/widgets/guarantees/OfferList.tsx`, `src/pages/painel/widgets/guarantees/PaymentStatus.tsx`, `src/pages/painel/widgets/people/PeopleAudit.tsx`, `src/pages/painel/widgets/people/PeopleSessions.tsx`, `src/pages/painel/widgets/ticket/TicketOverview.tsx`, `src/pages/painel/widgets/ticket/TicketTimeline.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/PageHeader.module.css`

**Tipo:** `css`.  
**Responsabilidade:** Define estilos CSS Module de propriedade de Page Header, mantendo escopo local para a composição visual correspondente.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: seletores/classes/tokens consumidos pelo CSS ou por componentes. Saída: regras de apresentação aplicadas pelo navegador.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** `src/pages/painel/widgets/PageHeader.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Escopo de classes local ao módulo CSS; consumidores importam o objeto de classes gerado pelo bundler.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/PageHeader.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente de painel PageHeader, responsável pela interface e interação do domínio Page Header.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); `PageHeader`  
**Entradas e saídas:** Entrada: props e estado/contextos React; props principais: `cargo`, `visao`, `fila`, `historico`, `garantias`, `sinistros`, `usuarios`, `tecnicos`, `privacidade`, `relatorios`, `configuracoes`, `conta`. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/design-system/index.ts`, `None`, `src/pages/painel/widgets/PageHeader.module.css`, `src/pages/painel/widgets/shared.module.css`  
**Consumidores:** `src/pages/painel/homePanel.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/PanelTabs.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente de painel PanelTabs, responsável pela interface e interação do domínio Panel Tabs.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); `PanelTabs`  
**Entradas e saídas:** Entrada: props e estado/contextos React; props principais: `items`, `secao`, `onChange`. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/design-system/index.ts`, `None`, `src/pages/painel/homePanel.module.css`  
**Consumidores:** `src/pages/painel/homePanel.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/PeopleManagementPanel.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente de painel PeopleManagementPanel, responsável pela interface e interação do domínio People Management Panel.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); `PeopleManagementPanel`  
**Entradas e saídas:** Entrada: props e estado/contextos React; props principais: `modo`, `key`, `title`, `description`, `confirmLabel`, `variant`, `reasonLabel`, `reasonRequired`, `execute`. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/pages/painel/permissions/usePermissions.ts`, `None`, `src/pages/painel/widgets/people/PeopleDetail.tsx`, `src/pages/painel/widgets/people/PeopleFilters.tsx`, `src/pages/painel/widgets/people/PeopleList.tsx`, `src/pages/painel/widgets/peopleManagement.module.css`, `src/pages/painel/widgets/shared.module.css` Dependências externas relevantes: `react`.  
**Consumidores:** `src/pages/painel/homePanel.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Condiciona comportamento/visibilidade por permissões consultadas em tempo de execução.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O arquivo possui alta concentração de responsabilidades visuais; mudanças devem preservar os contratos de estrutura protegidos pelos testes existentes.

### `src/pages/painel/widgets/ReportsPanel.chart-consistency.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste automatizado o contrato e as invariantes observáveis associados a Reports Panel.chart consistency.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:test`, `node:url`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/pages/painel/widgets/ReportsPanel.summary.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste automatizado o contrato e as invariantes observáveis associados a Reports Panel.summary.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/pages/painel/widgets/ReportsPanel.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente de painel ReportsPanel, responsável pela interface e interação do domínio Reports Panel.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); `ReportsPanel`  
**Entradas e saídas:** Entrada: props e estado/contextos React; props principais: `resumo`. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/design-system/index.ts`, `src/components/physical/PhysicalLocationNotice.tsx`, `None`, `src/pages/painel/widgets/reportMetrics.ts`, `src/pages/painel/widgets/reports.module.css`, `src/pages/painel/widgets/shared.module.css` Dependências externas relevantes: `react`.  
**Consumidores:** `src/pages/painel/homePanel.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/RulesPanel.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente de painel RulesPanel, responsável pela interface e interação do domínio Rules Panel.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); `RulesPanel`  
**Entradas e saídas:** Entrada: props e estado/contextos React. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/design-system/index.ts`, `src/components/physical/PhysicalLocationNotice.tsx`, `None`, `src/pages/painel/widgets/accountPrivacy.module.css`, `src/pages/painel/widgets/shared.module.css`  
**Consumidores:** `src/pages/painel/homePanel.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/Sidebar.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente de painel Sidebar, responsável pela interface e interação do domínio Sidebar.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); `Sidebar`  
**Entradas e saídas:** Entrada: props e estado/contextos React; props principais: `perfil`, `items`, `secao`, `aberto`, `onChange`. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/assets/wizen-atendimento-logo-crop.png`, `None`, `src/pages/painel/homePanel.module.css`  
**Consumidores:** `src/pages/painel/homePanel.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/SummaryPanel.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente de painel SummaryPanel, responsável pela interface e interação do domínio Summary Panel.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); `SummaryPanel`  
**Entradas e saídas:** Entrada: props e estado/contextos React; props principais: `resumo`, `filtro`, `onFiltro`. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/design-system/index.ts`, `src/components/physical/PhysicalLocationNotice.tsx`, `None`, `src/pages/painel/widgets/accountPrivacy.module.css`  
**Consumidores:** `src/pages/painel/homePanel.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/TechnicalFlowCards.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente de painel TechnicalFlowCards, responsável pela interface e interação do domínio Technical Flow Cards.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); `TechnicalFlowCards`  
**Entradas e saídas:** Entrada: props e estado/contextos React; props principais: `id`, `estado`, `isOwner`, `showOwner`, `onUpdated`. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/components/physical/PhysicalLocationNotice.tsx`, `src/pages/painel/permissions/usePermissions.ts`, `None`, `src/pages/painel/widgets/OwnerIdentity.tsx`, `src/pages/painel/widgets/technical/TechnicalRecordDetails.tsx`, `src/pages/painel/widgets/shared.module.css` Dependências externas relevantes: `react`.  
**Consumidores:** `src/pages/painel/widgets/TicketPanel.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Condiciona comportamento/visibilidade por permissões consultadas em tempo de execução.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/TicketPanel.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste automatizado o contrato e as invariantes observáveis associados a Ticket Panel.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/pages/painel/widgets/TicketPanel.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente de painel TicketPanel, responsável pela interface e interação do domínio Ticket Panel.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); `TicketPanel`  
**Entradas e saídas:** Entrada: props e estado/contextos React; props principais: `id`, `perfil`, `onClose`, `onUpdated`. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/design-system/index.ts`, `src/services/apiClient.ts`, `src/pages/painel/permissions/usePermissions.ts`, `None`, `src/pages/painel/hooks/useAtendimentoDetalhe.ts`, `src/pages/painel/hooks/useContextualActions.ts`, `src/pages/painel/widgets/AttachmentsPanel.tsx`, `src/pages/painel/widgets/FinancialCard.tsx`, `src/pages/painel/widgets/GuaranteeCard.tsx`, `src/pages/painel/widgets/TechnicalFlowCards.tsx`, `src/pages/painel/widgets/ticket/TicketControls.tsx`, `src/pages/painel/widgets/ticket/TicketOverview.tsx`, `src/pages/painel/widgets/ticket/TicketTimeline.tsx`, `src/pages/painel/widgets/ticket/TicketShell.module.css` Dependências externas relevantes: `react`.  
**Consumidores:** `src/pages/painel/homePanel.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Condiciona comportamento/visibilidade por permissões consultadas em tempo de execução.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/Topbar.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente de painel Topbar, responsável pela interface e interação do domínio Topbar.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); `Topbar`  
**Entradas e saídas:** Entrada: props e estado/contextos React; props principais: `perfil`, `busca`, `showSearch`, `onBusca`, `onMenu`, `onAtualizar`, `onSair`. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/preferences/index.ts`, `src/design-system/index.ts`, `None`, `src/pages/painel/homePanel.module.css` Dependências externas relevantes: `react`.  
**Consumidores:** `src/pages/painel/homePanel.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/accountPrivacy.module.css`

**Tipo:** `css`.  
**Responsabilidade:** Define estilos CSS Module de propriedade de account Privacy, mantendo escopo local para a composição visual correspondente.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: seletores/classes/tokens consumidos pelo CSS ou por componentes. Saída: regras de apresentação aplicadas pelo navegador.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** `src/pages/painel/widgets/AccountPanel.tsx`, `src/pages/painel/widgets/LoadingPanel.tsx`, `src/pages/painel/widgets/NewAtendimentoPanel.tsx`, `src/pages/painel/widgets/.tsx`, `src/pages/painel/widgets/RulesPanel.tsx`, `src/pages/painel/widgets/SummaryPanel.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Escopo de classes local ao módulo CSS; consumidores importam o objeto de classes gerado pelo bundler.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/attachments.module.css`

**Tipo:** `css`.  
**Responsabilidade:** Define estilos CSS Module de propriedade de attachments, mantendo escopo local para a composição visual correspondente.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: seletores/classes/tokens consumidos pelo CSS ou por componentes. Saída: regras de apresentação aplicadas pelo navegador.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** `src/pages/painel/widgets/AttachmentsPanel.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Escopo de classes local ao módulo CSS; consumidores importam o objeto de classes gerado pelo bundler.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/contextInvalidation.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste automatizado o contrato e as invariantes observáveis associados a context Invalidation.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/pages/painel/widgets/contextualUi.logic.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste automatizado o contrato e as invariantes observáveis associados a contextual Ui.logic.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/pages/painel/widgets/contextualUi.logic.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Define contratos, funções ou utilidades TypeScript associados a contextual Ui.  
**Símbolos/contratos principais:** `canAcceptWarrantyOffer`, `canAnalyzeWarrantyClaim`, `canCancelWarrantyOffer`, `canConfirmPayment`, `canCreateBudgetVersion`, `canGrantCourtesy`, `canOfferWarranty`, `canOpenWarrantyClaim`, `canPayWarrantyCharge`, `canReissueRepairCharge`, `shouldShowFinancialCard`, `shouldShowGuaranteeCard`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `canAcceptWarrantyOffer`, `canAnalyzeWarrantyClaim`, `canCancelWarrantyOffer`, `canConfirmPayment`, `canCreateBudgetVersion`, `canGrantCourtesy`, `canOfferWarranty`, `canOpenWarrantyClaim`, `canPayWarrantyCharge`, `canReissueRepairCharge`, `shouldShowFinancialCard`, `shouldShowGuaranteeCard`.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/financial/BudgetSection.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente de painel BudgetSection, responsável pela interface e interação do domínio Budget Section.  
**Símbolos/contratos principais:** `BudgetSection`  
**Entradas e saídas:** Entrada: props e estado/contextos React; props principais: `items`, `latest`, `showOwner`, `busy`, `canPublish`, `canCancelBudget`, `canApproveOwn`, `canRejectOwn`, `onPublish`, `onCancelBudget`, `onApprove`, `onReject`. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/design-system/index.ts`, `None`, `src/pages/painel/widgets/OwnerIdentity.tsx`, `src/pages/painel/widgets/financial.module.css`, `src/pages/painel/widgets/shared.module.css`, `src/pages/painel/widgets/financial/financialLabels.ts`  
**Consumidores:** `src/pages/painel/widgets/FinancialCard.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/financial/CommercialActions.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente de painel CommercialActions, responsável pela interface e interação do domínio Commercial Actions.  
**Símbolos/contratos principais:** `CommercialActions`  
**Entradas e saídas:** Entrada: props e estado/contextos React; props principais: `hasPayment`, `canViewCharge`, `canCreateNewVersion`, `onCreateBudget`. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/design-system/index.ts`, `src/pages/painel/widgets/shared.module.css`  
**Consumidores:** `src/pages/painel/widgets/FinancialCard.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/financial/FinancialCard.structure.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste automatizado o contrato e as invariantes observáveis associados a Financial Card.structure.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/pages/painel/widgets/financial/PaymentSection.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente de painel PaymentSection, responsável pela interface e interação do domínio Payment Section.  
**Símbolos/contratos principais:** `PaymentSection`  
**Entradas e saídas:** Entrada: props e estado/contextos React; props principais: `payment`, `showOwner`, `canViewCharge`, `canManagePayments`, `canConfirm`, `canReissue`, `busy`, `onConfirm`, `onExpire`, `onFail`, `onCancel`, `onReissue`. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/design-system/index.ts`, `None`, `src/pages/painel/widgets/OwnerIdentity.tsx`, `src/pages/painel/widgets/financial.module.css`, `src/pages/painel/widgets/shared.module.css`, `src/pages/painel/widgets/financial/financialLabels.ts`  
**Consumidores:** `src/pages/painel/widgets/FinancialCard.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/financial/financialLabels.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Centraliza rótulos e conversões de apresentação associados a financial Labels.  
**Símbolos/contratos principais:** `financialStatusLabel`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `financialStatusLabel`.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** `src/pages/painel/widgets/financial/BudgetSection.tsx`, `src/pages/painel/widgets/financial/PaymentSection.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/financial.module.css`

**Tipo:** `css`.  
**Responsabilidade:** Define estilos CSS Module de propriedade de financial, mantendo escopo local para a composição visual correspondente.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: seletores/classes/tokens consumidos pelo CSS ou por componentes. Saída: regras de apresentação aplicadas pelo navegador.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** `src/pages/painel/widgets/FinancialCard.tsx`, `src/pages/painel/widgets/financial/BudgetSection.tsx`, `src/pages/painel/widgets/financial/PaymentSection.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Escopo de classes local ao módulo CSS; consumidores importam o objeto de classes gerado pelo bundler.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/guarantees/ClaimList.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente de painel ClaimList, responsável pela interface e interação do domínio Claim List.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); `ClaimList`  
**Entradas e saídas:** Entrada: props e estado/contextos React; props principais: `claims`, `showOwner`, `canAnalyzeClaim`, `claimActionsById`, `busy`, `onOpenTicket`, `onAnalyze`. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/design-system/index.ts`, `None`, `src/pages/painel/widgets/OwnerIdentity.tsx`, `src/pages/painel/widgets/guarantees.module.css`, `src/pages/painel/widgets/shared.module.css`  
**Consumidores:** `src/pages/painel/widgets/GarantiasPanel.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/guarantees/CoverageActions.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente de painel CoverageActions, responsável pela interface e interação do domínio Coverage Actions.  
**Símbolos/contratos principais:** `CoverageActions`  
**Entradas e saídas:** Entrada: props e estado/contextos React; props principais: `offers`, `showOwner`, `busy`, `canAcceptOwn`, `canCancel`, `canManagePayments`, `canConfirmWarrantyPayment`, `confirmBlockedMessage`, `onAccept`, `onCancel`, `onConfirmPayment`, `onExpirePayment`. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/design-system/index.ts`, `None`, `src/pages/painel/widgets/OwnerIdentity.tsx`, `src/pages/painel/widgets/guarantees.module.css`, `src/pages/painel/widgets/guarantees/guaranteeLabels.ts`, `src/pages/painel/widgets/guarantees/PaymentStatus.tsx`  
**Consumidores:** `src/pages/painel/widgets/GuaranteeCard.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/guarantees/CoverageList.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente de painel CoverageList, responsável pela interface e interação do domínio Coverage List.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); `CoverageList`  
**Entradas e saídas:** Entrada: props e estado/contextos React; props principais: `warranties`, `showOwner`, `canOpenOwnClaim`, `canViewGlobal`, `warrantyActionsById`, `busy`, `onOpenClaim`, `onOpenTicket`. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/design-system/index.ts`, `None`, `src/pages/painel/widgets/OwnerIdentity.tsx`, `src/pages/painel/widgets/guarantees.module.css`, `src/pages/painel/widgets/shared.module.css`  
**Consumidores:** `src/pages/painel/widgets/GarantiasPanel.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/guarantees/GarantiasPanel.structure.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste automatizado o contrato e as invariantes observáveis associados a Garantias Panel.structure.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/pages/painel/widgets/guarantees/GuaranteeActionDialogs.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente de painel GuaranteeActionDialogs, responsável pela interface e interação do domínio Guarantee Action Dialogs.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); `GuaranteeActionDialogs`  
**Entradas e saídas:** Entrada: props e estado/contextos React; props principais: `claimModal`, `claimText`, `onClaimTextChange`, `decisionModal`, `decisionText`, `onDecisionTextChange`, `busy`, `onCloseClaim`, `onCloseDecision`, `onSubmitClaim`, `onSubmitDecision`, `claim`. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/design-system/index.ts`  
**Consumidores:** `src/pages/painel/widgets/GarantiasPanel.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/guarantees/GuaranteeCard.structure.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste automatizado o contrato e as invariantes observáveis associados a Guarantee Card.structure.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/pages/painel/widgets/guarantees/GuaranteeFilters.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente de painel GuaranteeFilters, responsável pela interface e interação do domínio Guarantee Filters.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); `GuaranteeFilters`  
**Entradas e saídas:** Entrada: props e estado/contextos React. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/design-system/index.ts`, `src/pages/painel/widgets/guarantees.module.css`  
**Consumidores:** `src/pages/painel/widgets/GarantiasPanel.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/guarantees/GuaranteeSummary.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente de painel GuaranteeSummary, responsável pela interface e interação do domínio Guarantee Summary.  
**Símbolos/contratos principais:** `GuaranteeSummary`  
**Entradas e saídas:** Entrada: props e estado/contextos React; props principais: `guarantees`. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `None`, `src/pages/painel/widgets/OwnerIdentity.tsx`, `src/pages/painel/widgets/guarantees/guaranteeLabels.ts`  
**Consumidores:** `src/pages/painel/widgets/GuaranteeCard.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/guarantees/OfferList.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente de painel OfferList, responsável pela interface e interação do domínio Offer List.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); `OfferList`  
**Entradas e saídas:** Entrada: props e estado/contextos React; props principais: `offers`, `showOwner`, `canAcceptOwn`, `canViewGlobal`, `canManagePayments`, `offerActionsByAtendimentoId`, `paymentActionsById`, `busy`, `onAcceptOffer`, `onConfirmPayment`, `onExpirePayment`, `onFailPayment`. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/design-system/index.ts`, `None`, `src/pages/painel/widgets/OwnerIdentity.tsx`, `src/pages/painel/widgets/guarantees.module.css`, `src/pages/painel/widgets/shared.module.css`  
**Consumidores:** `src/pages/painel/widgets/GarantiasPanel.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/guarantees/PaymentStatus.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente de painel PaymentStatus, responsável pela interface e interação do domínio Payment Status.  
**Símbolos/contratos principais:** `PaymentStatus`  
**Entradas e saídas:** Entrada: props e estado/contextos React; props principais: `payment`, `showOwner`, `canManagePayments`, `canConfirm`, `busy`, `blockedMessage`, `onConfirm`, `onExpire`, `onFail`. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/design-system/index.ts`, `None`, `src/pages/painel/widgets/OwnerIdentity.tsx`, `src/pages/painel/widgets/guarantees.module.css`, `src/pages/painel/widgets/shared.module.css`  
**Consumidores:** `src/pages/painel/widgets/guarantees/CoverageActions.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/guarantees/ProtectionAfterService.layout.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste de contrato a estrutura de estilos, layout ou design associada a Protection After Service.layout, evitando regressões observáveis na base de código.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:url`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/pages/painel/widgets/guarantees/guaranteeLabels.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Centraliza rótulos e conversões de apresentação associados a guarantee Labels.  
**Símbolos/contratos principais:** `guaranteeStatusLabel`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `guaranteeStatusLabel`.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** `src/pages/painel/widgets/guarantees/CoverageActions.tsx`, `src/pages/painel/widgets/guarantees/GuaranteeSummary.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/guarantees.module.css`

**Tipo:** `css`.  
**Responsabilidade:** Define estilos CSS Module de propriedade de guarantees, mantendo escopo local para a composição visual correspondente.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: seletores/classes/tokens consumidos pelo CSS ou por componentes. Saída: regras de apresentação aplicadas pelo navegador.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** `src/pages/painel/widgets/GarantiasPanel.tsx`, `src/pages/painel/widgets/GuaranteeCard.tsx`, `src/pages/painel/widgets/guarantees/ClaimList.tsx`, `src/pages/painel/widgets/guarantees/CoverageActions.tsx`, `src/pages/painel/widgets/guarantees/CoverageList.tsx`, `src/pages/painel/widgets/guarantees/GuaranteeFilters.tsx`, `src/pages/painel/widgets/guarantees/OfferList.tsx`, `src/pages/painel/widgets/guarantees/PaymentStatus.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Escopo de classes local ao módulo CSS; consumidores importam o objeto de classes gerado pelo bundler.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/ownerIdentity.module.css`

**Tipo:** `css`.  
**Responsabilidade:** Define estilos CSS Module de propriedade de owner Identity, mantendo escopo local para a composição visual correspondente.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: seletores/classes/tokens consumidos pelo CSS ou por componentes. Saída: regras de apresentação aplicadas pelo navegador.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** `src/pages/painel/widgets/OwnerIdentity.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Escopo de classes local ao módulo CSS; consumidores importam o objeto de classes gerado pelo bundler.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/panelCssArchitecture.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste de contrato a estrutura de estilos, layout ou design associada a panel Css Architecture, evitando regressões observáveis na base de código.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:path`, `node:test`, `node:url`, `\.\.\`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/pages/painel/widgets/people/PeopleAudit.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente de painel PeopleAudit, responsável pela interface e interação do domínio People Audit.  
**Símbolos/contratos principais:** `PeopleAudit`  
**Entradas e saídas:** Entrada: props e estado/contextos React; props principais: `audit`. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/design-system/index.ts`, `None`, `src/pages/painel/widgets/OwnerIdentity.tsx`, `src/pages/painel/widgets/peopleManagement.module.css`  
**Consumidores:** `src/pages/painel/widgets/people/PeopleDetail.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/people/PeopleDetail.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente de painel PeopleDetail, responsável pela interface e interação do domínio People Detail.  
**Símbolos/contratos principais:** `PeopleDetail`  
**Entradas e saídas:** Entrada: props e estado/contextos React; props principais: `selectedId`, `detail`, `technicians`, `sessions`, `audit`, `canManage`, `canChangeRole`, `canManageTechnicians`, `canResetCredentials`, `canRevokeSessions`, `canViewAudit`, `onEdit`. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/design-system/index.ts`, `None`, `src/pages/painel/widgets/peopleManagement.module.css`, `src/pages/painel/widgets/shared.module.css`, `src/pages/painel/widgets/people/PeopleAudit.tsx`, `src/pages/painel/widgets/people/peopleLabels.ts`, `src/pages/painel/widgets/people/PeopleSessions.tsx`  
**Consumidores:** `src/pages/painel/widgets/PeopleManagementPanel.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/people/PeopleDialogs.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente de painel PeopleDialogs, responsável pela interface e interação do domínio People Dialogs.  
**Símbolos/contratos principais:** `ChangeRoleDialog`, `CreateTechnicianDialog`, `EditPersonDialog`, `ReasonActionDialog`  
**Entradas e saídas:** Entrada: props e estado/contextos React. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `None` Dependências externas relevantes: `react`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/people/PeopleFilters.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente de painel PeopleFilters, responsável pela interface e interação do domínio People Filters.  
**Símbolos/contratos principais:** `PeopleFilters`  
**Entradas e saídas:** Entrada: props e estado/contextos React; props principais: `technicians`, `searchInput`, `status`, `cargo`, `loading`, `onSearchInputChange`, `onStatusChange`, `onCargoChange`, `onApply`. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/design-system/index.ts`, `None`, `src/pages/painel/widgets/peopleManagement.module.css`  
**Consumidores:** `src/pages/painel/widgets/PeopleManagementPanel.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/people/PeopleList.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente de painel PeopleList, responsável pela interface e interação do domínio People List.  
**Símbolos/contratos principais:** `PeopleList`  
**Entradas e saídas:** Entrada: props e estado/contextos React; props principais: `items`, `selectedId`, `loading`, `hasNext`, `nextCursor`, `onSelect`, `onLoadMore`. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/design-system/index.ts`, `None`, `src/pages/painel/widgets/peopleManagement.module.css`, `src/pages/painel/widgets/shared.module.css`, `src/pages/painel/widgets/people/peopleLabels.ts`  
**Consumidores:** `src/pages/painel/widgets/PeopleManagementPanel.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/people/PeopleManagement.structure.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste automatizado o contrato e as invariantes observáveis associados a People Management.structure.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/pages/painel/widgets/people/PeopleSessions.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente de painel PeopleSessions, responsável pela interface e interação do domínio People Sessions.  
**Símbolos/contratos principais:** `PeopleSessions`  
**Entradas e saídas:** Entrada: props e estado/contextos React; props principais: `sessions`. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/design-system/index.ts`, `None`, `src/pages/painel/widgets/OwnerIdentity.tsx`, `src/pages/painel/widgets/peopleManagement.module.css`  
**Consumidores:** `src/pages/painel/widgets/people/PeopleDetail.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/people/peopleLabels.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Centraliza rótulos e conversões de apresentação associados a people Labels.  
**Símbolos/contratos principais:** `accountLabel`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `accountLabel`.  
**Dependências:** `None`  
**Consumidores:** `src/pages/painel/widgets/people/PeopleDetail.tsx`, `src/pages/painel/widgets/people/PeopleList.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/peopleManagement.module.css`

**Tipo:** `css`.  
**Responsabilidade:** Define estilos CSS Module de propriedade de people Management, mantendo escopo local para a composição visual correspondente.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: seletores/classes/tokens consumidos pelo CSS ou por componentes. Saída: regras de apresentação aplicadas pelo navegador.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** `src/pages/painel/widgets/PeopleManagementPanel.tsx`, `src/pages/painel/widgets/people/PeopleAudit.tsx`, `src/pages/painel/widgets/people/PeopleDetail.tsx`, `src/pages/painel/widgets/people/PeopleFilters.tsx`, `src/pages/painel/widgets/people/PeopleList.tsx`, `src/pages/painel/widgets/people/PeopleSessions.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Escopo de classes local ao módulo CSS; consumidores importam o objeto de classes gerado pelo bundler.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/reportMetrics.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste automatizado o contrato e as invariantes observáveis associados a report Metrics.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** `None`, `src/pages/painel/widgets/reportMetrics.ts` Dependências externas relevantes: `node:assert`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/pages/painel/widgets/reportMetrics.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Define contratos, funções ou utilidades TypeScript associados a report Metrics.  
**Símbolos/contratos principais:** `SeverityReportItem`, `SeverityReportModel`, `buildSeverityReport`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `SeverityReportItem`, `SeverityReportModel`, `buildSeverityReport`.  
**Dependências:** `None`  
**Consumidores:** `src/pages/painel/widgets/ReportsPanel.tsx`, `src/pages/painel/widgets/reportMetrics.test.ts`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/reports.module.css`

**Tipo:** `css`.  
**Responsabilidade:** Define estilos CSS Module de propriedade de reports, mantendo escopo local para a composição visual correspondente.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: seletores/classes/tokens consumidos pelo CSS ou por componentes. Saída: regras de apresentação aplicadas pelo navegador.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** `src/pages/painel/widgets/ReportsPanel.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Escopo de classes local ao módulo CSS; consumidores importam o objeto de classes gerado pelo bundler.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/runtime-module-contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste de contrato restrições estruturais e de infraestrutura relacionadas a runtime module contract.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/pages/painel/widgets/severity-design-system.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste de contrato a estrutura de estilos, layout ou design associada a severity design system, evitando regressões observáveis na base de código.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/pages/painel/widgets/shared.module.css`

**Tipo:** `css`.  
**Responsabilidade:** Define estilos CSS Module de propriedade de shared, mantendo escopo local para a composição visual correspondente.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: seletores/classes/tokens consumidos pelo CSS ou por componentes. Saída: regras de apresentação aplicadas pelo navegador.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** `src/pages/painel/homePanel.tsx`, `src/pages/painel/widgets/AccountPanel.tsx`, `src/pages/painel/widgets/AtendimentoStages.tsx`, `src/pages/painel/widgets/AtendimentoTable.tsx`, `src/pages/painel/widgets/AttachmentsPanel.tsx`, `src/pages/painel/widgets/ClientOverview.tsx`, `src/pages/painel/widgets/FinancialCard.tsx`, `src/pages/painel/widgets/GarantiasPanel.tsx`, `src/pages/painel/widgets/GuaranteeCard.tsx`, `src/pages/painel/widgets/NewAtendimentoPanel.tsx`, `src/pages/painel/widgets/PageHeader.tsx`, `src/pages/painel/widgets/PeopleManagementPanel.tsx`, `src/pages/painel/widgets/.tsx`, `src/pages/painel/widgets/ReportsPanel.tsx`, `src/pages/painel/widgets/RulesPanel.tsx`, `src/pages/painel/widgets/TechnicalFlowCards.tsx`, `src/pages/painel/widgets/financial/BudgetSection.tsx`, `src/pages/painel/widgets/financial/CommercialActions.tsx`, `src/pages/painel/widgets/financial/PaymentSection.tsx`, `src/pages/painel/widgets/guarantees/ClaimList.tsx`, `src/pages/painel/widgets/guarantees/CoverageList.tsx`, `src/pages/painel/widgets/guarantees/OfferList.tsx`, `src/pages/painel/widgets/guarantees/PaymentStatus.tsx`, `src/pages/painel/widgets/people/PeopleDetail.tsx` e mais 3 consumidores  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Escopo de classes local ao módulo CSS; consumidores importam o objeto de classes gerado pelo bundler.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** A folha possui volume elevado de regras; ownership e tokens devem ser preservados para evitar vazamento de estilos.

### `src/pages/painel/widgets/technical/TechnicalRecordDetails.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente de painel TechnicalRecordDetails, responsável pela interface e interação do domínio Technical Record Details.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); `TechnicalRecordDetails`  
**Entradas e saídas:** Entrada: props e estado/contextos React; props principais: `record`. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `None`, `src/pages/painel/widgets/technicalFlow.module.css`  
**Consumidores:** `src/pages/painel/widgets/TechnicalFlowCards.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/technicalFlow.module.css`

**Tipo:** `css`.  
**Responsabilidade:** Define estilos CSS Module de propriedade de technical Flow, mantendo escopo local para a composição visual correspondente.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: seletores/classes/tokens consumidos pelo CSS ou por componentes. Saída: regras de apresentação aplicadas pelo navegador.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** `src/pages/painel/widgets/technical/TechnicalRecordDetails.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Escopo de classes local ao módulo CSS; consumidores importam o objeto de classes gerado pelo bundler.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/theme-hotspots.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste de contrato a estrutura de estilos, layout ou design associada a theme hotspots, evitando regressões observáveis na base de código.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/pages/painel/widgets/ticket/TicketControls.module.css`

**Tipo:** `css`.  
**Responsabilidade:** Define estilos CSS Module de propriedade de Ticket Controls, mantendo escopo local para a composição visual correspondente.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: seletores/classes/tokens consumidos pelo CSS ou por componentes. Saída: regras de apresentação aplicadas pelo navegador.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** `src/pages/painel/widgets/ticket/TicketControls.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Escopo de classes local ao módulo CSS; consumidores importam o objeto de classes gerado pelo bundler.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/ticket/TicketControls.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente de painel TicketControls, responsável pela interface e interação do domínio Ticket Controls.  
**Símbolos/contratos principais:** `TicketControls`  
**Entradas e saídas:** Entrada: props e estado/contextos React; props principais: `atendimento`, `saving`, `canClassify`, `canReclassify`, `canUpdateStatus`, `canOverrideStatus`, `onClassify`, `onMove`. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/design-system/index.ts`, `None`, `src/pages/painel/widgets/ticket/TicketControls.module.css`  
**Consumidores:** `src/pages/painel/widgets/TicketPanel.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/ticket/TicketOverview.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste automatizado o contrato e as invariantes observáveis associados a Ticket Overview.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/pages/painel/widgets/ticket/TicketOverview.module.css`

**Tipo:** `css`.  
**Responsabilidade:** Define estilos CSS Module de propriedade de Ticket Overview, mantendo escopo local para a composição visual correspondente.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: seletores/classes/tokens consumidos pelo CSS ou por componentes. Saída: regras de apresentação aplicadas pelo navegador.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** `src/pages/painel/widgets/ticket/TicketOverview.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Escopo de classes local ao módulo CSS; consumidores importam o objeto de classes gerado pelo bundler.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/ticket/TicketOverview.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente de painel TicketOverview, responsável pela interface e interação do domínio Ticket Overview.  
**Símbolos/contratos principais:** `TicketOverview`  
**Entradas e saídas:** Entrada: props e estado/contextos React. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/design-system/index.ts`, `src/components/physical/PhysicalLocationNotice.tsx`, `src/pages/painel/widgets/AtendimentoStages.tsx`, `src/pages/painel/widgets/OwnerIdentity.tsx`, `src/pages/painel/widgets/ticket/TicketOverview.module.css`, `src/pages/painel/widgets/shared.module.css`  
**Consumidores:** `src/pages/painel/widgets/TicketPanel.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/ticket/TicketShell.module.css`

**Tipo:** `css`.  
**Responsabilidade:** Define estilos CSS Module de propriedade de Ticket Shell, mantendo escopo local para a composição visual correspondente.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: seletores/classes/tokens consumidos pelo CSS ou por componentes. Saída: regras de apresentação aplicadas pelo navegador.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** `src/pages/painel/widgets/TicketPanel.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Escopo de classes local ao módulo CSS; consumidores importam o objeto de classes gerado pelo bundler.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/ticket/TicketTimeline.module.css`

**Tipo:** `css`.  
**Responsabilidade:** Define estilos CSS Module de propriedade de Ticket Timeline, mantendo escopo local para a composição visual correspondente.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: seletores/classes/tokens consumidos pelo CSS ou por componentes. Saída: regras de apresentação aplicadas pelo navegador.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** `src/pages/painel/widgets/ticket/TicketTimeline.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Escopo de classes local ao módulo CSS; consumidores importam o objeto de classes gerado pelo bundler.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/ticket/TicketTimeline.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente de painel TicketTimeline, responsável pela interface e interação do domínio Ticket Timeline.  
**Símbolos/contratos principais:** `TicketTimeline`  
**Entradas e saídas:** Entrada: props e estado/contextos React. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/design-system/index.ts`, `None`, `src/pages/painel/widgets/OwnerIdentity.tsx`, `src/pages/painel/widgets/ticket/TicketTimeline.module.css`, `src/pages/painel/widgets/shared.module.css`  
**Consumidores:** `src/pages/painel/widgets/TicketPanel.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/pages/painel/widgets/ticket-css-ownership.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste de contrato a estrutura de estilos, layout ou design associada a ticket css ownership, evitando regressões observáveis na base de código.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

## Preferências

### `src/preferences/PreferencesDialog.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Fornece a interface de edição das preferências visuais mantidas pelo contexto de preferências.  
**Símbolos/contratos principais:** `PreferencesDialog`  
**Entradas e saídas:** Entrada: props e estado/contextos React. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/design-system/index.ts`, `src/preferences/usePreferences.ts`  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/preferences/PreferencesProvider.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Mantém as preferências visuais em contexto React, sincroniza storage e alterações do sistema e reage a mudanças de consentimento.  
**Símbolos/contratos principais:** `PreferencesProvider`  
**Entradas e saídas:** Entrada: props e estado/contextos React. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/preferences/preferencesContextValue.ts`  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** persistência em localStorage, persistência em sessionStorage, listeners/eventos do navegador, observação de preferências do sistema operacional.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Persiste somente os dados explicitamente manipulados pelo módulo no storage do navegador.  
**Persistência:** Usa storage do navegador conforme descrito nos efeitos e contratos do módulo.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/preferences/index.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Define a superfície pública do subsistema de preferências por meio de reexports controlados.  
**Símbolos/contratos principais:** `PreferencesDialog`, `PreferencesProvider`, `usePreferences`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `PreferencesDialog`, `PreferencesProvider`, `usePreferences`.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** `src/app/AppProviders.tsx`, `src/pages/painel/widgets/Topbar.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/preferences/preferences.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Define o modelo de preferências visuais, a estratégia de persistência condicionada ao consentimento e a aplicação dessas preferências ao documento.  
**Símbolos/contratos principais:** `COOKIE_CONSENT_STORAGE_KEY`, `ContrastPreference`, `DEFAULT_PREFERENCES`, `DensityPreference`, `MotionPreference`, `PREFERENCES_SESSION_KEY`, `PREFERENCES_STORAGE_KEY`, `PRIVACY_EVENT`, `ThemePreference`, `UiPreferences`, `applyPreferencesToDocument`, `bootstrapPreferences`, `normalizePreferences`, `preferencesConsentEnabled`, `readStoredPreferences`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `COOKIE_CONSENT_STORAGE_KEY`, `ContrastPreference`, `DEFAULT_PREFERENCES`, `DensityPreference`, `MotionPreference`, `PREFERENCES_SESSION_KEY`, `PREFERENCES_STORAGE_KEY`, `PRIVACY_EVENT`, `ThemePreference`, `UiPreferences`, `applyPreferencesToDocument`, `bootstrapPreferences`, `normalizePreferences`, `preferencesConsentEnabled`, `readStoredPreferences`.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** `src/main.tsx`, `src/preferences/preferencesContextValue.ts`  
**Efeitos colaterais:** persistência em localStorage, persistência em sessionStorage, alteração/leitura do DOM, listeners/eventos do navegador, observação de preferências do sistema operacional.  
**Regras e invariantes:** Preferências usam `localStorage` apenas com consentimento `PREFERENCES`; sem consentimento, usam `sessionStorage`.  
**Segurança e permissões:** Persiste somente os dados explicitamente manipulados pelo módulo no storage do navegador.  
**Persistência:** Usa storage do navegador conforme descrito nos efeitos e contratos do módulo.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/preferences/preferencesContextValue.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Declara o contrato do contexto de preferências compartilhado entre provider, hook e consumidores.  
**Símbolos/contratos principais:** `PreferencesContext`, `PreferencesContextValue`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `PreferencesContext`, `PreferencesContextValue`.  
**Dependências:** `src/preferences/preferences.ts` Dependências externas relevantes: `react`.  
**Consumidores:** `src/preferences/PreferencesProvider.tsx`, `src/preferences/usePreferences.ts`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/preferences/preferencesExports.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste automatizado o contrato e as invariantes observáveis associados a preferences Exports.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:path`, `node:url`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/preferences/usePreferences.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Expõe o hook de consumo do contexto de preferências e valida o uso dentro do provider correspondente.  
**Símbolos/contratos principais:** `usePreferences`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `usePreferences`.  
**Dependências:** `src/preferences/preferencesContextValue.ts` Dependências externas relevantes: `react`.  
**Consumidores:** `src/preferences/PreferencesDialog.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

## Serviços transversais

### `src/services/apiClient.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Centraliza o transporte HTTP do frontend, incluindo URL base, credenciais, envelope de resposta, CSRF, retry controlado e downloads binários.  
**Símbolos/contratos principais:** `API_URL`, `ApiHttpError`, `ApiNetworkError`, `adoptCsrfToken`, `apiBlob`, `apiRequest`, `ensureCsrfToken`, `isConflict`, `isCsrfError`, `isNotFound`, `isSessionError`, `resetCsrfState`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `API_URL`, `ApiHttpError`, `ApiNetworkError`, `adoptCsrfToken`, `apiBlob`, `apiRequest`, `ensureCsrfToken`, `isConflict`, `isCsrfError`, `isNotFound`, `isSessionError`, `resetCsrfState`.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** `src/components/privacy/CookieBanner.tsx`, `src/pages/auth/AuthPage.tsx`, `src/pages/auth/ForgotPasswordPage.tsx`, `src/pages/auth/LoginPage.tsx`, `src/pages/auth/PasswordChangePage.tsx`, `src/pages/auth/RegisterPage.tsx`, `src/pages/auth/ResetPasswordPage.tsx`, `src/pages/form/services/atendimentoForm.service.ts`, `src/pages/painel/services/action-availability.service.ts`, `src/pages/painel/services/admin.service.ts`, `src/pages/painel/services/atendimento.service.ts`, `src/pages/painel/services/commercial.service.ts`, `src/pages/painel/services/guarantee.service.ts`, `src/pages/painel/services/permission.service.ts`, `src/pages/painel/services/technical.service.ts`, `src/pages/painel/widgets/FinancialCard.tsx`, `src/pages/painel/widgets/GarantiasPanel.tsx`, `src/pages/painel/widgets/GuaranteeCard.tsx`, `src/pages/painel/widgets/TicketPanel.tsx`, `src/services/`  
**Efeitos colaterais:** requisições HTTP, alteração/leitura do DOM, processamento de arquivos/FormData, download/objetos URL.  
**Regras e invariantes:** Somente um retry automático é executado para erro CSRF reconhecido; não há retry genérico de operações.  
**Segurança e permissões:** Participa do fluxo de proteção csrf do cliente http; envia credenciais do navegador nas requisições configuradas; envia dados multipart sem serializar arquivos como json.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/services/auth.service.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Encapsula os contratos HTTP de autenticação, sessão, logout e alteração/recuperação de senha e sincroniza o estado local de CSRF.  
**Símbolos/contratos principais:** `AuthBootstrap`, `AuthResult`, `AuthStatus`, `CargoSessao`, `PerfilSessaoGlobal`, `bootstrapAuth`, `changePassword`, `getAuthStatus`, `getSession`, `login`, `logout`, `register`, `requestPasswordRecovery`, `resetPassword`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `AuthBootstrap`, `AuthResult`, `AuthStatus`, `CargoSessao`, `PerfilSessaoGlobal`, `bootstrapAuth`, `changePassword`, `getAuthStatus`, `getSession`, `login`, `logout`, `register`, `requestPasswordRecovery`, `resetPassword`.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** requisições HTTP.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Participa do fluxo de proteção csrf do cliente http.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/shared/auth/navigation.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste automatizado o contrato e as invariantes observáveis associados a navigation.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** `src/shared/auth/navigation.ts` Dependências externas relevantes: `node:assert`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Restringe destinos de redirecionamento a rotas internas aceitas; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/shared/auth/navigation.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Valida destinos internos de navegação para impedir redirecionamentos externos por parâmetros de retorno.  
**Símbolos/contratos principais:** `NEW_ATENDIMENTO_PATH`, `atendimentoDestination`, `safeReturnTo`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `NEW_ATENDIMENTO_PATH`, `atendimentoDestination`, `safeReturnTo`.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** `src/pages/auth/AuthPage.tsx`, `src/pages/home/HomePage.tsx`, `src/shared/auth/navigation.contract.test.ts`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Restringe destinos de redirecionamento a rotas internas aceitas.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/shared/domain/atendimento.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste automatizado o contrato e as invariantes observáveis associados a atendimento.  
**Símbolos/contratos principais:** `EstadoAtendimento`, `Gravidade`, `ProprietarioReferencia`  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/shared/domain/atendimento.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Define contratos, funções ou utilidades TypeScript associados a atendimento.  
**Símbolos/contratos principais:** `EstadoAtendimento`, `Gravidade`, `NivelGravidade`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `EstadoAtendimento`, `Gravidade`, `NivelGravidade`.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** `src/pages/form/types/formPage.types.ts`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/shared/domain/owner.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Define contratos, funções ou utilidades TypeScript associados a owner.  
**Símbolos/contratos principais:** `ProprietarioReferencia`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `ProprietarioReferencia`.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** `src/pages/form/types/formPage.types.ts`, `src/pages/painel/types/homePanel.types.ts`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/shared/domain/session.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste automatizado o contrato e as invariantes observáveis associados a session.  
**Símbolos/contratos principais:** `AccountStatus`, `Cargo`, `CargoSessao`, `PerfilSessaoCompartilhado`  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/shared/domain/session.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Define contratos, funções ou utilidades TypeScript associados a session.  
**Símbolos/contratos principais:** `AccountStatus`, `Cargo`, `PerfilSessaoCompartilhado`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `AccountStatus`, `Cargo`, `PerfilSessaoCompartilhado`.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** `src/pages/form/types/formPage.types.ts`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

## Primitivas internas de UI

### `src/ui/Button.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente React Button e coordena sua responsabilidade de interface no fluxo em que é consumido.  
**Símbolos/contratos principais:** `Button`, `ButtonProps`, `ButtonSize`, `ButtonVariant`  
**Entradas e saídas:** Entrada: props e estado/contextos React. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/ui/ui.module.css` Dependências externas relevantes: `react`.  
**Consumidores:** `src/ui/Drawer.tsx`, `src/ui/Modal.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/ui/Drawer.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente React Drawer e coordena sua responsabilidade de interface no fluxo em que é consumido.  
**Símbolos/contratos principais:** `Drawer`  
**Entradas e saídas:** Entrada: props e estado/contextos React. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/ui/Button.tsx`, `src/ui/Typography.tsx`, `src/ui/overlayFocus.ts`, `src/ui/ui.module.css` Dependências externas relevantes: `react`, `react-dom`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** alteração/leitura do DOM.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/ui/Fields.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente React Fields e coordena sua responsabilidade de interface no fluxo em que é consumido.  
**Símbolos/contratos principais:** `CheckboxField`, `EmailField`, `FileField`, `PasswordField`, `SearchField`, `SelectField`, `TextField`, `TextareaField`  
**Entradas e saídas:** Entrada: props e estado/contextos React. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/ui/ui.module.css`  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O arquivo possui alta concentração de responsabilidades visuais; mudanças devem preservar os contratos de estrutura protegidos pelos testes existentes.

### `src/ui/Modal.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente React Modal e coordena sua responsabilidade de interface no fluxo em que é consumido.  
**Símbolos/contratos principais:** `ConfirmDialog`, `Modal`  
**Entradas e saídas:** Entrada: props e estado/contextos React. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/ui/Button.tsx`, `src/ui/Typography.tsx`, `src/ui/overlayFocus.ts`, `src/ui/modalContext.ts`, `src/ui/ui.module.css` Dependências externas relevantes: `react-dom`.  
**Consumidores:** `src/ui/WizenDialog.tsx`  
**Efeitos colaterais:** alteração/leitura do DOM.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/ui/Notice.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente React Notice e coordena sua responsabilidade de interface no fluxo em que é consumido.  
**Símbolos/contratos principais:** `Notice`  
**Entradas e saídas:** Entrada: props e estado/contextos React. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/ui/ui.module.css` Dependências externas relevantes: `react`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/ui/Typography.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente React Typography e coordena sua responsabilidade de interface no fluxo em que é consumido.  
**Símbolos/contratos principais:** `Heading`, `MinorTitle`, `PageTitle`, `SectionTitle`, `SubsectionTitle`  
**Entradas e saídas:** Entrada: props e estado/contextos React. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/ui/ui.module.css` Dependências externas relevantes: `react`.  
**Consumidores:** `src/ui/Drawer.tsx`, `src/ui/Modal.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/ui/WizenDialog.tsx`

**Tipo:** `tsx`.  
**Responsabilidade:** Implementa o componente React WizenDialog e coordena sua responsabilidade de interface no fluxo em que é consumido.  
**Símbolos/contratos principais:** `WizenDialog`, `WizenDialogProps`  
**Entradas e saídas:** Entrada: props e estado/contextos React. Saída: árvore React renderizada e callbacks/efeitos definidos pelo componente.  
**Dependências:** `src/ui/Modal.tsx` Dependências externas relevantes: `react`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/ui/index.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Define contratos, funções ou utilidades TypeScript associados a index.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada/saída: valores internos consumidos por imports do módulo; não há export nomeado identificado.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/ui/modalContext.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Define contratos, funções ou utilidades TypeScript associados a modal Context.  
**Símbolos/contratos principais:** `ModalContext`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `ModalContext`.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `react`.  
**Consumidores:** `src/ui/Modal.tsx`, `src/ui/useInsideModal.ts`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/ui/overlay-behavior.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste automatizado o contrato e as invariantes observáveis associados a overlay behavior.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/ui/overlayFocus.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Define contratos, funções ou utilidades TypeScript associados a overlay Focus.  
**Símbolos/contratos principais:** `OVERLAY_FOCUSABLE`, `useOverlayFocus`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `OVERLAY_FOCUSABLE`, `useOverlayFocus`.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** `src/ui/Drawer.tsx`, `src/ui/Modal.tsx`  
**Efeitos colaterais:** alteração/leitura do DOM, listeners/eventos do navegador.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/ui/ui.module.css`

**Tipo:** `css`.  
**Responsabilidade:** Define estilos CSS Module de propriedade de ui, mantendo escopo local para a composição visual correspondente.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: seletores/classes/tokens consumidos pelo CSS ou por componentes. Saída: regras de apresentação aplicadas pelo navegador.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** `src/ui/Button.tsx`, `src/ui/Drawer.tsx`, `src/ui/Fields.tsx`, `src/ui/Modal.tsx`, `src/ui/Notice.tsx`, `src/ui/Typography.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Escopo de classes local ao módulo CSS; consumidores importam o objeto de classes gerado pelo bundler.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/ui/useInsideModal.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Define contratos, funções ou utilidades TypeScript associados a use Inside Modal.  
**Símbolos/contratos principais:** `useInsideModal`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `useInsideModal`.  
**Dependências:** `src/ui/modalContext.ts` Dependências externas relevantes: `react`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

## Fonte transversal

### `src/config/physicalLocation.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Lê e normaliza a configuração pública do local físico exibido em avisos e fluxos que dependem de atendimento presencial.  
**Símbolos/contratos principais:** `PhysicalLocation`, `getPhysicalLocation`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `PhysicalLocation`, `getPhysicalLocation`.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** `src/components/physical/PhysicalLocationNotice.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/index.css`

**Tipo:** `css`.  
**Responsabilidade:** Compõe os estilos globais, tokens e regras de base carregados no bootstrap da aplicação.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: seletores/classes/tokens consumidos pelo CSS ou por componentes. Saída: regras de apresentação aplicadas pelo navegador.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** `src/main.tsx`  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/utils/isLogado.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Fornece compatibilidade para consumidores legados que precisam testar a existência de uma sessão por meio do serviço de autenticação.  
**Símbolos/contratos principais:** `default` (símbolo principal do módulo); `IsLogado`  
**Entradas e saídas:** Entrada/saída: contratos definidos pelos exports do módulo, incluindo `IsLogado`.  
**Dependências:** `None`  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Envia credenciais do navegador nas requisições configuradas.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/vite-env.d.ts`

**Tipo:** `ts`.  
**Responsabilidade:** Define contratos, funções ou utilidades TypeScript associados a vite env.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada/saída: valores internos consumidos por imports do módulo; não há export nomeado identificado.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

## Testes transversais

### `src/architecture-audit.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste de contrato restrições estruturais e de infraestrutura relacionadas a architecture audit.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/button-colors.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste automatizado o contrato e as invariantes observáveis associados a button colors.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/css-audit.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste de contrato a estrutura de estilos, layout ou design associada a css audit, evitando regressões observáveis na base de código.  
**Símbolos/contratos principais:** `Panel`  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** `None` Dependências externas relevantes: `node:assert`, `node:child_process`, `node:fs`, `node:os`, `node:path`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/css-widgets-contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste de contrato a estrutura de estilos, layout ou design associada a css widgets contract, evitando regressões observáveis na base de código.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:path`, `node:url`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/lint-regressions.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste automatizado o contrato e as invariantes observáveis associados a lint regressions.  
**Símbolos/contratos principais:** `useInsideModal`, `usePermissions`, `usePreferences`  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Condiciona comportamento/visibilidade por permissões consultadas em tempo de execução; envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/modal-form-layout.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste automatizado o contrato e as invariantes observáveis associados a modal form layout.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/people-management-layout.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste automatizado o contrato e as invariantes observáveis associados a people management layout.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/pessoas-css-contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste de contrato a estrutura de estilos, layout ou design associada a pessoas css contract, evitando regressões observáveis na base de código.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:path`, `node:url`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/public-shell-css-contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste de contrato a estrutura de estilos, layout ou design associada a public shell css contract, evitando regressões observáveis na base de código.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/test-config.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste de contrato restrições estruturais e de infraestrutura relacionadas a test config.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:fs`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/test-harness.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste automatizado o contrato e as invariantes observáveis associados a test harness.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

### `src/test-infrastructure-portability.contract.test.ts`

**Tipo:** `ts` — teste de contrato/unidade.  
**Responsabilidade:** Protege por teste de contrato restrições estruturais e de infraestrutura relacionadas a test infrastructure portability.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: código-fonte/arquivos ou funções sob teste. Saída: assertions do runner Node; falhas sinalizam quebra do contrato protegido.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual. Dependências externas relevantes: `node:assert`, `node:child_process`, `node:fs`, `node:os`, `node:path`, `node:test`.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData.  
**Regras e invariantes:** Arquivo de teste; não integra o bundle de produção.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json; não executa regra de autorização de produção; valida contrato por assertions.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O teste usa contrato textual/estrutural quando lê arquivos diretamente; mudanças equivalentes de formatação podem exigir atualização do contrato sem significar regressão funcional.

## Scripts de manutenção e auditoria

### `scripts/architecture_audit.py`

**Tipo:** `py`.  
**Responsabilidade:** Audita fronteiras arquiteturais do frontend, incluindo imports proibidos, fetch direto, colisões de nomes e arquivos excessivamente grandes.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: árvore de arquivos e argumentos definidos pelo script. Saída: relatório de auditoria ou alterações de arquivos, conforme o comando.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** saída de console, leitura/escrita de arquivos.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `scripts/css_audit.py`

**Tipo:** `py`.  
**Responsabilidade:** Audita referências de CSS Modules, tokens, cores literais, variáveis e consistência do design system, com parser opcional tinycss2.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: árvore de arquivos e argumentos definidos pelo script. Saída: relatório de auditoria ou alterações de arquivos, conforme o comando.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** processamento de arquivos/FormData, leitura/escrita de arquivos.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Envia dados multipart sem serializar arquivos como json.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `scripts/rewrite_panel_style_imports.py`

**Tipo:** `py`.  
**Responsabilidade:** Reescreve imports de estilos do painel conforme o mapa de ownership produzido pelo utilitário de divisão de CSS.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: árvore de arquivos e argumentos definidos pelo script. Saída: relatório de auditoria ou alterações de arquivos, conforme o comando.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** leitura/escrita de arquivos.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O script reescreve imports de arquivos TSX; recomenda-se revisão de diff e execução das auditorias após o uso.

### `scripts/split_panel_css.py`

**Tipo:** `py`.  
**Responsabilidade:** Analisa e separa regras do antigo módulo agregado de widgets em módulos CSS por domínio segundo um mapa explícito de ownership.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: árvore de arquivos e argumentos definidos pelo script. Saída: relatório de auditoria ou alterações de arquivos, conforme o comando.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** leitura/escrita de arquivos.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** O script escreve módulos CSS; deve ser executado somente com a árvore de estilos esperada e com `tinycss2` disponível.

## Assets

### `public/favicon.svg`

**Tipo:** `svg`.  
**Responsabilidade:** Fornece o ícone vetorial público referenciado pelo shell HTML.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: nenhuma em tempo de execução. Saída: recurso estático carregado por import, URL pública ou CSS.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `public/icons.svg`

**Tipo:** `svg`.  
**Responsabilidade:** Agrupa símbolos vetoriais públicos que podem ser reutilizados pela interface.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: nenhuma em tempo de execução. Saída: recurso estático carregado por import, URL pública ou CSS.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/assets/Logo.png`

**Tipo:** `png`.  
**Responsabilidade:** Asset estático PNG utilizado pela interface ou disponibilizado publicamente.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: nenhuma em tempo de execução. Saída: recurso estático carregado por import, URL pública ou CSS.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/assets/fundo.jpg`

**Tipo:** `jpg`.  
**Responsabilidade:** Asset estático JPG utilizado pela interface ou disponibilizado publicamente.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: nenhuma em tempo de execução. Saída: recurso estático carregado por import, URL pública ou CSS.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/assets/hero.png`

**Tipo:** `png`.  
**Responsabilidade:** Asset estático PNG utilizado pela interface ou disponibilizado publicamente.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: nenhuma em tempo de execução. Saída: recurso estático carregado por import, URL pública ou CSS.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/assets/logowpp.png`

**Tipo:** `png`.  
**Responsabilidade:** Asset estático PNG utilizado pela interface ou disponibilizado publicamente.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: nenhuma em tempo de execução. Saída: recurso estático carregado por import, URL pública ou CSS.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/assets/placasolar.png`

**Tipo:** `png`.  
**Responsabilidade:** Asset estático PNG utilizado pela interface ou disponibilizado publicamente.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: nenhuma em tempo de execução. Saída: recurso estático carregado por import, URL pública ou CSS.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/assets/react.svg`

**Tipo:** `svg`.  
**Responsabilidade:** Asset estático SVG utilizado pela interface ou disponibilizado publicamente.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: nenhuma em tempo de execução. Saída: recurso estático carregado por import, URL pública ou CSS.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/assets/solar-panels-bg.jpg`

**Tipo:** `jpg`.  
**Responsabilidade:** Asset estático JPG utilizado pela interface ou disponibilizado publicamente.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: nenhuma em tempo de execução. Saída: recurso estático carregado por import, URL pública ou CSS.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/assets/vite.svg`

**Tipo:** `svg`.  
**Responsabilidade:** Asset estático SVG utilizado pela interface ou disponibilizado publicamente.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: nenhuma em tempo de execução. Saída: recurso estático carregado por import, URL pública ou CSS.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/assets/wizen-atendimento-brand.png`

**Tipo:** `png`.  
**Responsabilidade:** Asset estático PNG utilizado pela interface ou disponibilizado publicamente.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: nenhuma em tempo de execução. Saída: recurso estático carregado por import, URL pública ou CSS.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/assets/wizen-atendimento-logo-crop.png`

**Tipo:** `png`.  
**Responsabilidade:** Asset estático PNG utilizado pela interface ou disponibilizado publicamente.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: nenhuma em tempo de execução. Saída: recurso estático carregado por import, URL pública ou CSS.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/assets/wizen-solucoes-brand.png`

**Tipo:** `png`.  
**Responsabilidade:** Asset estático PNG utilizado pela interface ou disponibilizado publicamente.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: nenhuma em tempo de execução. Saída: recurso estático carregado por import, URL pública ou CSS.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.

### `src/assets/wizen-solucoes-logo-crop.png`

**Tipo:** `png`.  
**Responsabilidade:** Asset estático PNG utilizado pela interface ou disponibilizado publicamente.  
**Símbolos/contratos principais:** Nenhum export nomeado identificado; o arquivo atua por side effect, configuração, asset ou export default.  
**Entradas e saídas:** Entrada: nenhuma em tempo de execução. Saída: recurso estático carregado por import, URL pública ou CSS.  
**Dependências:** O arquivo não possui dependência interna resolvível por import na base atual.  
**Consumidores:** Não existe consumidor interno por import no grafo da base atual; o arquivo atua como entrypoint, teste, configuração, asset ou módulo isolado conforme sua função.  
**Efeitos colaterais:** O arquivo não executa diretamente I/O, HTTP, storage ou manipulação do DOM; efeitos adicionais podem ocorrer apenas por dependências consumidas.  
**Regras e invariantes:** Regras e invariantes específicas permanecem expressas pelos tipos, testes e consumidores do módulo; nenhuma regra adicional independente foi identificada.  
**Segurança e permissões:** Nenhuma regra de segurança/autorização específica é implementada neste arquivo além das garantias fornecidas pelos módulos que ele consome.  
**Persistência:** Não implementa persistência própria de banco; persistência remota, quando há HTTP, pertence ao serviço externo não presente nesta base.  
**Manutenção:** Manter o contrato público e os consumidores identificados; alterações devem ser verificadas por lint, typecheck, testes e auditorias configuradas quando aplicáveis.



## Atualização de privacidade

O `CookieBanner` não consulta catálogo nem envia consentimento ao backend; registra apenas a escolha local de persistência das preferências visuais. Os documentos do rodapé são arquivos estáticos em `public/legal/`. Não há painel administrativo de políticas nem página de visualização dinâmica.
