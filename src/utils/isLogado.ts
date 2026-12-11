/** Export default: `IsLogado`, principal contrato consumível deste módulo. */
/**
 * Fornece compatibilidade para consumidores legados que precisam testar a existência de uma sessão por meio do serviço de autenticação.
 *
 * @remarks
 * Contratos principais: `IsLogado`.
 */
import { getSession } from "../services/auth.service";

/**
 * Compatibilidade com chamadas legadas. A fonte de verdade de sessão é
 * /auth/me, sempre usando cookie HttpOnly via credentials: include.
 */
export default async function IsLogado(): Promise<boolean> {
  try {
    await getSession();
    return true;
  } catch {
    return false;
  }
}
