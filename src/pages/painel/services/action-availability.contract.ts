/**
 * Define caminhos e tipos do contrato de disponibilidade contextual de ações usado pelos componentes do painel.
 *
 * @remarks
 * Contratos principais: `atendimentoActionsPath`, `garantiaActionsPath`, `pagamentoActionsPath`, `sinistroActionsPath`.
 */
export const atendimentoActionsPath = (id: number) =>
  `/atendimento/${id}/actions`;
export const garantiaActionsPath = (id: number) => `/garantias/${id}/actions`;
export const sinistroActionsPath = (id: number) =>
  `/garantias/sinistros/${id}/actions`;
export const pagamentoActionsPath = (id: number) => `/pagamentos/${id}/actions`;
