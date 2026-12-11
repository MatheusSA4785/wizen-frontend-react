/**
 * Gerencia o cache em memória e a deduplicação de verificações de permissões durante a sessão visual do painel.
 *
 * @remarks
 * Contratos principais: `PermissionProvider`. Integrações de biblioteca: `react`. Efeitos observáveis: persistência em localStorage, persistência em sessionStorage.
 */
import { type ReactNode, useCallback, useMemo, useRef, useState } from "react";
import { verificarPermissao } from "../services/permission.service";
import { PermissionContext } from "./permissionContextValue";
import type { EstadoPermissao, PermissaoNome } from "./permission.types";

/**
 * Cache de autorização válido somente para a sessão visual atual do painel.
 * O Provider é remontado quando o usuário/sessão muda; nenhuma decisão é
 * persistida em localStorage/sessionStorage e nenhuma permissão é inferida do cargo.
 */
export function PermissionProvider({ children }: { children: ReactNode }) {
  const [states, setStates] = useState<
    Partial<Record<PermissaoNome, EstadoPermissao>>
  >({});
  const statesRef = useRef<Partial<Record<PermissaoNome, EstadoPermissao>>>({});
  const inflight = useRef(new Map<PermissaoNome, Promise<void>>());

  const setPermissionState = useCallback(
    (permission: PermissaoNome, state: EstadoPermissao) => {
      statesRef.current = { ...statesRef.current, [permission]: state };
      setStates(statesRef.current);
    },
    [],
  );

  const request = useCallback(
    async (permission: PermissaoNome, force: boolean) => {
      const existing = inflight.current.get(permission);
      if (existing) return existing;

      const currentState = statesRef.current[permission];
      if (!force && (currentState === "allowed" || currentState === "denied"))
        return;

      setPermissionState(permission, "checking");
      const promise = verificarPermissao(permission)
        .then((allowed) => {
          setPermissionState(permission, allowed ? "allowed" : "denied");
        })
        .catch(() => {
          setPermissionState(permission, "error");
        })
        .finally(() => {
          inflight.current.delete(permission);
        });

      inflight.current.set(permission, promise);
      return promise;
    },
    [setPermissionState],
  );

  const ensure = useCallback(
    (permission: PermissaoNome) => request(permission, false),
    [request],
  );
  const retry = useCallback(
    (permission: PermissaoNome) => request(permission, true),
    [request],
  );
  const statusOf = useCallback(
    (permission: PermissaoNome) => states[permission],
    [states],
  );
  const can = useCallback(
    (permission: PermissaoNome) => states[permission] === "allowed",
    [states],
  );

  const value = useMemo(
    () => ({ statusOf, can, ensure, retry }),
    [statusOf, can, ensure, retry],
  );

  return (
    <PermissionContext.Provider value={value}>
      {children}
    </PermissionContext.Provider>
  );
}
