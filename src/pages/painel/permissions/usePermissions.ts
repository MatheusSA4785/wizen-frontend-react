/**
 * Orquestra a verificação de um conjunto de permissões e expõe estados de prontidão, erro e consulta aos componentes.
 *
 * @remarks
 * Contratos principais: `usePermissions`. Integrações de biblioteca: `react`.
 */
import { useCallback, useContext, useEffect } from "react";
import { PermissionContext } from "./permissionContextValue";
import type { PermissaoNome } from "./permission.types";

export function usePermissions(actions: readonly PermissaoNome[]) {
  const context = useContext(PermissionContext);
  if (!context) {
    throw new Error(
      "usePermissions deve ser usado dentro de PermissionProvider.",
    );
  }

  const { can, ensure, retry: retryPermission, statusOf } = context;
  const actionKey = [...new Set(actions)].sort().join("|");

  useEffect(() => {
    if (!actionKey) return;
    const requested = actionKey.split("|") as PermissaoNome[];
    requested.forEach((permission) => {
      void ensure(permission);
    });
  }, [actionKey, ensure]);

  const requested = actionKey ? (actionKey.split("|") as PermissaoNome[]) : [];
  const statuses = requested.map((permission) => statusOf(permission));
  const ready = statuses.every(
    (status) =>
      status === "allowed" || status === "denied" || status === "error",
  );
  const checking = statuses.some(
    (status) => status === undefined || status === "checking",
  );
  const hasError = statuses.some((status) => status === "error");

  const retry = useCallback(() => {
    const retryActions = actionKey
      ? (actionKey.split("|") as PermissaoNome[])
      : [];
    return Promise.all(
      retryActions.map((permission) => retryPermission(permission)),
    ).then(() => undefined);
  }, [actionKey, retryPermission]);

  return { can, statusOf, ready, checking, hasError, retry };
}
