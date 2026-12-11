/**
 * Protege por teste automatizado o contrato e as invariantes observáveis associados a Guarantee Card.payment.
 *
 * @remarks
 * Integrações de biblioteca: `node:assert`, `node:fs`, `node:test`. Efeitos observáveis: processamento de arquivos/FormData. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function source(relative: string) {
  return readFile(new URL(relative, import.meta.url), "utf8");
}

test("GuaranteeCard exposes warranty sandbox simulation only to payment admins", async () => {
  const orchestrator = await source("./GuaranteeCard.tsx");
  const payment = await source("./guarantees/PaymentStatus.tsx");
  const combined = `${orchestrator}\n${payment}`;
  assert.match(orchestrator, /PERMISSOES\.MANAGE_PAYMENTS/);
  assert.match(orchestrator, /CONFIRMAR_PAGAMENTO\?\.allowed === true/);
  assert.match(orchestrator, /confirmarPagamentoSandbox/);
  assert.match(payment, /Simular confirma[cç][aã]o/);
  assert.doesNotMatch(combined, /PAY_OWN_WARRANTY/);
  assert.doesNotMatch(combined, /PAGAR_GARANTIA/);
  assert.doesNotMatch(combined, /pagarGarantiaSandbox/);
  assert.doesNotMatch(combined, />\s*Pagar garantia\s*</);
});
