/**
 * Mantém as preferências visuais em contexto React, sincroniza storage e alterações do sistema e reage a mudanças de preferência de armazenamento.
 *
 * @remarks
 * Contratos principais: `PreferencesProvider`. Efeitos observáveis: persistência em localStorage, persistência em sessionStorage, listeners/eventos do navegador, observação de preferências do sistema operacional.
 */
import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  BROWSER_STORAGE_CONSENT_KEY,
  DEFAULT_PREFERENCES,
  PREFERENCES_SESSION_KEY,
  PREFERENCES_STORAGE_KEY,
  PRIVACY_EVENT,
  applyPreferencesToDocument,
  normalizePreferences,
  preferencesConsentEnabled,
  readStoredPreferences,
  type UiPreferences,
} from "./preferences";

import { PreferencesContext } from "./preferencesContextValue";

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState<UiPreferences>(
    readStoredPreferences,
  );
  const [persistent, setPersistent] = useState(
    () => typeof window !== "undefined" && preferencesConsentEnabled(),
  );

  const persist = useCallback((value: UiPreferences) => {
    const canPersist = preferencesConsentEnabled();
    setPersistent(canPersist);
    if (canPersist) {
      window.localStorage.setItem(
        PREFERENCES_STORAGE_KEY,
        JSON.stringify(value),
      );
      window.sessionStorage.removeItem(PREFERENCES_SESSION_KEY);
    } else {
      window.sessionStorage.setItem(
        PREFERENCES_SESSION_KEY,
        JSON.stringify(value),
      );
      window.localStorage.removeItem(PREFERENCES_STORAGE_KEY);
    }
  }, []);

  const updatePreferences = useCallback(
    (next: Partial<UiPreferences>) => {
      setPreferences((current) => {
        const normalized = normalizePreferences({ ...current, ...next });
        persist(normalized);
        return normalized;
      });
    },
    [persist],
  );

  const resetPreferences = useCallback(() => {
    setPreferences(DEFAULT_PREFERENCES);
    window.localStorage.removeItem(PREFERENCES_STORAGE_KEY);
    window.sessionStorage.setItem(
      PREFERENCES_SESSION_KEY,
      JSON.stringify(DEFAULT_PREFERENCES),
    );
    applyPreferencesToDocument(DEFAULT_PREFERENCES);
  }, []);

  useEffect(() => {
    applyPreferencesToDocument(preferences);
  }, [preferences]);

  useEffect(() => {
    const syncConsent = () => {
      const allowed = preferencesConsentEnabled();
      setPersistent(allowed);
      if (allowed) {
        window.localStorage.setItem(
          PREFERENCES_STORAGE_KEY,
          JSON.stringify(preferences),
        );
        window.sessionStorage.removeItem(PREFERENCES_SESSION_KEY);
      } else {
        window.localStorage.removeItem(PREFERENCES_STORAGE_KEY);
        window.sessionStorage.setItem(
          PREFERENCES_SESSION_KEY,
          JSON.stringify(preferences),
        );
      }
    };

    const onStorage = (event: StorageEvent) => {
      if (
        event.key === PREFERENCES_STORAGE_KEY &&
        preferencesConsentEnabled()
      ) {
        if (!event.newValue) return;
        try {
          setPreferences(normalizePreferences(JSON.parse(event.newValue)));
        } catch {
          // Falha fechada para a preferência externa inválida: preserva o estado atual.
        }
        return;
      }
      if (event.key === BROWSER_STORAGE_CONSENT_KEY) syncConsent();
    };

    window.addEventListener(PRIVACY_EVENT, syncConsent);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(PRIVACY_EVENT, syncConsent);
      window.removeEventListener("storage", onStorage);
    };
  }, [preferences]);

  useEffect(() => {
    if (preferences.theme !== "system") return;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const listener = () => applyPreferencesToDocument(preferences);
    listener();
    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }, [preferences]);

  const value = useMemo(
    () => ({ preferences, updatePreferences, resetPreferences, persistent }),
    [preferences, updatePreferences, resetPreferences, persistent],
  );
  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
}
