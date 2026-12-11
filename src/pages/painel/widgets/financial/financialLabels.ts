/**
 * Centraliza rótulos e conversões de apresentação associados a financial Labels.
 *
 * @remarks
 * Contratos principais: `financialStatusLabel`.
 */
export function financialStatusLabel(value: string): string {
  return (
    (
      {
        RASCUNHO: "Rascunho",
        PUBLICADO: "Orçamento disponível",
        APROVADO: "Aprovado",
        RECUSADO: "Recusado",
        EXPIRADO: "Expirado",
        CANCELADO: "Cancelado",
        PENDENTE: "Pagamento pendente",
        PAGA: "Pago",
        FALHOU: "Falhou",
        EXPIRADA: "Expirada",
        CANCELADA: "Cancelada",
      } as Record<string, string>
    )[value] ?? value.replaceAll("_", " ")
  );
}
