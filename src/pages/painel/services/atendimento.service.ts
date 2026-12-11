/**
 * Encapsula leitura, paginação, histórico, anexos e mutações de gravidade/estado dos atendimentos consumidos pelo painel.
 *
 * @remarks
 * Contratos principais: `adicionarAnexos`, `alterarEstado`, `alterarGravidade`, `excluirAnexo`, `fazerLogout`, `listarAnexos`, `listarAtendimentos`, `obterArquivoAnexo`, `obterDetalhe`, `obterFila`, `obterHistorico`, `obterHistoricoCursor`, `obterPerfil`, `obterResumo`. Efeitos observáveis: requisições HTTP, processamento de arquivos/FormData.
 */
import { apiBlob, apiRequest } from "../../../services/apiClient";
import { logout } from "../../../services/auth.service";
import type {
  AnexoAtendimento,
  ArquivoAnexo,
  Atendimento,
  AtendimentoApi,
  CursorPage,
  EstadoAtendimento,
  FilaAtendimento,
  HistoricoEvento,
  Pagina,
  PerfilSessao,
  ResumoPainel,
} from "../types/homePanel.types";

function normalizarAtendimento(valor: AtendimentoApi): Atendimento {
  const estado = valor.estado ?? valor.estadoAtendimento;
  if (!estado) {
    throw new Error(
      `Atendimento ${valor.id ?? "desconhecido"} retornado sem etapa.`,
    );
  }
  const restante = { ...valor };
  delete restante.estadoAtendimento;
  return { ...restante, estado } as Atendimento;
}

function cursorPageOf<T>(raw: unknown): CursorPage<T> {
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

export async function obterPerfil(): Promise<PerfilSessao> {
  return apiRequest<PerfilSessao>("/auth/me");
}

/** Listagem oficial: navegação incremental sem contagem total obrigatória. */
export async function listarAtendimentos(
  cursor: string | null,
  quantidade: number,
  gravidade: number | null,
  estado: EstadoAtendimento | null = null,
): Promise<CursorPage<Atendimento>> {
  const qs = new URLSearchParams({ quantidade: String(quantidade) });
  if (cursor) qs.set("cursor", cursor);
  if (gravidade !== null) qs.set("gravidade", String(gravidade));
  if (estado) qs.set("estado", estado);

  const raw = await apiRequest<unknown>(
    `/atendimento/list/cursor?${qs.toString()}`,
  );
  let pageRaw: unknown = raw;
  if (raw && typeof raw === "object" && "atendimentos" in raw) {
    pageRaw = (raw as Record<string, unknown>).atendimentos;
  }
  const page = cursorPageOf<AtendimentoApi>(pageRaw);
  return {
    ...page,
    items: page.items.map(normalizarAtendimento),
  };
}

export async function obterResumo(): Promise<ResumoPainel> {
  return apiRequest<ResumoPainel>("/atendimento/resumo");
}

export async function obterDetalhe(id: number): Promise<Atendimento> {
  return normalizarAtendimento(
    await apiRequest<AtendimentoApi>(`/atendimento/${id}`),
  );
}

export async function obterFila(id: number): Promise<FilaAtendimento> {
  return apiRequest<FilaAtendimento>(`/atendimento/${id}/fila`);
}

export async function obterHistoricoCursor(
  id: number,
  cursor: string | null = null,
  quantidade = 50,
): Promise<CursorPage<HistoricoEvento>> {
  const qs = new URLSearchParams({ quantidade: String(quantidade) });
  if (cursor) qs.set("cursor", cursor);
  return cursorPageOf<HistoricoEvento>(
    await apiRequest<unknown>(
      `/atendimento/${id}/historico/cursor?${qs.toString()}`,
    ),
  );
}

/** Mantido para o detalhe: primeira janela recente do histórico. */
export async function obterHistorico(id: number): Promise<HistoricoEvento[]> {
  return (await obterHistoricoCursor(id, null, 50)).items;
}

export async function listarAnexos(
  atendimentoId: number,
  pagina = 0,
  quantidade = 50,
): Promise<Pagina<AnexoAtendimento>> {
  const qs = new URLSearchParams({
    pagina: String(pagina),
    quantidade: String(quantidade),
  });
  const raw = await apiRequest<Record<string, unknown>>(
    `/atendimento/${atendimentoId}/anexos?${qs.toString()}`,
  );
  const content = Array.isArray(raw?.content)
    ? (raw.content as AnexoAtendimento[])
    : Array.isArray(raw)
      ? (raw as unknown as AnexoAtendimento[])
      : [];
  return {
    content,
    page: Number(raw?.page ?? raw?.number ?? pagina),
    size: Number(raw?.size ?? quantidade),
    hasNext: Boolean(raw?.hasNext ?? false),
    nextCursor: null,
  };
}

function nomeDisposition(valor: string | null): string | null {
  if (!valor) return null;
  const utf = valor.match(/filename\*=UTF-8''([^;]+)/i)?.[1];
  if (utf) {
    try {
      return decodeURIComponent(utf.replace(/^"|"$/g, ""));
    } catch {
      return utf;
    }
  }
  return valor.match(/filename="?([^";]+)"?/i)?.[1]?.trim() ?? null;
}

export async function obterArquivoAnexo(
  anexoId: number,
): Promise<ArquivoAnexo> {
  const r = await apiBlob(`/atendimento/anexos/${anexoId}/arquivo`);
  return {
    blob: r.blob,
    nomeSugerido: nomeDisposition(r.disposition),
    mimeType: r.contentType,
  };
}

export async function adicionarAnexos(
  atendimentoId: number,
  arquivos: File[],
): Promise<unknown[]> {
  const enviados: unknown[] = [];
  // Uploads grandes são enviados em sequência para não multiplicar buffers,
  // arquivos temporários e conexões JDBC quando o usuário seleciona vários anexos.
  for (const arquivo of arquivos) {
    const body = new FormData();
    body.append("file", arquivo);
    enviados.push(
      await apiRequest(`/atendimento/${atendimentoId}/anexos`, {
        method: "POST",
        body,
      }),
    );
  }
  return enviados;
}

export async function excluirAnexo(anexoId: number): Promise<void> {
  return apiRequest(`/atendimento/anexos/${anexoId}`, { method: "DELETE" });
}

export async function alterarGravidade(
  id: number,
  gravidade: number,
): Promise<Atendimento> {
  return normalizarAtendimento(
    await apiRequest<AtendimentoApi>(`/atendimento/${id}/gravidade`, {
      method: "PATCH",
      body: JSON.stringify({ gravidade: String(gravidade) }),
    }),
  );
}

export async function alterarEstado(
  id: number,
  estado: EstadoAtendimento,
): Promise<Atendimento> {
  return normalizarAtendimento(
    await apiRequest<AtendimentoApi>(`/atendimento/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ estado }),
    }),
  );
}

export async function fazerLogout(): Promise<void> {
  await logout();
}
