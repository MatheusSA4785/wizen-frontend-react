/**
 * Encapsula os contratos do fluxo técnico de diagnóstico, manutenção, inviabilidade e devolução de atendimentos.
 *
 * @remarks
 * Contratos principais: `aprovarInviabilidade`, `confirmarDevolucao`, `obterRegistroTecnico`, `registrarDevolucao`, `registrarDiagnostico`, `registrarInviabilidade`, `registrarManutencao`. Efeitos observáveis: requisições HTTP.
 */
import { apiRequest } from "../../../services/apiClient";
import type {
  DevolucaoDto,
  DevolucaoInput,
  DiagnosticoDto,
  DiagnosticoInput,
  DominioTecnico,
  InviabilidadeDto,
  InviabilidadeInput,
  ManutencaoDto,
  ManutencaoInput,
  RegistroTecnico,
} from "./technical.contracts";

export async function obterRegistroTecnico(
  id: number,
  dominio: DominioTecnico,
): Promise<RegistroTecnico | null> {
  return apiRequest<RegistroTecnico>(`/atendimento/${id}/${dominio}`);
}

export async function registrarDiagnostico(
  id: number,
  payload: DiagnosticoInput,
): Promise<DiagnosticoDto> {
  return apiRequest(`/atendimento/${id}/diagnostico`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function registrarManutencao(
  id: number,
  payload: ManutencaoInput,
): Promise<ManutencaoDto> {
  return apiRequest(`/atendimento/${id}/manutencao`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function registrarInviabilidade(
  id: number,
  payload: InviabilidadeInput,
): Promise<InviabilidadeDto> {
  return apiRequest(`/atendimento/${id}/inviabilidade`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function aprovarInviabilidade(
  id: number,
): Promise<InviabilidadeDto> {
  return apiRequest(`/atendimento/${id}/inviabilidade/aprovar`, {
    method: "PATCH",
  });
}

export async function registrarDevolucao(
  id: number,
  payload: DevolucaoInput,
): Promise<DevolucaoDto> {
  return apiRequest(`/atendimento/${id}/devolucao`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function confirmarDevolucao(id: number): Promise<DevolucaoDto> {
  return apiRequest(`/atendimento/${id}/devolucao/confirmar`, {
    method: "PATCH",
  });
}
