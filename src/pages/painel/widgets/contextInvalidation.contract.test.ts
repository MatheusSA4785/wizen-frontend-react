/**
 * Protege por teste automatizado o contrato e as invariantes observáveis associados a context Invalidation.
 *
 * @remarks
 * Integrações de biblioteca: `node:assert`, `node:fs`, `node:test`. Efeitos observáveis: processamento de arquivos/FormData. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const financialFile = new URL("./FinancialCard.tsx", import.meta.url);
const guaranteeFile = new URL("./GuaranteeCard.tsx", import.meta.url);
const claimsFile = new URL("./GarantiasPanel.tsx", import.meta.url);

async function source(url: URL) {
  return readFile(url, "utf8");
}

test("FinancialCard reloads data and contextual actions after HTTP 409", async () => {
  const text = await source(financialFile);
  assert.match(text, /isConflict/);
  assert.match(text, /if \(isConflict\(cause\)\)/);
  assert.match(text, /paymentActions\.reload\(\)/);
  assert.match(text, /reloadAtendimentoActions\(\)/);
});

test("GuaranteeCard reloads data and contextual actions after HTTP 409", async () => {
  const text = await source(guaranteeFile);
  assert.match(text, /isConflict/);
  assert.match(text, /if \(isConflict\(cause\)\)/);
  assert.match(text, /reloadAtendimentoActions\(\)/);
});

test("GarantiasPanel invalidates its contextual maps after HTTP 409", async () => {
  const text = await source(claimsFile);
  assert.match(text, /isConflict/);
  assert.match(text, /if \(isConflict\(cause\)\)/);
  assert.match(text, /setVersion\(\(current\) => current \+ 1\)/);
});

test("GuaranteeCard never renders accept or cancel controls for terminal offers", async () => {
  const text = await source(
    new URL("./guarantees/CoverageActions.tsx", import.meta.url),
  );
  assert.match(text, /item\.status === "OFERECIDA" && canAcceptOwn/);
  assert.match(
    text,
    /\["OFERECIDA", "AGUARDANDO_PAGAMENTO"\]\.includes\(item\.status\) && canCancel/,
  );
});
