/**
 * Encapsula contratos de orçamento e cobrança, incluindo publicação, decisão, cancelamento, simulação sandbox e reemissão.
 *
 * @remarks
 * Contratos principais: `aprovarOrcamento`, `cancelarOrcamento`, `cancelarPagamento`, `confirmarPagamentoSandbox`, `criarOrcamento`, `expirarPagamentoSandbox`, `falharPagamentoSandbox`, `listarOrcamentos`, `obterPagamento`, `publicarOrcamento`, `recusarOrcamento`, `reemitirCobrancaReparo`. Efeitos observáveis: requisições HTTP.
 */
import { apiRequest } from "../../../services/apiClient";
import type { Cobranca, Orcamento } from "../types/homePanel.types";
import { repairChargeReissuePath } from "./commercial.contract";

type IdCursorPage<T> = {
  items: T[];
  hasNext: boolean;
  nextBeforeId: number | null;
};
export async function listarOrcamentos(
  atendimentoId: number,
): Promise<Orcamento[]> {
  const out: Orcamento[] = [];
  let before: number | null = null;
  do {
    const q = new URLSearchParams({ pageSize: "100" });
    if (before) q.set("beforeId", String(before));
    const p = await apiRequest<IdCursorPage<Orcamento>>(
      `/atendimento/${atendimentoId}/orcamentos?${q}`,
    );
    out.push(...p.items);
    before = p.hasNext ? p.nextBeforeId : null;
  } while (before);
  return out;
}
export function criarOrcamento(
  atendimentoId: number,
  payload: {
    valorCentavos: number;
    descricao: string;
    observacaoInterna?: string | null;
    validadeAte?: string | null;
  },
) {
  return apiRequest<Orcamento>(`/atendimento/${atendimentoId}/orcamentos`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
export function publicarOrcamento(id: number) {
  return apiRequest<Orcamento>(`/orcamentos/${id}/publicar`, {
    method: "PATCH",
  });
}
export function aprovarOrcamento(id: number) {
  return apiRequest<Orcamento>(`/orcamentos/${id}/aprovar`, {
    method: "PATCH",
  });
}
export function recusarOrcamento(id: number, motivo: string) {
  return apiRequest<Orcamento>(`/orcamentos/${id}/recusar`, {
    method: "PATCH",
    body: JSON.stringify({ motivo }),
  });
}
export function cancelarOrcamento(id: number) {
  return apiRequest<Orcamento>(`/orcamentos/${id}/cancelar`, {
    method: "PATCH",
  });
}
export function obterPagamento(id: number) {
  return apiRequest<Cobranca>(`/pagamentos/${id}`);
}
export function confirmarPagamentoSandbox(id: number) {
  return apiRequest<Cobranca>(`/pagamentos/${id}/sandbox/confirmar`, {
    method: "POST",
  });
}
export function expirarPagamentoSandbox(id: number) {
  return apiRequest<Cobranca>(`/pagamentos/${id}/sandbox/expirar`, {
    method: "POST",
  });
}
export function falharPagamentoSandbox(id: number) {
  return apiRequest<Cobranca>(`/pagamentos/${id}/sandbox/falhar`, {
    method: "POST",
  });
}
export function cancelarPagamento(id: number) {
  return apiRequest<Cobranca>(`/pagamentos/${id}/cancelar`, { method: "POST" });
}

export function reemitirCobrancaReparo(orcamentoId: number): Promise<Cobranca> {
  return apiRequest(repairChargeReissuePath(orcamentoId), { method: "POST" });
}
