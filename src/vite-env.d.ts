/**
 * Define contratos, funções ou utilidades TypeScript associados a vite env.
 */
/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL?: string;
  readonly VITE_ENV?: string;
  readonly VITE_PHYSICAL_LOCATION_NAME?: string;
  readonly VITE_PHYSICAL_LOCATION_KIND?: string;
  readonly VITE_PHYSICAL_LOCATION_ADDRESS?: string;
  readonly VITE_PHYSICAL_LOCATION_CITY?: string;
  readonly VITE_PHYSICAL_LOCATION_HOURS?: string;
  readonly VITE_PHYSICAL_LOCATION_PHONE?: string;
  readonly VITE_PHYSICAL_LOCATION_MAP_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
