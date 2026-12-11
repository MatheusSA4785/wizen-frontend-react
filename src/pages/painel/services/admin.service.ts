/**
 * Superfície exportada do módulo.
 *
 * @remarks
 * Os contratos públicos deste arquivo são:
 * `alterarCargo`, `atualizarTecnico`, `atualizarUsuario`, `criarTecnicoAdmin`, `definirContaAtiva`,
 * `definirTecnicoAtivo`, `encerrarSessoesTecnico`, `encerrarSessoesUsuario`, `listarAuditoriaUsuario`,
 * `listarSessoesUsuario`, `listarTecnicos`, `listarUsuarios`, `obterTecnico`, `obterUsuario`,
 * `promoverParaTecnico`, `redefinirCredenciaisUsuario`, `regenerarCredencialTecnico`,
 * `revogarCredencialTecnico`.
 */
/**
 * Encapsula os contratos administrativos de usuários, técnicos, sessões, auditoria, credenciais e alterações de estado/cargo.
 *
 * @remarks
 * Contratos principais: `alterarCargo`, `atualizarTecnico`, `atualizarUsuario`, `criarTecnicoAdmin`, `definirContaAtiva`, `definirTecnicoAtivo`, `encerrarSessoesTecnico`, `encerrarSessoesUsuario`, `listarAuditoriaUsuario`, `listarSessoesUsuario`, `listarTecnicos`, `listarUsuarios`, `obterTecnico`, `obterUsuario` e outros contratos exportados. Efeitos observáveis: requisições HTTP.
 */
import { apiRequest } from "../../../services/apiClient";
import type {
  AccountStatus,
  AdminAuditEvent,
  AdminCursorPage,
  AdminSession,
  AdminUserDetail,
  AdminUserListItem,
  Cargo,
  CredencialTecnico,
} from "../types/homePanel.types";

function pageOf<T>(raw: unknown): AdminCursorPage<T> {
  if (!raw || typeof raw !== "object") {
    return { items: [], size: 0, hasNext: false, nextCursor: null };
  }
  const value = raw as Record<string, unknown>;
  const items = Array.isArray(value.items) ? (value.items as T[]) : [];
  return {
    items,
    size: Number(value.size ?? items.length),
    hasNext: Boolean(value.hasNext),
    nextCursor: typeof value.nextCursor === "string" ? value.nextCursor : null,
  };
}

function query(
  params: Record<string, string | number | boolean | null | undefined>,
) {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== null && value !== undefined && value !== "") {
      search.set(key, String(value));
    }
  });
  const built = search.toString();
  return built ? `?${built}` : "";
}

export async function listarUsuarios(
  params: {
    cargo?: Cargo | null;
    status?: AccountStatus | null;
    search?: string;
    cursor?: string | null;
    size?: number;
  } = {},
): Promise<AdminCursorPage<AdminUserListItem>> {
  return pageOf<AdminUserListItem>(
    await apiRequest<unknown>(
      `/admin/users${query({
        cargo: params.cargo,
        status: params.status,
        search: params.search?.trim(),
        cursor: params.cursor,
        size: params.size ?? 20,
      })}`,
    ),
  );
}

export async function obterUsuario(id: number): Promise<AdminUserDetail> {
  return apiRequest<AdminUserDetail>(`/admin/users/${id}`);
}

export async function atualizarUsuario(
  id: number,
  payload: { nomeCompleto?: string; email?: string },
): Promise<AdminUserDetail> {
  return apiRequest(`/admin/users/${id}`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
}

export async function alterarCargo(
  id: number,
  novoCargo: Cargo,
  motivo: string,
  confirmarPromocaoAdmin: boolean,
): Promise<AdminUserDetail> {
  return apiRequest(`/admin/users/${id}/role`, {
    method: "PATCH",
    body: JSON.stringify({ novoCargo, motivo, confirmarPromocaoAdmin }),
  });
}

export async function definirContaAtiva(
  id: number,
  ativa: boolean,
  motivo: string,
): Promise<AdminUserDetail> {
  return apiRequest(`/admin/users/${id}/${ativa ? "enable" : "disable"}`, {
    method: "POST",
    body: JSON.stringify({ motivo }),
  });
}

export async function encerrarSessoesUsuario(id: number): Promise<unknown> {
  return apiRequest(`/admin/users/${id}/revoke-sessions`, { method: "POST" });
}

export async function redefinirCredenciaisUsuario(
  id: number,
): Promise<unknown> {
  return apiRequest(`/admin/users/${id}/reset-credentials`, { method: "POST" });
}

export async function listarSessoesUsuario(
  id: number,
  cursor: string | null = null,
  activeOnly = false,
): Promise<AdminCursorPage<AdminSession>> {
  return pageOf<AdminSession>(
    await apiRequest<unknown>(
      `/admin/users/${id}/sessions${query({ cursor, size: 20, activeOnly })}`,
    ),
  );
}

export async function listarAuditoriaUsuario(
  id: number,
  cursor: string | null = null,
): Promise<AdminCursorPage<AdminAuditEvent>> {
  return pageOf<AdminAuditEvent>(
    await apiRequest<unknown>(
      `/admin/users/${id}/audit${query({ cursor, size: 20 })}`,
    ),
  );
}

export async function listarTecnicos(
  params: {
    status?: AccountStatus | null;
    search?: string;
    cursor?: string | null;
    size?: number;
  } = {},
): Promise<AdminCursorPage<AdminUserListItem>> {
  return pageOf<AdminUserListItem>(
    await apiRequest<unknown>(
      `/admin/technicians${query({
        status: params.status,
        search: params.search?.trim(),
        cursor: params.cursor,
        size: params.size ?? 20,
      })}`,
    ),
  );
}

export async function obterTecnico(id: number): Promise<AdminUserDetail> {
  return apiRequest<AdminUserDetail>(`/admin/technicians/${id}`);
}

export async function criarTecnicoAdmin(
  nomeCompleto: string,
  email: string,
): Promise<CredencialTecnico> {
  return apiRequest(`/admin/technicians`, {
    method: "POST",
    body: JSON.stringify({ nomeCompleto, email }),
  });
}

export async function atualizarTecnico(
  id: number,
  payload: { nomeCompleto?: string; email?: string },
): Promise<AdminUserDetail> {
  return apiRequest(`/admin/technicians/${id}`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
}

export async function regenerarCredencialTecnico(
  id: number,
): Promise<CredencialTecnico> {
  return apiRequest(`/admin/technicians/${id}/regenerate-credentials`, {
    method: "POST",
  });
}

export async function revogarCredencialTecnico(id: number): Promise<unknown> {
  return apiRequest(`/admin/technicians/${id}/revoke-credentials`, {
    method: "POST",
  });
}

export async function definirTecnicoAtivo(
  id: number,
  ativo: boolean,
  motivo: string,
): Promise<AdminUserDetail> {
  return apiRequest(
    `/admin/technicians/${id}/${ativo ? "enable" : "disable"}`,
    {
      method: "POST",
      body: JSON.stringify({ motivo }),
    },
  );
}

export async function encerrarSessoesTecnico(id: number): Promise<unknown> {
  return apiRequest(`/admin/technicians/${id}/revoke-sessions`, {
    method: "POST",
  });
}

export async function promoverParaTecnico(
  userId: number,
): Promise<AdminUserDetail> {
  return apiRequest(`/admin/technicians/promote/${userId}`, { method: "POST" });
}
