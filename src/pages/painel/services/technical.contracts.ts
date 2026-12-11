/**
 * Declara tipos de entrada, resultados e registros usados pelo fluxo técnico do atendimento.
 *
 * @remarks
 * Contratos principais: `DevolucaoDto`, `DevolucaoInput`, `DiagnosticoDto`, `DiagnosticoInput`, `DominioTecnico`, `InviabilidadeDto`, `InviabilidadeInput`, `ManutencaoDto`, `ManutencaoInput`, `ModoDevolucao`, `RegistroTecnico`, `ResultadoDiagnostico`.
 */
import type { ProprietarioReferencia } from "../types/homePanel.types";

/** Valores publicados por ResultadoDiagnostico no backend. */
export type ResultadoDiagnostico =
  | "REQUER_MANUTENCAO"
  | "SEM_NECESSIDADE_MANUTENCAO"
  | "ANALISAR_VIABILIDADE_TECNICA";

/** Valores publicados por ModoDevolucao no backend. */
export type ModoDevolucao = "RETIRADA" | "ENVIO";

export interface DiagnosticoInput {
  descricao: string;
  resultado: ResultadoDiagnostico;
}

export interface ManutencaoInput {
  descricaoServico: string;
  pecasTrocadas?: string | null;
}

export interface InviabilidadeInput {
  detalhamento: string;
  orientacoesCliente: string;
}

export interface DevolucaoInput {
  modo: ModoDevolucao;
  /** ISO-8601 LocalDateTime. O backend usa o instante atual quando omitido. */
  dataDevolucao?: string | null;
  laudoTecnico: string;
  observacao?: string | null;
}

interface RegistroTecnicoBase {
  id: number;
  atendimentoId: number;
  proprietario: ProprietarioReferencia | null;
  createdAt: string;
}

export interface DiagnosticoDto extends RegistroTecnicoBase {
  tecnicoNome: string;
  descricao: string;
  resultado: ResultadoDiagnostico;
}

export interface ManutencaoDto extends RegistroTecnicoBase {
  tecnicoNome: string;
  descricaoServico: string;
  pecasTrocadas: string | null;
}

export interface InviabilidadeDto extends RegistroTecnicoBase {
  tecnicoNome: string;
  detalhamento: string;
  orientacoesCliente: string;
  aprovadorNome: string | null;
  aprovadoEm: string | null;
  modifiedAt: string;
}

export interface DevolucaoDto extends RegistroTecnicoBase {
  responsavelNome: string;
  modo: ModoDevolucao;
  dataDevolucao: string;
  laudoTecnico: string;
  observacao: string | null;
  confirmadaEm: string | null;
  confirmadaPorNome: string | null;
  modifiedAt: string;
}

export type RegistroTecnico = DiagnosticoDto | ManutencaoDto | InviabilidadeDto | DevolucaoDto;
export type DominioTecnico = "diagnostico" | "manutencao" | "inviabilidade" | "devolucao";
