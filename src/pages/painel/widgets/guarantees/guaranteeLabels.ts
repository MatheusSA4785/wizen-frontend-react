/**
 * Centraliza rótulos e conversões de apresentação associados a guarantee Labels.
 *
 * @remarks
 * Contratos principais: `guaranteeStatusLabel`.
 */
export function guaranteeStatusLabel(value: string): string {
  return (
    (
      {
        OFERECIDA: "Oferta disponível",
        AGUARDANDO_PAGAMENTO: "Aguardando pagamento",
        PAGA_PRONTA_ATIVACAO: "Pagamento confirmado — aguardando ativação",
        ATIVADA: "Ativada",
        RECUSADA: "Recusada",
        EXPIRADA: "Expirada",
        CANCELADA: "Cancelada",
        ATIVA: "Ativa",
      } as Record<string, string>
    )[value] ?? value.replaceAll("_", " ")
  );
}
