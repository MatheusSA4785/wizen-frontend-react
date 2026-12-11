/**
 * Protege por teste automatizado o contrato e as invariantes observáveis associados a report Metrics.
 *
 * @remarks
 * Integrações de biblioteca: `node:assert`, `node:test`. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import test from "node:test";
import type { ResumoPainel } from "../types/homePanel.types";
import { buildSeverityReport } from "./reportMetrics.ts";

function resumo(overrides: Partial<ResumoPainel> = {}): ResumoPainel {
  return {
    total: 10,
    ativos: 7,
    fila: 2,
    altaPrioridade: 3,
    aguardandoEntrega: 0,
    concluidos: 2,
    cancelados: 1,
    porGravidade: { G1: 1, G2: 2, G3: 0, G4: 3, G5: 1 },
    ...overrides,
  };
}

test("percentuais de gravidade usam o total de atendimentos como denominador", () => {
  const report = buildSeverityReport(resumo());
  assert.equal(report.total, 10);
  assert.deepEqual(
    report.severities.map((item) => item.percentage),
    [10, 20, 0, 30, 10],
  );
  assert.equal(report.classified, 7);
  assert.equal(report.unclassified, 3);
});

test("modelo mantém somente a métrica individual de cada gravidade", () => {
  const report = buildSeverityReport(resumo());
  assert.deepEqual(
    report.severities.map((item) => [item.count, item.percentage]),
    [
      [1, 10],
      [2, 20],
      [0, 0],
      [3, 30],
      [1, 10],
    ],
  );
  assert.ok(report.severities.every((item) => !("cumulativeCount" in item)));
  assert.ok(
    report.severities.every((item) => !("cumulativePercentage" in item)),
  );
});

test("sem classificação nunca fica negativo se o resumo estiver temporariamente divergente", () => {
  const report = buildSeverityReport(
    resumo({ total: 2, porGravidade: { G1: 1, G2: 1, G3: 1, G4: 0, G5: 0 } }),
  );
  assert.equal(report.unclassified, 0);
  assert.equal(report.classified, 3);
});

test("total zero produz percentuais finitos e iguais a zero", () => {
  const report = buildSeverityReport(resumo({ total: 0, porGravidade: {} }));
  assert.ok(report.severities.every((item) => item.percentage === 0));
  assert.equal(report.classifiedPercentage, 0);
  assert.equal(report.unclassifiedPercentage, 0);
});

test("percentuais exatos alimentam todos os gráficos sem divergência por arredondamento", () => {
  const report = buildSeverityReport(
    resumo({ total: 3, porGravidade: { G1: 1, G2: 1, G3: 1, G4: 0, G5: 0 } }),
  );
  const sum = report.severities.reduce((acc, item) => acc + item.percentage, 0);
  assert.ok(Math.abs(sum - 100) < 1e-9);
  assert.equal(report.unclassifiedPercentage, 0);
});
