/**
 * Implementa o componente compartilhado toast-context e o comportamento de interface associado a toast context.
 *
 * @remarks
 * Contratos principais: `DEFAULT_DURATION`, `DEFAULT_TITLES`, `EXIT_DURATION`, `ToastContext`, `ToastContextData`, `ToastData`, `ToastOptions`, `ToastType`, `generateId`. Integrações de biblioteca: `react`.
 */
import { createContext } from "react";

// Tipos de toast suportados
export type ToastType = "success" | "error" | "warning" | "info";

// Opções aceitas ao disparar um toast manualmente via showToast
export interface ToastOptions {
  type?: ToastType;
  title?: string;
  message: string;
  duration?: number;
}

// Estado interno de cada toast na fila
export interface ToastData {
  id: string;
  type: ToastType;
  title: string;
  message: string;
  duration: number;
  closing: boolean;
}

// Formato do contexto exposto pelo ToastProvider
export interface ToastContextData {
  showToast: (options: ToastOptions) => string;

  success: (message: string, title?: string, duration?: number) => string;

  error: (message: string, title?: string, duration?: number) => string;

  warning: (message: string, title?: string, duration?: number) => string;

  info: (message: string, title?: string, duration?: number) => string;

  removeToast: (id: string) => void;
  clearToasts: () => void;
}

export const ToastContext = createContext<ToastContextData | null>(null);

// Duração padrão de exibição e da animação de saída, em milissegundos
export const DEFAULT_DURATION = 5000;

export const EXIT_DURATION = 300;

// Título padrão usado quando nenhum título é informado
export const DEFAULT_TITLES: Record<ToastType, string> = {
  success: "Sucesso",
  error: "Erro",
  warning: "Atenção",
  info: "Informação",
};

// Gera um id único para cada toast, usando crypto.randomUUID quando disponível
export function generateId(): string {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random()}`;
}
