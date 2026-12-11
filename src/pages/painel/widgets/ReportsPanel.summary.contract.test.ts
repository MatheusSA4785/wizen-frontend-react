/**
 * Protege por teste automatizado o contrato e as invariantes observáveis associados a Reports Panel.summary.
 *
 * @remarks
 * Integrações de biblioteca: `node:assert`, `node:fs`, `node:test`. Efeitos observáveis: processamento de arquivos/FormData. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("relatório lê as chaves oficiais G1..G5 do resumo retornado pelo backend", async () => {
  const source = await readFile(
    new URL("./reportMetrics.ts", import.meta.url),
    "utf8",
  );

  assert.match(
    source,
    /porGravidade\?\.\[`G\$\{level\}`\]/,
    "o backend retorna porGravidade com chaves G1..G5; o cálculo deve consultar exatamente esse contrato",
  );
});
