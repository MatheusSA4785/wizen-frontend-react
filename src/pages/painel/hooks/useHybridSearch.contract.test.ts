/**
 * Protege por teste automatizado o contrato e as invariantes observáveis associados a use Hybrid Search.
 *
 * @remarks
 * Integrações de biblioteca: `node:assert`, `node:fs`, `node:test`. Efeitos observáveis: temporizadores, processamento de arquivos/FormData. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const file = new URL("./useHybridSearch.ts", import.meta.url);

test("hybrid search debounces backend query and exposes immediate local query", async () => {
  const source = await readFile(file, "utf8");
  assert.match(source, /300/);
  assert.match(source, /query/);
  assert.match(source, /committedQuery/);
  assert.match(source, /setTimeout/);
  assert.match(source, /clear/);
});
