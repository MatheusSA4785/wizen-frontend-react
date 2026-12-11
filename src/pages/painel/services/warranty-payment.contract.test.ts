/**
 * Protege por teste automatizado o contrato e as invariantes observáveis associados a warranty payment.
 *
 * @remarks
 * Integrações de biblioteca: `node:assert`, `node:fs`, `node:test`. Efeitos observáveis: processamento de arquivos/FormData. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const contract = new URL("./commercial.contract.ts", import.meta.url);
const service = new URL("./commercial.service.ts", import.meta.url);

test("client warranty sandbox payment endpoint is not exposed", async () => {
  const [contractSource, serviceSource] = await Promise.all([
    readFile(contract, "utf8"),
    readFile(service, "utf8"),
  ]);
  assert.doesNotMatch(contractSource, /pagar-garantia/);
  assert.doesNotMatch(serviceSource, /pagarGarantiaSandbox/);
  assert.match(serviceSource, /confirmarPagamentoSandbox/);
});
