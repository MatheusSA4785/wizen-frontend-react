/**
 * Protege por teste de contrato a estrutura de estilos, layout ou design associada a Atendimento Text Spacing.layout, evitando regressões observáveis na base de código.
 *
 * @remarks
 * Integrações de biblioteca: `node:assert`, `node:fs`, `node:test`. Efeitos observáveis: processamento de arquivos/FormData. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

function read(relative: string): string {
  return readFileSync(new URL(relative, import.meta.url), "utf8");
}

function rules(css: string, selector: string): string {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return [...css.matchAll(new RegExp(`^${escaped}\\s*\\{([\\s\\S]*?)\\}`, "gm"))]
    .map((match) => match[1])
    .join("\n");
}

test("offer metadata in atendimento detail is stacked with explicit spacing", () => {
  const component = read("./guarantees/CoverageActions.tsx");
  const css = read("./guarantees.module.css");

  assert.match(component, /<div className=\{styles\.compactMeta\}>/);

  const meta = rules(css, ".compactMeta");
  assert.match(meta, /display:\s*grid/);
  assert.match(meta, /gap:\s*6px/);
  assert.match(meta, /min-width:\s*0/);

  const children = rules(
    css,
    ".compactMeta > span, .compactMeta > strong, .compactMeta > small",
  );
  assert.match(children, /display:\s*block/);
  assert.match(children, /line-height:\s*1\.4/);
});

test("payment and sandbox blocks in atendimento detail use consistent inner spacing", () => {
  const financialCss = read("./financial.module.css");
  const sharedCss = read("./shared.module.css");

  const payment = rules(financialCss, ".paymentBox");
  assert.match(payment, /display:\s*grid/);
  assert.match(payment, /gap:\s*12px/);
  assert.match(payment, /padding:\s*16px/);

  const paymentText = rules(financialCss, ".paymentBox p");
  assert.match(paymentText, /margin:\s*0/);
  assert.match(paymentText, /line-height:\s*1\.5/);

  const sandbox = rules(sharedCss, ".sandboxBox");
  assert.match(sandbox, /display:\s*grid/);
  assert.match(sandbox, /gap:\s*10px/);
  assert.match(sandbox, /padding:\s*16px/);

  const sandboxText = rules(sharedCss, ".sandboxBox p");
  assert.match(sandboxText, /margin:\s*0/);
});

test("atendimento rows use a compact professional density", () => {
  const css = read("./AtendimentoTable.module.css");

  const list = rules(css, ".attendanceList");
  const item = rules(css, ".attendanceItem");
  const label = rules(css, ".fieldLabel");
  const primary = rules(css, ".itemField > strong,\n.ownerFallback > strong");
  const secondary = rules(css, ".itemField > small,\n.ownerFallback > small");
  const status = rules(css, ".tableStatusCell");

  assert.match(list, /gap:\s*8px/);
  assert.match(list, /padding:\s*12px 14px 14px/);
  assert.match(item, /padding:\s*12px 14px/);
  assert.match(item, /column-gap:\s*12px/);
  assert.match(label, /margin:\s*0 0 4px/);
  assert.match(primary, /line-height:\s*1\.35/);
  assert.match(secondary, /margin-top:\s*3px/);
  assert.match(secondary, /line-height:\s*1\.3/);
  assert.match(status, /gap:\s*4px/);
});
