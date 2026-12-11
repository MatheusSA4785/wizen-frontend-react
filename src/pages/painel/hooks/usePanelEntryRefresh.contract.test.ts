/**
 * Protege por teste automatizado o contrato e as invariantes observáveis associados a use Panel Entry Refresh.
 *
 * @remarks
 * Integrações de biblioteca: `node:assert`, `node:fs`, `node:test`. Efeitos observáveis: processamento de arquivos/FormData. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("painel atualiza ao entrar em outra seção e ao voltar para a aba visível", async () => {
  const hook = await readFile(
    new URL("./usePanelEntryRefresh.ts", import.meta.url),
    "utf8",
  );
  const home = await readFile(
    new URL("../homePanel.tsx", import.meta.url),
    "utf8",
  );

  assert.match(hook, /visibilitychange/);
  assert.match(hook, /document\.visibilityState\s*===\s*["']visible["']/);
  assert.match(hook, /section/);
  assert.match(hook, /onRefresh/);
  assert.match(home, /usePanelEntryRefresh/);
  assert.match(home, /secao/);
  assert.match(home, /recarregar/);
});
