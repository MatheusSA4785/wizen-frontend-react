/**
 * Protege por teste automatizado o contrato e as invariantes observáveis associados a action availability.
 *
 * @remarks
 * Integrações de biblioteca: `node:assert`, `node:test`. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import test from "node:test";
import {
  atendimentoActionsPath,
  garantiaActionsPath,
  pagamentoActionsPath,
  sinistroActionsPath,
} from "./action-availability.contract.ts";

test("builds exact contextual action endpoints", () => {
  assert.equal(atendimentoActionsPath(42), "/atendimento/42/actions");
  assert.equal(garantiaActionsPath(5), "/garantias/5/actions");
  assert.equal(sinistroActionsPath(6), "/garantias/sinistros/6/actions");
  assert.equal(pagamentoActionsPath(7), "/pagamentos/7/actions");
});
