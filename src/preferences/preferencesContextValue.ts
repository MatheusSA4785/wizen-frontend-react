/**
 * Declara o contrato do contexto de preferências compartilhado entre provider, hook e consumidores.
 *
 * @remarks
 * Contratos principais: `PreferencesContext`, `PreferencesContextValue`. Integrações de biblioteca: `react`.
 */
import { createContext } from "react";
import type { UiPreferences } from "./preferences";

export type PreferencesContextValue = {
  preferences: UiPreferences;
  updatePreferences: (next: Partial<UiPreferences>) => void;
  resetPreferences: () => void;
  persistent: boolean;
};

export const PreferencesContext = createContext<PreferencesContextValue | null>(
  null,
);
