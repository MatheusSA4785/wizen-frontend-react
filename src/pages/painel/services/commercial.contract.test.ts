/**
 * Protege por teste automatizado o contrato e as invariantes observáveis associados a commercial.
 *
 * @remarks
 * Integrações de biblioteca: `node:assert`, `node:test`. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import test from "node:test";
import { repairChargeReissuePath } from "./commercial.contract.ts";

test("builds repair charge reissue endpoint", () => {
  assert.equal(
    repairChargeReissuePath(91),
    "/pagamentos/orcamentos/91/reemissao",
  );
});
