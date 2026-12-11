/**
 * Superfície exportada do módulo.
 *
 * @remarks
 * Os contratos públicos deste arquivo são:
 * `atendimentoPrincipal`, `cargoLabel`, `cpfFormatado`, `dataHora`, `estadoEhTerminal`, `estadosVisitados`,
 * `extensaoArquivo`, `filtrarBusca`, `filtroParaApi`, `formatarDescricaoHistorico`,
 * `gravidadeEhClassificada`, `gravidadeLabel`, `moedaBRL`, `nivelGravidade`, `normalizarBusca`,
 * `numeroEtapa`, `percentualFluxo`, `protocolo`, `statusDescricao`, `statusLabel`, `tamanhoArquivo`,
 * `transicoesPermitidas`.
 */
/**
 * Reúne funções utilitárias e normalizações usadas pelo domínio de home Panel.
 *
 * @remarks
 * Contratos principais: `atendimentoPrincipal`, `cargoLabel`, `cpfFormatado`, `dataHora`, `estadoEhTerminal`, `estadosVisitados`, `extensaoArquivo`, `filtrarBusca`, `filtroParaApi`, `formatarDescricaoHistorico`, `gravidadeEhClassificada`, `gravidadeLabel`, `moedaBRL`, `nivelGravidade` e outros contratos exportados.
 */
import {
  ESTADOS_ATENDIMENTO,
  GRAVIDADES,
  TERMINAIS,
} from "../constants/homePanel.constants";
import type {
  Atendimento,
  Cargo,
  EstadoAtendimento,
  FiltroGravidade,
  Gravidade,
  HistoricoEvento,
  NivelGravidade,
} from "../types/homePanel.types";

export function cargoLabel(cargo: Cargo): string {
  if (cargo === "ADMIN") return "Administrador";
  if (cargo === "TECNICO") return "Técnico";
  return "Cliente";
}
export function protocolo(id: number): string {
  return `AT-${String(id).padStart(4, "0")}`;
}

export function nivelGravidade(
  gravidade: Gravidade | null | undefined,
): NivelGravidade {
  const normal = String(gravidade ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toUpperCase();
  if (normal === "MUITO_ALTO" || normal === "5") return 5;
  if (normal === "ALTO" || normal === "4") return 4;
  if (normal === "MEDIO" || normal === "3") return 3;
  if (normal === "BAIXO" || normal === "2") return 2;
  return 1;
}
export function gravidadeLabel(
  gravidade: Gravidade | null | undefined,
): string {
  const nivel = nivelGravidade(gravidade);
  const g = GRAVIDADES.find((item) => item.nivel === nivel);
  return `G${nivel} · ${g?.rotulo ?? "Muito baixo"}`;
}
export function gravidadeEhClassificada(atendimento: Atendimento): boolean {
  return atendimento.gravidade !== null && atendimento.gravidade !== undefined;
}
export function filtroParaApi(filtro: FiltroGravidade): number | null {
  return filtro === "TODAS" ? null : filtro;
}

export function numeroEtapa(estado: EstadoAtendimento): number {
  return ESTADOS_ATENDIMENTO.find((e) => e.valor === estado)?.ordem ?? 0;
}
export function statusLabel(estado: EstadoAtendimento): string {
  return (
    ESTADOS_ATENDIMENTO.find((e) => e.valor === estado)?.rotulo ??
    String(estado)
  );
}
export function statusDescricao(estado: EstadoAtendimento): string {
  return (
    ESTADOS_ATENDIMENTO.find((e) => e.valor === estado)?.descricao ??
    "Estado registrado pelo sistema."
  );
}
export function estadoEhTerminal(estado: EstadoAtendimento): boolean {
  return TERMINAIS.has(estado);
}
export function percentualFluxo(estado: EstadoAtendimento): number {
  const numero = numeroEtapa(estado);
  if (estadoEhTerminal(estado))
    return estado === "CONCLUIDO"
      ? 100
      : Math.min(100, Math.round((Math.min(numero, 12) / 12) * 100));
  return Math.max(4, Math.round((Math.min(numero, 12) / 12) * 100));
}
export function estadosVisitados(
  estado: EstadoAtendimento,
  historico: HistoricoEvento[] = [],
): Set<EstadoAtendimento> {
  const atual = numeroEtapa(estado);
  const set = new Set<EstadoAtendimento>();
  ESTADOS_ATENDIMENTO.forEach((e) => {
    if (e.ordem <= Math.min(atual, 12)) set.add(e.valor);
  });
  historico.forEach((e) => {
    if (e.estadoNovo) set.add(e.estadoNovo);
    if (e.estadoAnterior) set.add(e.estadoAnterior);
  });
  set.add(estado);
  return set;
}

export function transicoesPermitidas(
  estado: EstadoAtendimento,
): EstadoAtendimento[] {
  /*
   * Somente as mudanças aceitas pela ação geral aparecem aqui.
   * Diagnóstico, análise de reparo, manutenção, devolução e liberação por
   * pagamento possuem ações próprias no painel.
   */
  const mapa: Partial<Record<EstadoAtendimento, EstadoAtendimento[]>> = {
    ABERTO: ["EM_ANALISE", "CANCELADO"],
    CLASSIFICADO: ["EM_ANALISE", "AGUARDANDO_ATENDIMENTO", "CANCELADO"],
    AGUARDANDO_ATENDIMENTO: ["EM_ATENDIMENTO", "CANCELADO"],
    EM_ATENDIMENTO: ["AGUARDANDO_ENTREGA", "CONCLUIDO", "CANCELADO"],
    AGUARDANDO_ENTREGA: ["RECEBIDO", "CANCELADO"],
    RECEBIDO: ["EM_DIAGNOSTICO", "CANCELADO"],
    EXPIRADO: ["CANCELADO"],
  };
  return mapa[estado] ?? [];
}

export function dataHora(valor?: string | null): string {
  if (!valor) return "—";
  const d = new Date(valor);
  return Number.isNaN(d.getTime())
    ? valor
    : new Intl.DateTimeFormat("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }).format(d);
}
export function moedaBRL(
  valorCentavos?: number | null,
  valor?: number | string | null,
): string {
  let n: number | null = null;
  if (typeof valorCentavos === "number") n = valorCentavos / 100;
  else if (typeof valor === "number") n = valor;
  else if (
    typeof valor === "string" &&
    valor.trim() &&
    Number.isFinite(Number(valor.replace(",", ".")))
  )
    n = Number(valor.replace(",", "."));
  return n === null
    ? "—"
    : new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
      }).format(n);
}
export function cpfFormatado(cpf?: string | null): string {
  const d = (cpf ?? "").replace(/\D/g, "");
  return d.length === 11
    ? d.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4")
    : cpf || "—";
}
export function tamanhoArquivo(bytes: number): string {
  if (!Number.isFinite(bytes)) return "—";
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}
export function extensaoArquivo(nome: string): string {
  return nome.includes(".")
    ? (nome.split(".").pop()?.toUpperCase() ?? "ARQUIVO")
    : "ARQUIVO";
}
export function normalizarBusca(v: string): string {
  return v
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}
export function filtrarBusca(
  itens: Atendimento[],
  busca: string,
): Atendimento[] {
  const q = normalizarBusca(busca.trim());
  if (!q) return itens;
  return itens.filter((a) =>
    normalizarBusca(
      [
        protocolo(a.id),
        a.nomeCompleto,
        a.tipoAparelho,
        a.tituloProblema,
        a.numeroDeSerie ?? "",
        statusLabel(a.estado),
        gravidadeLabel(a.gravidade),
      ].join(" "),
    ).includes(q),
  );
}
export function atendimentoPrincipal(itens: Atendimento[]): Atendimento | null {
  return itens.find((a) => !estadoEhTerminal(a.estado)) ?? itens[0] ?? null;
}
export function formatarDescricaoHistorico(evento: HistoricoEvento): string {
  return evento.descricao || evento.tipo.replaceAll("_", " ").toLowerCase();
}
