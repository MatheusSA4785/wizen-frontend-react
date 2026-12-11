/**
 * Define contratos auxiliares e caminhos estáveis usados pelo fluxo comercial e de cobrança.
 *
 * @remarks
 * Contratos principais: `repairChargeReissuePath`.
 */
export const repairChargeReissuePath = (orcamentoId: number) =>
  `/pagamentos/orcamentos/${orcamentoId}/reemissao`;
