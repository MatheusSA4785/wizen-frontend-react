/**
 * Superfície exportada do módulo.
 *
 * @remarks
 * Os contratos públicos deste arquivo são:
 * `BROWSER_STORAGE_CONSENT_KEY`, `ContrastPreference`, `DEFAULT_PREFERENCES`, `DensityPreference`,
 * `MotionPreference`, `PREFERENCES_SESSION_KEY`, `PREFERENCES_STORAGE_KEY`, `PRIVACY_EVENT`,
 * `ThemePreference`, `UiPreferences`, `applyPreferencesToDocument`, `bootstrapPreferences`,
 * `normalizePreferences`, `preferencesConsentEnabled`, `readStoredPreferences`.
 */
/**
 * Define o modelo de preferências visuais, a estratégia de persistência de preferências visuais autorizadas pelo usuário e a aplicação dessas preferências ao documento.
 *
 * @remarks
 * Contratos principais: `BROWSER_STORAGE_CONSENT_KEY`, `ContrastPreference`, `DEFAULT_PREFERENCES`, `DensityPreference`, `MotionPreference`, `PREFERENCES_SESSION_KEY`, `PREFERENCES_STORAGE_KEY`, `PRIVACY_EVENT`, `ThemePreference`, `UiPreferences`, `applyPreferencesToDocument`, `bootstrapPreferences`, `normalizePreferences`, `preferencesConsentEnabled` e outros contratos exportados. Efeitos observáveis: persistência em localStorage, persistência em sessionStorage, alteração/leitura do DOM, listeners/eventos do navegador, observação de preferências do sistema operacional.
 */
export type ThemePreference = "system" | "light" | "dark";
export type ContrastPreference = "standard" | "high";
export type DensityPreference = "comfortable" | "compact";
export type MotionPreference = "system" | "reduced";

export type UiPreferences = {
  theme: ThemePreference;
  contrast: ContrastPreference;
  density: DensityPreference;
  motion: MotionPreference;
};

export const DEFAULT_PREFERENCES: UiPreferences = {
  theme: "system",
  contrast: "standard",
  density: "comfortable",
  motion: "system",
};

export const PREFERENCES_STORAGE_KEY = "wizen-ui-preferences-v1";
export const PREFERENCES_SESSION_KEY = "wizen-ui-preferences-session-v1";
export const BROWSER_STORAGE_CONSENT_KEY = "wizen-browser-storage-consent-v1";
export const PRIVACY_EVENT = "wizen:privacy-consent-changed";

export function preferencesConsentEnabled(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const raw = window.localStorage.getItem(BROWSER_STORAGE_CONSENT_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw) as { preferences?: boolean };
    return parsed.preferences === true;
  } catch {
    return false;
  }
}

export function normalizePreferences(value: unknown): UiPreferences {
  const raw =
    value && typeof value === "object" ? (value as Partial<UiPreferences>) : {};
  return {
    theme:
      raw.theme === "light" || raw.theme === "dark" || raw.theme === "system"
        ? raw.theme
        : "system",
    contrast: raw.contrast === "high" ? "high" : "standard",
    density: raw.density === "compact" ? "compact" : "comfortable",
    motion: raw.motion === "reduced" ? "reduced" : "system",
  };
}

export function readStoredPreferences(): UiPreferences {
  if (typeof window === "undefined") return DEFAULT_PREFERENCES;
  const storage = preferencesConsentEnabled()
    ? window.localStorage
    : window.sessionStorage;
  const key = preferencesConsentEnabled()
    ? PREFERENCES_STORAGE_KEY
    : PREFERENCES_SESSION_KEY;
  const source = storage.getItem(key);
  if (!source) return DEFAULT_PREFERENCES;
  try {
    return normalizePreferences(JSON.parse(source));
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

export function applyPreferencesToDocument(preferences: UiPreferences): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.dataset.theme = preferences.theme;
  root.dataset.contrast = preferences.contrast;
  root.dataset.density = preferences.density;
  root.dataset.motion = preferences.motion;

  if (preferences.theme === "system") {
    const dark =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-color-scheme: dark)").matches;
    root.dataset.systemTheme = dark ? "dark" : "light";
    root.style.colorScheme = dark ? "dark" : "light";
  } else {
    delete root.dataset.systemTheme;
    root.style.colorScheme = preferences.theme;
  }
}

/**
 * Aplica a aparência persistida antes da montagem do React, reduzindo flash de
 * tema incorreto e mantendo a primeira pintura coerente com a preferência.
 */
export function bootstrapPreferences(): UiPreferences {
  const preferences = readStoredPreferences();
  applyPreferencesToDocument(preferences);
  return preferences;
}
