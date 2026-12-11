/**
 * Protege por teste automatizado o contrato e as invariantes observáveis associados a contextual Ui.logic.
 *
 * @remarks
 * Integrações de biblioteca: `node:assert`, `node:test`. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import test from "node:test";
import {
  canAcceptWarrantyOffer,
  canAnalyzeWarrantyClaim,
  canCancelWarrantyOffer,
  canConfirmPayment,
  canCreateBudgetVersion,
  canGrantCourtesy,
  canOfferWarranty,
  canOpenWarrantyClaim,
  canReissueRepairCharge,
  shouldShowFinancialCard,
  shouldShowGuaranteeCard,
} from "./contextualUi.logic.ts";

test("empty budget is hidden outside technical viability analysis", () => {
  assert.equal(
    shouldShowFinancialCard({
      canView: true,
      hasBudget: false,
      canCreate: true,
      estado: "EM_MANUTENCAO",
    }),
    false,
  );
});

test("empty budget is visible only where creation is possible", () => {
  assert.equal(
    shouldShowFinancialCard({
      canView: true,
      hasBudget: false,
      canCreate: true,
      estado: "EM_ANALISE_VIABILIDADE_TECNICA",
    }),
    true,
  );
});

test("existing budget remains visible to readers", () => {
  assert.equal(
    shouldShowFinancialCard({
      canView: true,
      hasBudget: true,
      canCreate: false,
      estado: "CONCLUIDO",
    }),
    true,
  );
});

test("payment confirmation requires permission, pending status and contextual allow", () => {
  assert.equal(
    canConfirmPayment({
      canManagePayments: true,
      status: "PENDENTE",
      contextualAllowed: false,
    }),
    false,
  );
  assert.equal(
    canConfirmPayment({
      canManagePayments: true,
      status: "PENDENTE",
      contextualAllowed: true,
    }),
    true,
  );
  assert.equal(
    canConfirmPayment({
      canManagePayments: true,
      status: "PAGA",
      contextualAllowed: true,
    }),
    false,
  );
});

test("repair charge reissue requires static and contextual permission", () => {
  assert.equal(
    canReissueRepairCharge({
      canManagePayments: true,
      contextualAllowed: true,
    }),
    true,
  );
  assert.equal(
    canReissueRepairCharge({
      canManagePayments: true,
      contextualAllowed: false,
    }),
    false,
  );
});

test("empty warranty card is hidden without relevant action", () => {
  assert.equal(
    shouldShowGuaranteeCard({
      canView: true,
      hasGuarantee: false,
      hasOffer: false,
      hasRelevantAction: false,
    }),
    false,
  );
  assert.equal(
    shouldShowGuaranteeCard({
      canView: true,
      hasGuarantee: true,
      hasOffer: false,
      hasRelevantAction: false,
    }),
    true,
  );
});

test("warranty actions require both static and contextual permission", () => {
  assert.equal(
    canOfferWarranty({ hasPermission: true, contextualAllowed: true }),
    true,
  );
  assert.equal(
    canOfferWarranty({ hasPermission: true, contextualAllowed: false }),
    false,
  );
  assert.equal(
    canGrantCourtesy({ hasPermission: true, contextualAllowed: false }),
    false,
  );
  assert.equal(
    canAcceptWarrantyOffer({
      hasPermission: true,
      isOwner: true,
      contextualAllowed: true,
    }),
    true,
  );
  assert.equal(
    canAcceptWarrantyOffer({
      hasPermission: true,
      isOwner: false,
      contextualAllowed: true,
    }),
    false,
  );
  assert.equal(
    canCancelWarrantyOffer({ hasPermission: true, contextualAllowed: true }),
    true,
  );
});

test("claim opening never relies only on warranty status", () => {
  assert.equal(
    canOpenWarrantyClaim({
      hasPermission: true,
      isOwner: true,
      contextualAllowed: false,
    }),
    false,
  );
  assert.equal(
    canOpenWarrantyClaim({
      hasPermission: true,
      isOwner: true,
      contextualAllowed: true,
    }),
    true,
  );
});

test("claim analysis requires contextual permission", () => {
  assert.equal(
    canAnalyzeWarrantyClaim({ hasPermission: true, contextualAllowed: false }),
    false,
  );
  assert.equal(
    canAnalyzeWarrantyClaim({ hasPermission: true, contextualAllowed: true }),
    true,
  );
});

test("new budget version is blocked while latest budget is active", () => {
  assert.equal(canCreateBudgetVersion(null), true);
  assert.equal(canCreateBudgetVersion("RASCUNHO"), false);
  assert.equal(canCreateBudgetVersion("PUBLICADO"), false);
  assert.equal(canCreateBudgetVersion("APROVADO"), false);
});

test("new budget version is allowed only after terminal budget states", () => {
  assert.equal(canCreateBudgetVersion("RECUSADO"), true);
  assert.equal(canCreateBudgetVersion("EXPIRADO"), true);
  assert.equal(canCreateBudgetVersion("CANCELADO"), true);
});
