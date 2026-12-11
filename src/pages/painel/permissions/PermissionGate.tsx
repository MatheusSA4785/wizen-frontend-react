/** Export default: `PermissionGate`, principal contrato consumível deste módulo. */
/**
 * Controla renderização condicional a partir do resultado de uma permissão solicitada ao provider.
 *
 * @remarks
 * Contratos principais: `PermissionGate`. Integrações de biblioteca: `react`.
 */
import type { ReactNode } from "react";
import { usePermissions } from "./usePermissions";
import type { PermissaoNome } from "./permission.types";

type Props = {
  permission: PermissaoNome;
  children: ReactNode;
  fallback?: ReactNode;
};

/** Renderiza uma ação somente depois de o backend confirmar a permissão. */
export default function PermissionGate({
  permission,
  children,
  fallback = null,
}: Props) {
  const { can, ready } = usePermissions([permission]);
  if (!ready || !can(permission)) return <>{fallback}</>;
  return <>{children}</>;
}
