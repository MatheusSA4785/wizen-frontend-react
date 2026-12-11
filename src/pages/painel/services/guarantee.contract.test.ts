/**
 * Protege por teste automatizado o contrato e as invariantes observáveis associados a guarantee.
 *
 * @remarks
 * Integrações de biblioteca: `node:assert`, `node:test`. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import test from "node:test";
import {
  buildCourtesyPayload,
  buildWarrantyOfferPayload,
} from "./guarantee.contract.ts";

test("offer payload uses validadeDias and omits legacy date/duration fields", () => {
  const payload = buildWarrantyOfferPayload({
    plano: "BASICO",
    valorCentavos: 10000,
    validadeDias: 7,
    observacao: "",
  });
  assert.deepEqual(payload, {
    plano: "BASICO",
    valorCentavos: 10000,
    validadeDias: 7,
    observacao: null,
  });
  assert.equal("vigenciaDias" in payload, false);
  assert.equal("validadeAte" in payload, false);
});

test("offer validity must be between 1 and 30 days", () => {
  assert.throws(() =>
    buildWarrantyOfferPayload({
      plano: "BASICO",
      valorCentavos: 1,
      validadeDias: 0,
      observacao: "",
    }),
  );
  assert.throws(() =>
    buildWarrantyOfferPayload({
      plano: "BASICO",
      valorCentavos: 1,
      validadeDias: 31,
      observacao: "",
    }),
  );
});

test("courtesy payload omits vigenciaDias", () => {
  const payload = buildCourtesyPayload({
    plano: "INTERMEDIARIO",
    observacao: "Cortesia",
  });
  assert.deepEqual(payload, {
    plano: "INTERMEDIARIO",
    observacao: "Cortesia",
  });
  assert.equal("vigenciaDias" in payload, false);
});
