/**
 * Helpers puros de filtragem e agregação de ações contextuais para `GarantiasPanel`.
 */
import type {
  ActionMapResponse,
  Garantia,
  OfertaGarantia,
  Sinistro,
} from "../../types/homePanel.types";

export function normalizeGuaranteeQuery(value: string): string {
  return value.trim().toLocaleLowerCase("pt-BR");
}

export function matchesWarranty(item: Garantia, query: string): boolean {
  if (!query) return true;
  return normalizeGuaranteeQuery(
    [item.id, item.atendimentoId, item.plano, item.status, item.origem].join(" "),
  ).includes(query);
}

export function matchesOffer(item: OfertaGarantia, query: string): boolean {
  if (!query) return true;
  return normalizeGuaranteeQuery(
    [item.id, item.atendimentoId, item.plano, item.status, item.observacao ?? ""].join(" "),
  ).includes(query);
}

export function matchesClaim(item: Sinistro, query: string): boolean {
  if (!query) return true;
  return normalizeGuaranteeQuery(
    [
      item.id,
      item.seguroGarantiaId,
      item.atendimentoOrigemId,
      item.atendimentoGeradoId ?? "",
      item.estado,
      item.estadoLabel,
      item.descricao,
      item.justificativaAnalise ?? "",
    ].join(" "),
  ).includes(query);
}

export async function loadActionsById(
  ids: number[],
  fetcher: (id: number) => Promise<ActionMapResponse>,
): Promise<Record<number, ActionMapResponse["actions"]>> {
  const uniqueIds = Array.from(new Set(ids)).filter((id) => id !== 0);
  const results = await Promise.allSettled(
    uniqueIds.map(async (id) => ({
      id,
      actions: (await fetcher(id)).actions,
    })),
  );
  return Object.fromEntries(
    results.map((result, index) => [
      uniqueIds[index] ?? 0,
      result.status === "fulfilled" ? result.value.actions : {},
    ]),
  );
}

export function hasPendingMercadoPagoOffer(offers: OfertaGarantia[]): boolean {
  return offers.some(
    (offer) =>
      offer.status === "AGUARDANDO_PAGAMENTO" &&
      offer.cobranca?.provider === "MERCADO_PAGO" &&
      offer.cobranca.status === "PENDENTE",
  );
}

export function offersSnapshot(offers: OfertaGarantia[]): string {
  return JSON.stringify(
    offers.map((item) => [
      item.id,
      item.status,
      item.cobranca?.status,
      item.cobranca?.paidAt,
    ]),
  );
}
