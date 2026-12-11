/**
 * Define contratos, funções ou utilidades TypeScript associados a contextual Ui.
 *
 * @remarks
 * Contratos principais: `canAcceptWarrantyOffer`, `canAnalyzeWarrantyClaim`, `canCancelWarrantyOffer`, `canConfirmPayment`, `canCreateBudgetVersion`, `canGrantCourtesy`, `canOfferWarranty`, `canOpenWarrantyClaim`, `canPayWarrantyCharge`, `canReissueRepairCharge`, `shouldShowFinancialCard`, `shouldShowGuaranteeCard`.
 */
import type {
  BudgetStatus,
  EstadoAtendimento,
  PaymentStatus,
} from "../types/homePanel.types.ts";

type StaticContextualInput = {
  hasPermission: boolean;
  contextualAllowed: boolean;
};

export function shouldShowFinancialCard(input: {
  canView: boolean;
  hasBudget: boolean;
  canCreate: boolean;
  estado: EstadoAtendimento;
}): boolean {
  if (!input.canView) return false;
  if (input.hasBudget) return true;
  return input.canCreate && input.estado === "EM_ANALISE_VIABILIDADE_TECNICA";
}

export function canCreateBudgetVersion(
  status: BudgetStatus | null | undefined,
): boolean {
  if (status == null) return true;
  return (
    status === "RECUSADO" || status === "EXPIRADO" || status === "CANCELADO"
  );
}

export function canConfirmPayment(input: {
  canManagePayments: boolean;
  status: PaymentStatus;
  contextualAllowed: boolean;
}): boolean {
  return (
    input.canManagePayments &&
    input.status === "PENDENTE" &&
    input.contextualAllowed
  );
}

export function canReissueRepairCharge(input: {
  canManagePayments: boolean;
  contextualAllowed: boolean;
}): boolean {
  return input.canManagePayments && input.contextualAllowed;
}

export function shouldShowGuaranteeCard(input: {
  canView: boolean;
  hasGuarantee: boolean;
  hasOffer: boolean;
  hasRelevantAction: boolean;
}): boolean {
  return (
    input.canView &&
    (input.hasGuarantee || input.hasOffer || input.hasRelevantAction)
  );
}

function staticAndContextual(input: StaticContextualInput): boolean {
  return input.hasPermission && input.contextualAllowed;
}

export const canOfferWarranty = staticAndContextual;
export const canGrantCourtesy = staticAndContextual;
export const canCancelWarrantyOffer = staticAndContextual;
export const canAnalyzeWarrantyClaim = staticAndContextual;
export const canPayWarrantyCharge = staticAndContextual;

export function canAcceptWarrantyOffer(
  input: StaticContextualInput & {
    isOwner: boolean;
  },
): boolean {
  return input.isOwner && staticAndContextual(input);
}

export function canOpenWarrantyClaim(
  input: StaticContextualInput & {
    isOwner: boolean;
  },
): boolean {
  return input.isOwner && staticAndContextual(input);
}
