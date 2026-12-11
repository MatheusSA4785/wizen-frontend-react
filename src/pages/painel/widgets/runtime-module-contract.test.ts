/**
 * Protege por teste de contrato restrições estruturais e de infraestrutura relacionadas a runtime module contract.
 *
 * @remarks
 * Integrações de biblioteca: `node:assert`, `node:fs`, `node:test`. Efeitos observáveis: processamento de arquivos/FormData. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const contextualUrl = new URL("./contextualUi.logic.ts", import.meta.url);
const guaranteeServiceUrl = new URL(
  "../services/guarantee.service.ts",
  import.meta.url,
);

test("FinancialCard runtime dependency is exported", async () => {
  const source = await readFile(contextualUrl, "utf8");
  assert.match(source, /export\s+function\s+canCreateBudgetVersion\s*\(/);
});

test("GarantiasPanel runtime search dependencies are exported", async () => {
  const source = await readFile(guaranteeServiceUrl, "utf8");
  assert.match(source, /export\s+function\s+buscarGarantias\s*\(/);
  assert.match(source, /export\s+function\s+buscarOfertasGarantia\s*\(/);
  assert.match(
    source,
    /export\s+function\s+buscarSinistrosAdministrativos\s*\(/,
  );
});
