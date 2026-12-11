/**
 * Protege por teste automatizado o contrato e as invariantes observáveis associados a Guarantee Card.structure.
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

test("GuaranteeCard orchestrates focused summary and coverage actions", () => {
  const card = source("../GuaranteeCard.tsx");
  for (const component of ["GuaranteeSummary", "CoverageActions"]) {
    assert.match(card, new RegExp(`import\\s+\\{?\\s*${component}`));
    assert.match(card, new RegExp(`<${component}`));
  }
  const actions = source("./CoverageActions.tsx");
  assert.match(actions, /PaymentStatus/);
  assert.match(actions, /<PaymentStatus/);
});

test("GuaranteeCard presentation children do not import domain services", () => {
  for (const file of [
    "./GuaranteeSummary.tsx",
    "./CoverageActions.tsx",
    "./PaymentStatus.tsx",
  ]) {
    assert.doesNotMatch(
      source(file),
      /services\/(?:guarantee|commercial)\.service/,
    );
  }
});
