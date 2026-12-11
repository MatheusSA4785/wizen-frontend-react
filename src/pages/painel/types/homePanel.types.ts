/**
 * Superfície exportada do módulo.
 *
 * @remarks
 * Os contratos públicos deste arquivo são:
 * `ActionAvailability`, `ActionMapResponse`, `AdminAuditEvent`, `AdminCursorPage`, `AdminSession`,
 * `AdminSessionSummary`, `AdminUserDetail`, `AdminUserListItem`, `AnexoAtendimento`, `ArquivoAnexo`,
 * `Atendimento`, `AtendimentoApi`, `AuditOutcome`, `BudgetStatus`, `Cobranca`, `ContextualAction`,
 * `CredencialTecnico`, `CursorPage`, `EtapaAtendimento`, `FilaAtendimento`, `FiltroGravidade`, `Garantia`,
 * `GarantiaStatus`, `HistoricoEvento`, `OfertaGarantia`, `Orcamento`, `OrigemGarantia`, `Pagamento`,
 * `Pagina`, `PaymentProviderName`, `PaymentPurpose`, `PaymentStatus`, `PerfilSessao`, `PlanoGarantia`,
 * `ResumoPainel`, `SecaoPainel`, `Sinistro`, `SinistroStatus`, `TipoEtapa`, `WarrantyOfferStatus`.
 */
/**
 * Centraliza contratos de tipos usados pelo painel para sessão, atendimento, paginação, garantia, pagamentos, pessoas e demais recursos representados na interface.
 *
 * @remarks
 * Contratos principais: `ActionAvailability`, `ActionMapResponse`, `AdminAuditEvent`, `AdminCursorPage`, `AdminSession`, `AdminSessionSummary`, `AdminUserDetail`, `AdminUserListItem`, `AnexoAtendimento`, `ArquivoAnexo`, `Atendimento`, `AtendimentoApi`, `AuditOutcome`, `BudgetStatus` e outros contratos exportados. Efeitos observáveis: processamento de arquivos/FormData.
 */
import type {
  AccountStatus,
  Cargo,
  PerfilSessaoCompartilhado,
} from "../../../shared/domain/session";
import type {
  EstadoAtendimento,
  Gravidade,
  NivelGravidade,
} from "../../../shared/domain/atendimento";
import type { ProprietarioReferencia } from "../../../shared/domain/owner";
export type { ProprietarioReferencia } from "../../../shared/domain/owner";

export type {
  AccountStatus,
  Cargo,
  EstadoAtendimento,
  Gravidade,
  NivelGravidade,
};

export type FiltroGravidade = "TODAS" | NivelGravidade;

export type TipoEtapa = "FLUXO" | "TERMINAL";
export type EtapaAtendimento = {
  ordem: number;
  valor: EstadoAtendimento;
  rotulo: string;
  descricao: string;
  tipo: TipoEtapa;
};

export type SecaoPainel =
  | "visao"
  | "fila"
  | "historico"
  | "novo-atendimento"
  | "garantias"
  | "sinistros"
  | "usuarios"
  | "tecnicos"
  | "relatorios"
  | "configuracoes"
  | "conta";

export type PerfilSessao = PerfilSessaoCompartilhado;

/**
 * Forma usada tanto nas listagens enxutas quanto no detalhe completo.
 * Campos que só existem no detalhe são opcionais para não inventar dados na tabela.
 */
export type Atendimento = {
  id: number;
  proprietario?: ProprietarioReferencia | null;
  idUsuario: number;
  nomeCompleto: string;
  cpf?: string | null;
  tipoAparelho: string;
  numeroDeSerie: string | null;
  tituloProblema: string;
  descricaoProblema?: string | null;
  gravidade: Gravidade | null;
  estado: EstadoAtendimento;
  estadoLabel?: string | null;
  createdAt: string;
  modifiedAt?: string | null;
  prazoInicio?: string | null;
  prazoLimite: string | null;
  dataRecebimento?: string | null;
};

export type AtendimentoApi = Omit<Atendimento, "estado"> & {
  estado?: EstadoAtendimento;
  estadoAtendimento?: EstadoAtendimento;
};

export type CursorPage<T> = {
  items: T[];
  size: number;
  hasNext: boolean;
  nextCursor: string | null;
};

/** Compatibilidade visual com a tabela. A navegação real é por cursor. */
export type Pagina<T> = {
  content: T[];
  page: number;
  size: number;
  hasNext: boolean;
  nextCursor: string | null;
};

export type ResumoPainel = {
  total: number;
  ativos: number;
  fila: number;
  altaPrioridade: number;
  aguardandoEntrega: number;
  concluidos: number;
  cancelados: number;
  porGravidade: Record<string, number>;
};

export type FilaAtendimento = {
  atendimentoId: number;
  proprietario?: ProprietarioReferencia | null;
  posicao: number | null;
  aFrente: number | null;
  totalNaFila: number;
  mensagem: string;
};

export type HistoricoEvento = {
  id: number;
  proprietario?: ProprietarioReferencia | null;
  tipo: string;
  descricao: string;
  responsavel: string | null;
  estadoAnterior: EstadoAtendimento | null;
  estadoNovo: EstadoAtendimento | null;
  gravidadeAnterior: Gravidade | null;
  gravidadeNova: Gravidade | null;
  createdAt: string;
};

export type AnexoAtendimento = {
  id: number;
  proprietario?: ProprietarioReferencia | null;
  atendimentoId: number;
  usuarioEmissorId: number;
  uuid: string;
  nomeArquivo: string;
  nomeOriginal?: string | null;
  mimeType: string;
  tamanho: number;
  createdAt: string;
  modifiedAt: string;
};

export type ArquivoAnexo = {
  blob: Blob;
  nomeSugerido: string | null;
  mimeType: string;
};

export type BudgetStatus =
  | "RASCUNHO"
  | "PUBLICADO"
  | "APROVADO"
  | "RECUSADO"
  | "EXPIRADO"
  | "CANCELADO";
export type PaymentStatus =
  | "PENDENTE"
  | "PAGA"
  | "FALHOU"
  | "EXPIRADA"
  | "CANCELADA";
export type PaymentPurpose = "REPARO" | "GARANTIA";
export type PaymentProviderName = "SANDBOX" | "MERCADO_PAGO";

export type Cobranca = {
  id: number;
  proprietario?: ProprietarioReferencia | null;
  atendimentoId: number | null;
  finalidade: PaymentPurpose;
  status: PaymentStatus;
  valorCentavos: number;
  moeda: string;
  provider: PaymentProviderName;
  externalReference: string | null;
  qrCode: string | null;
  pixCopiaCola: string | null;
  ticketUrl: string | null;
  expiresAt: string | null;
  paidAt: string | null;
};

export type Pagamento = Cobranca;

export type ContextualAction =
  | "OFERTAR_GARANTIA"
  | "ACEITAR_GARANTIA"
  | "CANCELAR_OFERTA_GARANTIA"
  | "CONCEDER_GARANTIA_CORTESIA"
  | "ABRIR_SINISTRO"
  | "ANALISAR_SINISTRO"
  | "REEMITIR_COBRANCA_REPARO"
  | "CONFIRMAR_PAGAMENTO";

export type ActionAvailability = {
  allowed: boolean;
  reasonCode: string | null;
  message: string | null;
};

export type ActionMapResponse = {
  actions: Partial<Record<ContextualAction, ActionAvailability>>;
};

export type Orcamento = {
  id: number;
  proprietario?: ProprietarioReferencia | null;
  atendimentoId: number | null;
  version: number;
  status: BudgetStatus;
  valorCentavos: number;
  moeda: string;
  descricao: string;
  validadeAte: string | null;
  publicadoEm: string | null;
  aprovadoEm: string | null;
  recusadoEm: string | null;
  cobranca: Cobranca | null;
};

export type WarrantyOfferStatus =
  | "OFERECIDA"
  | "AGUARDANDO_PAGAMENTO"
  | "PAGA_PRONTA_ATIVACAO"
  | "ATIVADA"
  | "RECUSADA"
  | "EXPIRADA"
  | "CANCELADA";
export type GarantiaStatus = "ATIVA" | "EXPIRADA" | "CANCELADA";
export type PlanoGarantia = "BASICO" | "INTERMEDIARIO" | "COMPLETO";
export type OrigemGarantia = "PAGA" | "CORTESIA";

export type OfertaGarantia = {
  id: number;
  proprietario?: ProprietarioReferencia | null;
  atendimentoId: number;
  plano: PlanoGarantia;
  status: WarrantyOfferStatus;
  vigenciaDias: number;
  valorCentavos: number;
  validadeAte: string | null;
  cobranca: Cobranca | null;
  observacao: string | null;
};

export type Garantia = {
  id: number;
  proprietario?: ProprietarioReferencia | null;
  atendimentoId: number;
  plano: PlanoGarantia;
  vigenciaDias: number;
  inicioVigencia: string;
  fimVigencia: string;
  origem: OrigemGarantia;
  status: GarantiaStatus;
  valorCentavos: number | null;
};

export type SinistroStatus =
  | "EM_ANALISE"
  | "APROVADO"
  | "NAO_CONTEMPLADO_PELA_COBERTURA";
export type Sinistro = {
  id: number;
  proprietario?: ProprietarioReferencia | null;
  seguroGarantiaId: number;
  atendimentoOrigemId: number;
  atendimentoGeradoId: number | null;
  estado: SinistroStatus;
  estadoLabel: string;
  descricao: string;
  justificativaAnalise: string | null;
  analisadoPorNome: string | null;
  analisadoEm: string | null;
  createdAt: string;
  modifiedAt: string;
};

export type CredencialTecnico = {
  id: number;
  nomeCompleto: string;
  email: string;
  temporaryPassword: string;
  mustChangePassword: boolean;
};

export type AdminUserListItem = {
  id: number;
  nomeCompleto: string;
  email: string;
  cargo: Cargo;
  accountStatus: AccountStatus;
  mustChangePassword: boolean;
  createdAt: string;
  modifiedAt: string;
};

export type AdminSessionSummary = {
  activeSessions: number;
  capped: boolean;
  cap: number;
};

export type AdminUserDetail = AdminUserListItem & {
  uuid: string;
  credentialsVersion: number;
  credentialsRevokedAt: string | null;
  sessions: AdminSessionSummary;
};

export type AdminSession = {
  id: number;
  proprietario?: ProprietarioReferencia | null;
  transport: "COOKIE" | "BEARER";
  ipAddress: string | null;
  userAgent: string | null;
  expiresAt: string;
  revokedAt: string | null;
  revokedReason: string | null;
  createdAt: string;
  active: boolean;
};

export type AuditOutcome = "SUCCESS" | "DENIED" | "FAILURE";

export type AdminAuditEvent = {
  id: number;
  proprietario?: ProprietarioReferencia | null;
  actorEmail: string | null;
  eventType: string;
  resourceType: string;
  resourceId: string | null;
  outcome: AuditOutcome;
  ipAddress: string | null;
  userAgent: string | null;
  details: string | null;
  createdAt: string;
};

export type AdminCursorPage<T> = CursorPage<T>;
