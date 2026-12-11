/**
 * Protege por teste automatizado o contrato e as invariantes observáveis associados a contextual Actions State.
 *
 * @remarks
 * Integrações de biblioteca: `node:assert`, `node:test`. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import test from "node:test";
import {
  actionAllowed,
  contextualActionsInitialState,
  contextualActionsReducer,
} from "./contextualActionsState.ts";

test("loading clears stale decisions", () => {
  const loaded = contextualActionsReducer(contextualActionsInitialState, {
    type: "loaded",
    actions: {
      OFERTAR_GARANTIA: { allowed: true, reasonCode: null, message: null },
    },
  });
  const loading = contextualActionsReducer(loaded, { type: "loading" });
  assert.deepEqual(loading.actions, {});
  assert.equal(actionAllowed(loading.actions, "OFERTAR_GARANTIA"), false);
});

test("errors stay fail-closed", () => {
  const failed = contextualActionsReducer(contextualActionsInitialState, {
    type: "failed",
    error: "offline",
  });
  assert.equal(failed.error, "offline");
  assert.deepEqual(failed.actions, {});
  assert.equal(actionAllowed(failed.actions, "ABRIR_SINISTRO"), false);
});

test("only explicit allowed=true opens an action", () => {
  const actions = {
    ABRIR_SINISTRO: { allowed: true, reasonCode: null, message: null },
    ANALISAR_SINISTRO: {
      allowed: false,
      reasonCode: "STATE_BLOCKED",
      message: null,
    },
  } as const;
  assert.equal(actionAllowed(actions, "ABRIR_SINISTRO"), true);
  assert.equal(actionAllowed(actions, "ANALISAR_SINISTRO"), false);
  assert.equal(actionAllowed(actions, "OFERTAR_GARANTIA"), false);
});

test("reload increments revision and closes all actions", () => {
  const loaded = contextualActionsReducer(contextualActionsInitialState, {
    type: "loaded",
    actions: {
      CONFIRMAR_PAGAMENTO: { allowed: true, reasonCode: null, message: null },
    },
  });
  const reloaded = contextualActionsReducer(loaded, { type: "reload" });
  assert.equal(reloaded.revision, loaded.revision + 1);
  assert.deepEqual(reloaded.actions, {});
});
