/**
 * Define o contrato e a instância do contexto que compartilha verificações de permissão.
 *
 * @remarks
 * Contratos principais: `PermissionContext`, `PermissionContextValue`. Integrações de biblioteca: `react`.
 */
import { createContext } from "react";
import type { EstadoPermissao, PermissaoNome } from "./permission.types";

export type PermissionContextValue = {
  statusOf: (permission: PermissaoNome) => EstadoPermissao | undefined;
  can: (permission: PermissaoNome) => boolean;
  ensure: (permission: PermissaoNome) => Promise<void>;
  retry: (permission: PermissaoNome) => Promise<void>;
};

export const PermissionContext = createContext<PermissionContextValue | null>(
  null,
);
