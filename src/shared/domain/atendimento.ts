/** Valores publicados pelo backend `Gravidade`. */
export type Gravidade =
  | "MUITO_BAIXO"
  | "BAIXO"
  | "MEDIO"
  | "ALTO"
  | "MUITO_ALTO";

export type NivelGravidade = 1 | 2 | 3 | 4 | 5;

/** Estados oficiais publicados pelo backend `EstadoAtendimento`. */
export type EstadoAtendimento =
  | "ABERTO"
  | "EM_ANALISE"
  | "CLASSIFICADO"
  | "AGUARDANDO_ATENDIMENTO"
  | "EM_ATENDIMENTO"
  | "AGUARDANDO_ENTREGA"
  | "RECEBIDO"
  | "EM_DIAGNOSTICO"
  | "EM_ANALISE_VIABILIDADE_TECNICA"
  | "EM_MANUTENCAO"
  | "AGUARDANDO_RETIRADA_ENTREGA"
  | "DEVOLVIDO"
  | "CONCLUIDO"
  | "EXPIRADO"
  | "CANCELADO"
  | "ENCERRADO_INVIABILIDADE_TECNICA_REPARO";
