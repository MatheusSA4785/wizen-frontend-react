/**
 * Declara os contratos de dados do formulário de atendimento e os tipos compartilhados entre hooks, widgets e serviço de envio.
 *
 * @remarks
 * Contratos principais: `AnexoCriado`, `AtendimentoCriado`, `CampoFormulario`, `CargoSessao`, `FormularioAtendimento`, `PerfilSessao`, `ResultadoSelecaoArquivos`. Efeitos observáveis: processamento de arquivos/FormData.
 */
import type { Cargo, PerfilSessaoCompartilhado } from "../../../shared/domain/session";
import type { EstadoAtendimento, Gravidade } from "../../../shared/domain/atendimento";
import type { ProprietarioReferencia } from "../../../shared/domain/owner";

export type CampoFormulario = keyof FormularioAtendimento;

export type FormularioAtendimento = {
  nomeCompleto: string;
  cpf: string;
  tipoAparelho: string;
  numeroDeSerie: string;
  tituloProblema: string;
  descricaoProblema: string;
};

export type CargoSessao = Cargo;
export type PerfilSessao = PerfilSessaoCompartilhado;

export type AnexoCriado = {
  id: number;
  atendimentoId: number | null;
  usuarioEmissorId: number;
  uuid: string | null;
  nomeArquivo: string;
  mimeType: string;
  tamanho: number;
  createdAt: string;
  modifiedAt: string;
  proprietario: ProprietarioReferencia | null;
};

export type AtendimentoCriado = {
  id: number;
  idUsuario: number;
  nomeCompleto: string;
  cpf: string;
  tipoAparelho: string;
  numeroDeSerie: string | null;
  tituloProblema: string;
  descricaoProblema: string;
  gravidade: Gravidade | null;
  estado: EstadoAtendimento;
  createdAt: string;
  anexos: AnexoCriado[];
  proprietario: ProprietarioReferencia | null;
};

export type ResultadoSelecaoArquivos = {
  arquivos: File[];
  rejeitados: string[];
};
