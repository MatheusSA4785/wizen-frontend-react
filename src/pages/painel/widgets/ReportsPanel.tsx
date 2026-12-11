/** Export default: `ReportsPanel`, principal contrato consumível deste módulo. */
/**
 * Implementa o componente de painel ReportsPanel, responsável pela interface e interação do domínio Reports Panel.
 *
 * @remarks
 * Contratos principais: `ReportsPanel`. Integrações de biblioteca: `react`.
 */
import { useMemo, useState } from "react";
import { Heading } from "../../../design-system";
import PhysicalLocationNotice from "../../../components/physical/PhysicalLocationNotice";
import type { ResumoPainel } from "../types/homePanel.types";
import { buildSeverityReport } from "./reportMetrics";
import styles from "./reports.module.css";
import sharedStyles from "./shared.module.css";

type Props = { resumo: ResumoPainel };
type ChartMode = "distribution" | "cumulative" | "optimized";

function percentLabel(value: number): string {
  return `${value.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%`;
}

export default function ReportsPanel({ resumo }: Props) {
  const [mode, setMode] = useState<ChartMode>("distribution");
  const report = useMemo(() => buildSeverityReport(resumo), [resumo]);

  const enterprisePoints = report.severities.map((item, index) => ({
    ...item,
    x: 48 + index * 108,
    y: 166 - (item.percentage / 100) * 126,
  }));
  const enterpriseLine = enterprisePoints
    .map((point) => `${point.x},${point.y}`)
    .join(" ");
  const enterpriseArea = enterprisePoints.length
    ? `48,166 ${enterpriseLine} ${enterprisePoints.at(-1)?.x ?? 480},166`
    : "";

  return (
    <div className={sharedStyles.moduleStack}>
      <section className={sharedStyles.modulePanel}>
        <div className={styles.reportHeader}>
          <div>
            <span className={sharedStyles.eyebrow}>
              Indicadores operacionais
            </span>
            <Heading level={2}>Distribuição por gravidade</Heading>
            <p>
              Cada gravidade é calculada sobre o total de {report.total}{" "}
              atendimento{report.total === 1 ? "" : "s"} do resumo oficial,
              independentemente do estado atual.
            </p>
          </div>
          <div
            className={styles.reportHeadlineMetrics}
            aria-label="Resumo de classificação"
          >
            <article>
              <span>Total</span>
              <strong>{report.total}</strong>
            </article>
            <article>
              <span>Classificados</span>
              <strong>{report.classified}</strong>
              <small>{percentLabel(report.classifiedPercentage)}</small>
            </article>
            <article>
              <span>Sem classificação</span>
              <strong>{report.unclassified}</strong>
            </article>
          </div>
        </div>

        <PhysicalLocationNotice context="manutencao" compact />

        <div
          className={styles.reportModeTabs}
          role="tablist"
          aria-label="Visualização do relatório"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "distribution"}
            onClick={() => setMode("distribution")}
          >
            Distribuição
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "cumulative"}
            onClick={() => setMode("cumulative")}
          >
            Crescente empresarial
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "optimized"}
            onClick={() => setMode("optimized")}
          >
            Otimizado
          </button>
        </div>

        {mode === "distribution" && (
          <div className={styles.reportBars} role="tabpanel">
            {report.severities.map((item) => (
              <div key={item.level} className={styles.reportRow}>
                <div>
                  <strong>
                    G{item.level} · {item.label}
                  </strong>
                  <span>
                    {item.count} · {percentLabel(item.percentage)} do total
                  </span>
                </div>
                <div
                  className={styles.reportTrack}
                  role="progressbar"
                  aria-label={`G${item.level} ${item.label}`}
                  aria-valuemin={0}
                  aria-valuemax={Math.max(1, report.total)}
                  aria-valuenow={item.count}
                >
                  <span
                    style={{ width: `${item.percentage}%` }}
                    data-g={item.level}
                  />
                </div>
              </div>
            ))}
            {report.unclassified > 0 && (
              <div className={styles.reportRow}>
                <div>
                  <strong>Sem classificação</strong>
                  <span>
                    {report.unclassified} ·{" "}
                    {percentLabel(report.unclassifiedPercentage)} do total
                  </span>
                </div>
                <div className={styles.reportTrack}>
                  <span
                    className={styles.reportUnclassifiedBar}
                    style={{ width: `${report.unclassifiedPercentage}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {mode === "cumulative" && (
          <div className={styles.enterpriseChartPanel} role="tabpanel">
            <div className={styles.enterpriseChartIntro}>
              <div>
                <strong>Comparativo empresarial por gravidade</strong>
                <span>
                  Mesmos valores da distribuição, conectados em linha para
                  comparar G1 → G5.
                </span>
              </div>
              <strong>
                {percentLabel(report.classifiedPercentage)} classificados
              </strong>
            </div>
            <div className={styles.enterpriseChartScroll}>
              <svg
                className={styles.enterpriseChart}
                viewBox="0 0 530 210"
                role="img"
                aria-label="Comparativo empresarial de atendimentos por gravidade"
              >
                {[0, 25, 50, 75, 100].map((value) => {
                  const y = 166 - (value / 100) * 126;
                  return (
                    <g key={value}>
                      <line
                        className={styles.enterpriseGridLine}
                        x1="48"
                        x2="480"
                        y1={y}
                        y2={y}
                      />
                      <text
                        className={styles.enterpriseAxisLabel}
                        x="4"
                        y={y + 4}
                      >
                        {value}%
                      </text>
                    </g>
                  );
                })}
                {enterpriseArea && (
                  <polygon
                    className={styles.enterpriseArea}
                    points={enterpriseArea}
                  />
                )}
                {enterpriseLine && (
                  <polyline
                    className={styles.enterpriseLine}
                    points={enterpriseLine}
                  />
                )}
                {enterprisePoints.map((point) => (
                  <g key={point.level}>
                    <circle
                      className={styles.enterprisePoint}
                      data-g={point.level}
                      cx={point.x}
                      cy={point.y}
                      r="6"
                    />
                    <text
                      className={styles.enterpriseValue}
                      x={point.x}
                      y={Math.max(20, point.y - 12)}
                      textAnchor="middle"
                    >
                      {point.count}
                    </text>
                    <text
                      className={styles.enterpriseCategory}
                      x={point.x}
                      y="192"
                      textAnchor="middle"
                    >
                      G{point.level}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </div>
        )}

        {mode === "optimized" && (
          <div className={styles.optimizedReport} role="tabpanel">
            <div
              className={styles.compositionBar}
              aria-label="Composição percentual por gravidade"
            >
              {report.severities
                .filter((item) => item.count > 0)
                .map((item) => (
                  <span
                    key={item.level}
                    data-g={item.level}
                    style={{ width: `${item.percentage}%` }}
                    title={`G${item.level}: ${item.count} (${percentLabel(item.percentage)})`}
                  />
                ))}
              {report.unclassified > 0 && (
                <span
                  data-g="0"
                  style={{ width: `${report.unclassifiedPercentage}%` }}
                  title={`Sem classificação: ${report.unclassified}`}
                />
              )}
            </div>
            <div className={styles.optimizedSeverityGrid}>
              {report.severities.map((item) => (
                <article key={item.level} data-g={item.level}>
                  <span>G{item.level}</span>
                  <strong>{item.count}</strong>
                  <small>
                    {percentLabel(item.percentage)} · {item.label}
                  </small>
                </article>
              ))}
              {report.unclassified > 0 && (
                <article data-g="0">
                  <span>—</span>
                  <strong>{report.unclassified}</strong>
                  <small>Sem classificação</small>
                </article>
              )}
            </div>
          </div>
        )}
      </section>

      <section className={styles.miniMetrics}>
        <article>
          <span>Concluídos</span>
          <strong>{resumo.concluidos}</strong>
        </article>
        <article>
          <span>Cancelados</span>
          <strong>{resumo.cancelados}</strong>
        </article>
        <article>
          <span>Ativos</span>
          <strong>{resumo.ativos}</strong>
        </article>
      </section>
    </div>
  );
}
