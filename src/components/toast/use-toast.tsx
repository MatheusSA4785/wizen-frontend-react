/**
 * Implementa o componente compartilhado use-toast e o comportamento de interface associado a use toast.
 *
 * @remarks
 * Contratos principais: `useToast`. Integrações de biblioteca: `react`.
 */
import { useContext } from "react";
import { ToastContext, type ToastContextData } from "./toast-context";

// Hook de acesso ao contexto de toasts; deve ser usado dentro de um ToastProvider
export function useToast(): ToastContextData {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error("useToast deve ser utilizado dentro de um ToastProvider.");
  }

  return context;
}
