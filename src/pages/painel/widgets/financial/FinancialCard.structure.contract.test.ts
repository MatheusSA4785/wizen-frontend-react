/**
 * Protege por teste automatizado o contrato e as invariantes observáveis associados a Financial Card.structure.
 *
 * @remarks
 * Integrações de biblioteca: `node:assert`, `node:fs`, `node:test`. Efeitos observáveis: processamento de arquivos/FormData. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

function source(relative: string) {
  return readFileSync(new URL(relative, import.meta.url), "utf8");
}

test("FinancialCard orchestrates focused budget, payment and commercial sections", () => {
  const card = source("../FinancialCard.tsx");
  for (const component of [
    "BudgetSection",
    "PaymentSection",
    "CommercialActions",
  ]) {
    assert.match(card, new RegExp(`import\\s+\\{?\\s*${component}`));
    assert.match(card, new RegExp(`<${component}`));
  }
});

test("financial child sections stay free from service calls", () => {
  for (const file of [
    "./BudgetSection.tsx",
    "./PaymentSection.tsx",
    "./CommercialActions.tsx",
  ]) {
    assert.doesNotMatch(source(file), /services\/commercial\.service/);
  }
});
