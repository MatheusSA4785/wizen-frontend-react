/**
 * Define contratos, funções ou utilidades TypeScript associados a use Inside Modal.
 *
 * @remarks
 * Contratos principais: `useInsideModal`. Integrações de biblioteca: `react`.
 */
import { useContext } from "react";
import { ModalContext } from "./modalContext";

export function useInsideModal() {
  return useContext(ModalContext);
}
