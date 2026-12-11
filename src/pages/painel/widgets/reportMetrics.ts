/**
 * Define contratos, funções ou utilidades TypeScript associados a report Metrics.
 *
 * @remarks
 * Contratos principais: `SeverityReportItem`, `SeverityReportModel`, `buildSeverityReport`.
 */
import type { ResumoPainel } from "../types/homePanel.types";

const REPORT_SEVERITIES = [
  { level: 1 as const, legacyKey: "MUITO_BAIXO", label: "Muito baixo" },
  { level: 2 as const, legacyKey: "BAIXO", label: "Baixo" },
  { level: 3 as const, legacyKey: "MEDIO", label: "Médio" },
  { level: 4 as const, legacyKey: "ALTO", label: "Alto" },
  { level: 5 as const, legacyKey: "MUITO_ALTO", label: "Muito alto" },
] as const;

export type SeverityReportItem = {
  level: 1 | 2 | 3 | 4 | 5;
  label: string;
  count: number;
  percentage: number;
};

export type SeverityReportModel = {
  total: number;
  classified: number;
  unclassified: number;
  classifiedPercentage: number;
  unclassifiedPercentage: number;
  severities: SeverityReportItem[];
};

function finiteNonNegative(value: unknown): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
}

function percentage(value: number, total: number): number {
  if (total <= 0 || value <= 0) return 0;
  return Math.min(100, (value / total) * 100);
}

function severityCount(
  resumo: ResumoPainel,
  level: number,
  legacyKey: string,
): number {
  return finiteNonNegative(
    resumo.porGravidade?.[`G${level}`] ??
      resumo.porGravidade?.[String(level)] ??
      resumo.porGravidade?.[legacyKey] ??
      0,
  );
}

/**
 * Transforma o resumo autoritativo do backend em UMA série canônica G1..G5.
 * Todos os modos de gráfico consomem exatamente `count` e `percentage` desta
 * série. Não existe segunda série acumulada escondida.
 */
export function buildSeverityReport(resumo: ResumoPainel): SeverityReportModel {
  const total = finiteNonNegative(resumo.total);

  const severities = REPORT_SEVERITIES.map((gravidade) => {
    const count = severityCount(resumo, gravidade.level, gravidade.legacyKey);
    return {
      level: gravidade.level,
      label: gravidade.label,
      count,
      percentage: percentage(count, total),
    } satisfies SeverityReportItem;
  });

  const classified = severities.reduce((sum, item) => sum + item.count, 0);
  const unclassified = Math.max(0, total - classified);

  return {
    total,
    classified,
    unclassified,
    classifiedPercentage: percentage(classified, total),
    unclassifiedPercentage: percentage(unclassified, total),
    severities,
  };
}
