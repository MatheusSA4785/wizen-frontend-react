/**
 * Protege por teste de contrato restrições estruturais e de infraestrutura relacionadas a test config.
 *
 * @remarks
 * Integrações de biblioteca: `node:assert`, `node:fs`, `node:test`. Efeitos observáveis: processamento de arquivos/FormData. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const tsconfig = new URL("../tsconfig.app.json", import.meta.url);

test("browser TypeScript build excludes native Node test files", async () => {
  const source = await readFile(tsconfig, "utf8");
  assert.match(source, /"exclude"\s*:\s*\[\s*"src\/\*\*\/\*\.test\.ts"\s*\]/);
});
