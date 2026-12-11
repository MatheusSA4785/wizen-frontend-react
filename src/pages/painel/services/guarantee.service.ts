/**
 * Encapsula contratos de garantias, ofertas, cortesias e sinistros, incluindo buscas administrativas paginadas.
 *
 * @remarks
 * Contratos principais: `abrirSinistro`, `aceitarOferta`, `buscarGarantias`, `buscarOfertasGarantia`, `buscarSinistrosAdministrativos`, `cancelarOferta`, `concederCortesia`, `criarOferta`, `decidirSinistro`, `listarOfertas`, `listarOfertasVisiveis`, `listarSinistros`, `obterGarantiasAtendimento`, `obterSinistro`. Efeitos observáveis: requisições HTTP.
 */
import { apiRequest } from "../../../services/apiClient";
import type {
  Garantia,
  OfertaGarantia,
  Sinistro,
  SinistroStatus,
} from "../types/homePanel.types";
import type { CortesiaPayload, CriarOfertaPayload } from "./guarantee.contract";

type IdCursorPage<T> = {
  items: T[];
  hasNext: boolean;
  nextBeforeId: number | null;
};

export async function obterGarantiasAtendimento(
  id: number,
): Promise<Garantia[]> {
  try {
    const one = await apiRequest<Garantia>(`/garantias/atendimento/${id}`);
    return one ? [one] : [];
  } catch (error) {
    if (error instanceof Error && /não encontrad/i.test(error.message))
      return [];
    throw error;
  }
}

export async function listarOfertas(id: number): Promise<OfertaGarantia[]> {
  const out: OfertaGarantia[] = [];
  let before: number | null = null;
  do {
    const query = new URLSearchParams({ pageSize: "100" });
    if (before) query.set("beforeId", String(before));
    const page = await apiRequest<IdCursorPage<OfertaGarantia>>(
      `/atendimento/${id}/garantias/ofertas?${query}`,
    );
    out.push(...page.items);
    before = page.hasNext ? page.nextBeforeId : null;
  } while (before);
  return out;
}

export async function listarOfertasVisiveis(): Promise<OfertaGarantia[]> {
  const out: OfertaGarantia[] = [];
  let before: number | null = null;
  do {
    const query = new URLSearchParams({ pageSize: "100" });
    if (before) query.set("beforeId", String(before));
    const page = await apiRequest<IdCursorPage<OfertaGarantia>>(
      `/garantias/ofertas?${query}`,
      { cache: "no-store" },
    );
    out.push(...page.items);
    before = page.hasNext ? page.nextBeforeId : null;
  } while (before);
  return out;
}

export function criarOferta(
  id: number,
  payload: CriarOfertaPayload,
): Promise<OfertaGarantia> {
  return apiRequest(`/atendimento/${id}/garantias/ofertas`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function aceitarOferta(id: number): Promise<OfertaGarantia> {
  return apiRequest(`/garantias/ofertas/${id}/aceitar`, { method: "PATCH" });
}

export function cancelarOferta(id: number): Promise<OfertaGarantia> {
  return apiRequest(`/garantias/ofertas/${id}/cancelar`, { method: "PATCH" });
}

export function concederCortesia(
  id: number,
  payload: CortesiaPayload,
): Promise<Garantia> {
  return apiRequest(`/admin/garantias/atendimento/${id}/cortesia`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function listarSinistros(seguroId: number): Promise<Sinistro[]> {
  const out: Sinistro[] = [];
  let before: number | null = null;
  do {
    const query = new URLSearchParams({ pageSize: "100" });
    if (before) query.set("beforeId", String(before));
    const page = await apiRequest<IdCursorPage<Sinistro>>(
      `/garantias/${seguroId}/sinistros?${query}`,
    );
    out.push(...page.items);
    before = page.hasNext ? page.nextBeforeId : null;
  } while (before);
  return out;
}

export function abrirSinistro(
  seguroId: number,
  descricao: string,
): Promise<Sinistro> {
  return apiRequest(`/garantias/${seguroId}/sinistros`, {
    method: "POST",
    body: JSON.stringify({ descricao }),
  });
}

export function obterSinistro(id: number): Promise<Sinistro> {
  return apiRequest(`/garantias/sinistros/${id}`);
}

export function decidirSinistro(
  id: number,
  estado: Extract<
    SinistroStatus,
    "APROVADO" | "NAO_CONTEMPLADO_PELA_COBERTURA"
  >,
  justificativa: string,
): Promise<Sinistro> {
  return apiRequest(`/garantias/sinistros/${id}`, {
    method: "PATCH",
    body: JSON.stringify({ estado, justificativa }),
  });
}

type WarrantySearchParams = {
  search?: string;
  status?: string;
  plano?: string;
  usuarioId?: number;
};

async function collectCursorPages<T>(
  path: string,
  params: WarrantySearchParams = {},
): Promise<T[]> {
  const out: T[] = [];
  let before: number | null = null;
  do {
    const query = new URLSearchParams({ pageSize: "100" });
    const search = params.search?.trim();
    if (search) query.set("search", search.slice(0, 120));
    if (params.status) query.set("status", params.status);
    if (params.plano) query.set("plano", params.plano);
    if (params.usuarioId && params.usuarioId > 0)
      query.set("usuarioId", String(params.usuarioId));
    if (before) query.set("beforeId", String(before));
    const page = await apiRequest<IdCursorPage<T>>(`${path}?${query}`, {
      cache: "no-store",
    });
    out.push(...page.items);
    before = page.hasNext ? page.nextBeforeId : null;
  } while (before);
  return out;
}

export function buscarGarantias(
  params: WarrantySearchParams = {},
): Promise<Garantia[]> {
  return collectCursorPages<Garantia>("/garantias", params);
}

export function buscarOfertasGarantia(
  params: WarrantySearchParams = {},
): Promise<OfertaGarantia[]> {
  return collectCursorPages<OfertaGarantia>("/garantias/ofertas", params);
}

export function buscarSinistrosAdministrativos(
  params: WarrantySearchParams = {},
): Promise<Sinistro[]> {
  return collectCursorPages<Sinistro>("/garantias/sinistros", params);
}
