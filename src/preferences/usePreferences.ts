/**
 * Expõe o hook de consumo do contexto de preferências e valida o uso dentro do provider correspondente.
 *
 * @remarks
 * Contratos principais: `usePreferences`. Integrações de biblioteca: `react`.
 */
import { useContext } from "react";
import { PreferencesContext } from "./preferencesContextValue";

export function usePreferences() {
  const value = useContext(PreferencesContext);
  if (!value)
    throw new Error(
      "usePreferences deve ser usado dentro de PreferencesProvider.",
    );
  return value;
}
