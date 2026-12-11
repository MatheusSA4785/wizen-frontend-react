# Operação e manutenção do WIZEN Frontend

## Pré-requisitos

A aplicação é gerenciada por npm e compilada por Vite/TypeScript. A árvore de dependências exata está registrada em `package-lock.json`. Python 3 é necessário para as auditorias de arquitetura e CSS e para os utilitários de manutenção presentes em `scripts/`.

O script `css_audit.py` funciona com parser alternativo baseado na biblioteca padrão quando `tinycss2` não está disponível. `split_panel_css.py`, por outro lado, importa `tinycss2` diretamente e exige essa dependência para a operação de divisão de estilos.

## Instalação de dependências

Instalação normal:

```bash
npm ci
```

A base contém `wizen-npm-cache/`, que pode atender uma instalação offline quando todas as versões do lockfile estiverem presentes:

```bash
npm ci --offline --cache ./wizen-npm-cache
```

`node_modules/` é dependência local de execução das ferramentas e não integra a base versionada.

## Desenvolvimento

```bash
npm run dev
```

O servidor Vite usa `0.0.0.0` como host e a porta definida em `vite.config.ts`. Requisições com prefixo `/api` podem ser encaminhadas ao serviço configurado em `WIZEN_PROXY_TARGET`; o rewrite remove o prefixo antes de encaminhar. Para usar o proxy, o frontend deve apontar `VITE_API_URL` para `/api`.

## Variáveis de ambiente

A aplicação lê as seguintes variáveis públicas:

- `VITE_APP_NAME`
- `VITE_COMPANY_NAME`
- `VITE_ENV`
- `VITE_API_URL`
- `VITE_PHYSICAL_LOCATION_NAME`
- `VITE_PHYSICAL_LOCATION_KIND`
- `VITE_PHYSICAL_LOCATION_ADDRESS`
- `VITE_PHYSICAL_LOCATION_CITY`
- `VITE_PHYSICAL_LOCATION_HOURS`
- `VITE_PHYSICAL_LOCATION_PHONE`
- `VITE_PHYSICAL_LOCATION_MAP_URL`

A configuração do processo Vite também lê `WIZEN_PROXY_TARGET`. O arquivo `.env.example` serve como referência de configuração. Variáveis prefixadas por `VITE_` são públicas no bundle do navegador e não devem receber segredos.

## Build e typecheck

```bash
npm run build
```

O comando executa `tsc -b && vite build`. O primeiro estágio verifica tipos e referências TypeScript sem emitir o bundle da aplicação; o segundo gera os artefatos Vite. `dist/` é saída gerada e não deve ser usado como fonte para manutenção do código.

Typecheck isolado, quando necessário:

```bash
npx tsc -b
```

## Lint

```bash
npm run lint
```

A configuração aplica as recomendações do ESLint, TypeScript ESLint, React Hooks e React Refresh aos arquivos TypeScript/TSX e ignora `dist/`.

## Testes

```bash
npm test
```

O script executa:

```text
node --experimental-strip-types --test "src/**/*.test.ts"
```

A suíte contém testes unitários e testes de contrato. Muitos contratos inspecionam o texto dos módulos ou arquivos CSS, portanto mudanças puramente estruturais podem exigir revisão das expectativas textuais. Falhas devem ser avaliadas contra a intenção do contrato antes de alterar a produção apenas para satisfazer uma expressão regular.

## Auditoria de arquitetura

```bash
npm run audit:architecture
```

`architecture_audit.py` percorre fontes TypeScript/TSX de produção e verifica, entre outros pontos:

- chamadas diretas a `fetch` fora de `apiClient.ts`;
- imports proibidos de primitivas internas do design system;
- colisões de basename;
- uso de `console.log` em produção;
- presença do cliente legado sob `src/res`, caso volte a existir;
- módulos TSX e CSS com volume acima dos limites informativos definidos pelo script.

O comando retorna status diferente de zero quando encontra violações classificadas como críticas pelo próprio script.

## Auditoria de CSS

```bash
npm run audit:css
```

`css_audit.py` compara imports de CSS Modules com classes referenciadas, acompanha definições e usos de variáveis CSS, localiza cores literais e verifica contratos do design system, incluindo tokens de severidade e temas. O relatório é emitido pelo próprio script no terminal/arquivos definidos por seus argumentos.

## Utilitários mutáveis de CSS

### `scripts/split_panel_css.py`

Esse script lê o módulo agregado esperado no painel, classifica seletores por ownership de componentes e grava módulos CSS separados. A operação pressupõe a estrutura e os mapas codificados no script. Como há escrita em arquivos, recomenda-se executar apenas sobre uma cópia versionada e revisar o diff antes de manter o resultado.

### `scripts/rewrite_panel_style_imports.py`

Esse script usa o mapa fornecido por `split_panel_css.py` para substituir imports do antigo módulo de widgets por imports dos módulos de domínio. O script também grava arquivos TSX e deve ser seguido por lint, typecheck, testes e auditorias.

## Assets

Assets importados pelo código ficam em `src/assets/`. Recursos disponíveis diretamente pelo servidor Vite ficam em `public/`. Arquivos binários não devem ser editados como texto. Os SVGs públicos podem ser versionados como XML, mas sua função é de recurso visual.

## Logs e observabilidade

Não existe subsistema próprio de telemetria ou observabilidade configurado nesta base. A auditoria arquitetural trata `console.log` em fonte de produção como ocorrência a ser reportada. Erros de interface são apresentados por componentes de aviso/toast e pelos estados locais dos fluxos.

## Deploy

Não há manifesto de container, workflow de CI/CD, configuração de servidor web de produção ou infraestrutura como código nesta base. O comando de build produz arquivos estáticos em `dist/`; a estratégia de hospedagem desses arquivos precisa ser definida no ambiente de implantação externo.

## Troubleshooting baseado no código

### Requisições não chegam ao serviço em desenvolvimento

Verificar `VITE_API_URL` e, quando `/api` for utilizado, `WIZEN_PROXY_TARGET`. O proxy remove `/api` antes do encaminhamento; um serviço configurado esperando o prefixo completo exige ajuste da configuração, não do `apiClient` por suposição.

### Erros CSRF em operações mutáveis

O cliente obtém `/auth/csrf` automaticamente. Um 403 reconhecido como CSRF provoca uma única renovação. Persistência do erro após a renovação indica que o contrato do serviço externo, a sessão ou a origem da requisição precisam ser verificados; o cliente não executa retries adicionais.

### Ações ausentes no painel

A visibilidade depende de permissões consultadas e, em vários domínios, de ações contextuais. Erros de consulta deixam as ações ocultas e o painel oferece nova tentativa. O cargo exibido na sessão não deve ser usado para inferir manualmente a permissão ausente.

### Preferências não persistem entre sessões

Persistência em `localStorage` depende de consentimento para a categoria `PREFERENCES`. Sem consentimento, a preferência fica em `sessionStorage` por design. Verificar o estado do consentimento antes de tratar esse comportamento como falha.

### Teste de contrato falha após mudança visual

Localizar a assertion e identificar se o contrato protege estrutura necessária, boundary de módulo ou apenas uma forma textual antiga. Atualizar o teste somente quando o novo código preservar conscientemente a invariável pretendida.


## Publicação dos documentos legais

O build copia `public/legal/` para a raiz pública do artefato Vite. O rodapé referencia `/legal/privacidade.html`, `/legal/termos-de-uso.html` e `/legal/cookies-e-armazenamento.html`. Confirme que a hospedagem serve esses caminhos e não bloqueia HTML estático. As páginas entregues nesta revisão exibem aviso de minuta e placeholders: preencher os campos, validar com jurídico e retirar o aviso de revisão somente depois da aprovação formal. Não há dependência de endpoint de políticas do backend.
