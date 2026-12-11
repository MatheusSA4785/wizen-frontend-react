/**
 * Centraliza constantes e metadados estáveis usados pelo fluxo de home Panel.
 *
 * @remarks
 * Contratos principais: `ESTADOS_ATENDIMENTO`, `ESTADOS_TERMINAIS`, `FLUXO_PRINCIPAL`, `GRAVIDADES`, `NAV_ITEMS`, `NAV_PERMISSION_NAMES`, `NavItem`, `TERMINAIS`, `navVisivel`.
 */
import { PERMISSOES } from "../permissions/permission.types";
import type { PermissaoNome } from "../permissions/permission.types";
import type {
  EtapaAtendimento,
  Gravidade,
  NivelGravidade,
  SecaoPainel,
} from "../types/homePanel.types";

export const GRAVIDADES: Array<{
  nivel: NivelGravidade;
  valor: Gravidade;
  rotulo: string;
}> = [
  { nivel: 1, valor: "MUITO_BAIXO", rotulo: "Muito baixo" },
  { nivel: 2, valor: "BAIXO", rotulo: "Baixo" },
  { nivel: 3, valor: "MEDIO", rotulo: "Médio" },
  { nivel: 4, valor: "ALTO", rotulo: "Alto" },
  { nivel: 5, valor: "MUITO_ALTO", rotulo: "Muito alto" },
];

export const ESTADOS_ATENDIMENTO: EtapaAtendimento[] = [
  {
    ordem: 1,
    valor: "ABERTO",
    rotulo: "Aberto",
    descricao: "Solicitação registrada e protocolo criado.",
    tipo: "FLUXO",
  },
  {
    ordem: 2,
    valor: "EM_ANALISE",
    rotulo: "Em análise",
    descricao: "A equipe está fazendo a avaliação inicial.",
    tipo: "FLUXO",
  },
  {
    ordem: 3,
    valor: "CLASSIFICADO",
    rotulo: "Classificado",
    descricao: "A prioridade do atendimento foi definida.",
    tipo: "FLUXO",
  },
  {
    ordem: 4,
    valor: "AGUARDANDO_ATENDIMENTO",
    rotulo: "Aguardando atendimento",
    descricao: "O protocolo está aguardando sua vez na fila.",
    tipo: "FLUXO",
  },
  {
    ordem: 5,
    valor: "EM_ATENDIMENTO",
    rotulo: "Em atendimento",
    descricao: "A equipe iniciou o suporte ao protocolo.",
    tipo: "FLUXO",
  },
  {
    ordem: 6,
    valor: "AGUARDANDO_ENTREGA",
    rotulo: "Aguardando entrega",
    descricao: "É necessário entregar ou enviar o equipamento.",
    tipo: "FLUXO",
  },
  {
    ordem: 7,
    valor: "RECEBIDO",
    rotulo: "Recebido",
    descricao: "O equipamento foi recebido pela equipe.",
    tipo: "FLUXO",
  },
  {
    ordem: 8,
    valor: "EM_DIAGNOSTICO",
    rotulo: "Em diagnóstico",
    descricao: "O problema está sendo avaliado em detalhes.",
    tipo: "FLUXO",
  },
  {
    ordem: 9,
    valor: "EM_ANALISE_VIABILIDADE_TECNICA",
    rotulo: "Análise do reparo",
    descricao:
      "A equipe está verificando se o reparo pode seguir e em quais condições.",
    tipo: "FLUXO",
  },
  {
    ordem: 10,
    valor: "EM_MANUTENCAO",
    rotulo: "Em manutenção",
    descricao: "O serviço autorizado está sendo executado.",
    tipo: "FLUXO",
  },
  {
    ordem: 11,
    valor: "AGUARDANDO_RETIRADA_ENTREGA",
    rotulo: "Pronto para devolução",
    descricao: "O equipamento está pronto para retirada ou envio.",
    tipo: "FLUXO",
  },
  {
    ordem: 12,
    valor: "DEVOLVIDO",
    rotulo: "Devolvido",
    descricao: "A devolução foi confirmada.",
    tipo: "FLUXO",
  },
  {
    ordem: 13,
    valor: "CONCLUIDO",
    rotulo: "Concluído",
    descricao: "O atendimento foi finalizado com sucesso.",
    tipo: "TERMINAL",
  },
  {
    ordem: 14,
    valor: "EXPIRADO",
    rotulo: "Prazo encerrado",
    descricao: "O prazo de entrega do equipamento foi ultrapassado.",
    tipo: "TERMINAL",
  },
  {
    ordem: 15,
    valor: "CANCELADO",
    rotulo: "Cancelado",
    descricao: "O atendimento foi cancelado.",
    tipo: "TERMINAL",
  },
  {
    ordem: 16,
    valor: "ENCERRADO_INVIABILIDADE_TECNICA_REPARO",
    rotulo: "Encerrado sem reparo",
    descricao:
      "A avaliação concluiu que o reparo não é viável e o laudo foi aprovado.",
    tipo: "TERMINAL",
  },
];

export const FLUXO_PRINCIPAL = ESTADOS_ATENDIMENTO.filter(
  (e) => e.tipo === "FLUXO",
);
export const ESTADOS_TERMINAIS = ESTADOS_ATENDIMENTO.filter(
  (e) => e.tipo === "TERMINAL",
);

export type NavItem = {
  secao: SecaoPainel;
  rotulo: string;
  icone: string;
  /** Uma ação basta para tornar a seção útil. */
  anyOf?: readonly PermissaoNome[];
  /** Todas as ações são necessárias para a seção. */
  allOf?: readonly PermissaoNome[];
};

/**
 * Navegação única orientada por capacidade. Não existe mais menu por cargo.
 * O cargo é apenas metadado de identidade; a visibilidade vem do backend.
 */
export const NAV_ITEMS: readonly NavItem[] = [
  {
    secao: "visao",
    rotulo: "Visão",
    icone: "▦",
    anyOf: [
      PERMISSOES.VIEW_OWN_ATENDIMENTO,
      PERMISSOES.VIEW_GLOBAL_ATENDIMENTOS,
    ],
  },
  {
    secao: "fila",
    rotulo: "Atendimentos",
    icone: "≡",
    anyOf: [
      PERMISSOES.VIEW_OWN_ATENDIMENTO,
      PERMISSOES.VIEW_GLOBAL_ATENDIMENTOS,
    ],
  },
  {
    secao: "historico",
    rotulo: "Histórico",
    icone: "◷",
    allOf: [PERMISSOES.VIEW_GLOBAL_ATENDIMENTOS],
  },
  {
    secao: "novo-atendimento",
    rotulo: "Novo atendimento",
    icone: "+",
    allOf: [PERMISSOES.CREATE_ATENDIMENTO],
  },
  {
    secao: "garantias",
    rotulo: "Garantias",
    icone: "◇",
    allOf: [PERMISSOES.VIEW_WARRANTY],
  },
  {
    secao: "sinistros",
    rotulo: "Pedidos de cobertura",
    icone: "!",
    allOf: [PERMISSOES.ANALYZE_WARRANTY_CLAIM],
  },
  {
    secao: "usuarios",
    rotulo: "Pessoas",
    icone: "◎",
    allOf: [PERMISSOES.MANAGE_USERS],
  },
  {
    secao: "tecnicos",
    rotulo: "Equipe técnica",
    icone: "◇",
    allOf: [PERMISSOES.MANAGE_TECHNICIANS],
  },
  {
    secao: "relatorios",
    rotulo: "Relatórios",
    icone: "▥",
    allOf: [PERMISSOES.VIEW_AUDIT],
  },
  {
    secao: "configuracoes",
    rotulo: "Orientações",
    icone: "i",
    allOf: [PERMISSOES.MANAGE_USERS],
  },
  { secao: "conta", rotulo: "Minha conta", icone: "○" },
];

export const NAV_PERMISSION_NAMES: readonly PermissaoNome[] = Array.from(
  new Set(
    NAV_ITEMS.flatMap((item) => [...(item.anyOf ?? []), ...(item.allOf ?? [])]),
  ),
);

export function navVisivel(
  item: NavItem,
  can: (permission: PermissaoNome) => boolean,
): boolean {
  if (item.allOf && !item.allOf.every(can)) return false;
  if (item.anyOf && !item.anyOf.some(can)) return false;
  return true;
}

export const TERMINAIS = new Set([
  "CONCLUIDO",
  "EXPIRADO",
  "CANCELADO",
  "ENCERRADO_INVIABILIDADE_TECNICA_REPARO",
]);
