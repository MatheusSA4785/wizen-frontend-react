import { safeExternalUrl } from "../shared/security/safeExternalUrl";

/**
 * Lê e normaliza a configuração pública do local físico exibido em avisos e fluxos que dependem de atendimento presencial.
 *
 * @remarks
 * Contratos principais: `PhysicalLocation`, `getPhysicalLocation`.
 */
export type PhysicalLocation = {
  name: string;
  kind: string;
  address: string;
  city: string;
  hours: string;
  phone: string;
  mapUrl: string;
  configured: boolean;
};

function envValue(name: string): string {
  const value = (import.meta.env as Record<string, unknown>)[name];
  return typeof value === "string" ? value.trim() : "";
}

export function getPhysicalLocation(): PhysicalLocation {
  const name = envValue("VITE_PHYSICAL_LOCATION_NAME") || "WIZEN Atendimento";
  const kind =
    envValue("VITE_PHYSICAL_LOCATION_KIND") ||
    "Loja física / estação de atendimento";
  const address = envValue("VITE_PHYSICAL_LOCATION_ADDRESS");
  const city = envValue("VITE_PHYSICAL_LOCATION_CITY");
  const hours = envValue("VITE_PHYSICAL_LOCATION_HOURS");
  const phone = envValue("VITE_PHYSICAL_LOCATION_PHONE");
  const mapUrl = safeExternalUrl(envValue("VITE_PHYSICAL_LOCATION_MAP_URL")) ?? "";

  return {
    name,
    kind,
    address,
    city,
    hours,
    phone,
    mapUrl,
    configured: Boolean(address || mapUrl),
  };
}
