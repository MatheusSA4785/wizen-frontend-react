/**
 * Compõe os providers globais de preferências e notificações utilizados pela árvore React.
 *
 * @remarks
 * Contratos principais: `AppProviders`. Integrações de biblioteca: `react`.
 */
import type { ReactNode } from "react";
import { ToastProvider } from "../components/toast/Toast";
import { PreferencesProvider } from "../preferences";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <PreferencesProvider>
      <ToastProvider>{children}</ToastProvider>
    </PreferencesProvider>
  );
}
