/**
 * Centraliza rótulos e conversões de apresentação associados a people Labels.
 *
 * @remarks
 * Contratos principais: `accountLabel`.
 */
import type { AccountStatus } from "../../types/homePanel.types";

export function accountLabel(status: AccountStatus): string {
  if (status === "ACTIVE") return "Ativa";
  if (status === "PENDING_PASSWORD_CHANGE") return "Aguardando nova senha";
  if (status === "CREDENTIALS_REVOKED") return "Acesso revogado";
  return "Desativada";
}
