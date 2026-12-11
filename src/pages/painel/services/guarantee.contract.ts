/**
 * Valida e normaliza dados de oferta e cortesia de garantia antes de enviá-los pelo serviço HTTP.
 *
 * @remarks
 * Contratos principais: `CortesiaPayload`, `CourtesyInput`, `CriarOfertaPayload`, `WarrantyOfferInput`, `buildCourtesyPayload`, `buildWarrantyOfferPayload`.
 */
import type { PlanoGarantia } from "../types/homePanel.types.ts";

export type WarrantyOfferInput = {
  plano: PlanoGarantia;
  valorCentavos: number;
  validadeDias: number;
  observacao: string;
};

export type CriarOfertaPayload = {
  plano: PlanoGarantia;
  valorCentavos: number;
  validadeDias: number;
  observacao: string | null;
};

export type CourtesyInput = {
  plano: PlanoGarantia;
  observacao: string;
};

export type CortesiaPayload = {
  plano: PlanoGarantia;
  observacao: string | null;
};

export function buildWarrantyOfferPayload(
  input: WarrantyOfferInput,
): CriarOfertaPayload {
  if (
    !Number.isInteger(input.validadeDias) ||
    input.validadeDias < 1 ||
    input.validadeDias > 30
  ) {
    throw new Error("A validade da oferta deve estar entre 1 e 30 dias.");
  }
  if (!Number.isInteger(input.valorCentavos) || input.valorCentavos < 1) {
    throw new Error("O valor da oferta deve ser maior que zero.");
  }
  return {
    plano: input.plano,
    valorCentavos: input.valorCentavos,
    validadeDias: input.validadeDias,
    observacao: input.observacao.trim() || null,
  };
}

export function buildCourtesyPayload(input: CourtesyInput): CortesiaPayload {
  return {
    plano: input.plano,
    observacao: input.observacao.trim() || null,
  };
}
