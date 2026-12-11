/**
 * Define a superfície pública do subsistema de preferências por meio de reexports controlados.
 *
 * @remarks
 * Contratos principais: `PreferencesDialog`, `PreferencesProvider`, `usePreferences`.
 */
export { PreferencesProvider } from "./PreferencesProvider";
export { usePreferences } from "./usePreferences";
export { PreferencesDialog } from "./PreferencesDialog";
export * from "./preferences";
