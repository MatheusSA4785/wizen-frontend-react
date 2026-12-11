/**
 * Protege por teste automatizado o contrato e as invariantes observáveis associados a technical contracts.
 *
 * @remarks
 * Integrações de biblioteca: `node:assert`, `node:fs`, `node:test`. Efeitos observáveis: processamento de arquivos/FormData. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const contractsUrl = new URL("./technical.contracts.ts", import.meta.url);
const serviceUrl = new URL("./technical.service.ts", import.meta.url);
const widgetUrl = new URL("../widgets/TechnicalFlowCards.tsx", import.meta.url);

test("technical flow models the backend request/response contracts explicitly", async () => {
  const [contracts, service] = await Promise.all([
    readFile(contractsUrl, "utf8").catch(() => ""),
    readFile(serviceUrl, "utf8"),
  ]);

  for (const name of [
    "DiagnosticoInput",
    "DiagnosticoDto",
    "ManutencaoInput",
    "ManutencaoDto",
    "InviabilidadeInput",
    "InviabilidadeDto",
    "DevolucaoInput",
    "DevolucaoDto",
  ]) {
    assert.match(contracts, new RegExp(`export (?:type|interface) ${name}\\b`));
  }

  assert.doesNotMatch(service, /Record<string,\s*unknown>/);
  assert.match(service, /payload:\s*DiagnosticoInput/);
  assert.match(service, /payload:\s*ManutencaoInput/);
  assert.match(service, /payload:\s*InviabilidadeInput/);
  assert.match(service, /payload:\s*DevolucaoInput/);
});

test("technical UI renders known DTO fields instead of reflecting arbitrary response objects", async () => {
  const widget = await readFile(widgetUrl, "utf8");
  assert.doesNotMatch(widget, /Object\.entries\(record\)/);
  assert.match(widget, /TechnicalRecordDetails/);
});
