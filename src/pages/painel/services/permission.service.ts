/**
 * Consulta o contrato HTTP de autorização por ação e normaliza a decisão para uso pelo frontend.
 *
 * @remarks
 * Contratos principais: `PermissionCheckResponse`, `verificarPermissao`. Efeitos observáveis: requisições HTTP.
 */
import { apiRequest } from "../../../services/apiClient";
import type { PermissaoNome } from "../permissions/permission.types";

export type PermissionCheckResponse = {
  action_valid: boolean;
  action_allowed: boolean;
};

/**
 * Consulta exatamente uma ação no backend.
 *
 * O endpoint deliberadamente não devolve a lista de permissões do usuário.
 * Cada ação necessária à interface é consultada isoladamente pelo nome.
 */
export async function verificarPermissao(
  action: PermissaoNome,
): Promise<boolean> {
  const qs = new URLSearchParams({ action });
  const response = await apiRequest<PermissionCheckResponse>(
    `/permissions/check?${qs.toString()}`,
    { method: "GET", cache: "no-store" },
  );

  return response.action_valid === true && response.action_allowed === true;
}
