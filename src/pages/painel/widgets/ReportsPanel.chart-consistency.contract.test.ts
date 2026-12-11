/**
 * Protege por teste automatizado o contrato e as invariantes observáveis associados a Reports Panel.chart consistency.
 *
 * @remarks
 * Integrações de biblioteca: `node:assert`, `node:fs`, `node:test`, `node:url`. Efeitos observáveis: processamento de arquivos/FormData. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { fileURLToPath } from "node:url";

const source = readFileSync(
  fileURLToPath(new URL("./ReportsPanel.tsx", import.meta.url)),
  "utf8",
);

test("gráfico empresarial usa a mesma série individual de G1 a G5", () => {
  assert.doesNotMatch(source, /cumulativeCount|cumulativePercentage/);
  assert.match(source, /item\.percentage/);
  assert.match(source, /point\.count/);
});
