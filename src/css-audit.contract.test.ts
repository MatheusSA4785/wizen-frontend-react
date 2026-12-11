/**
 * Protege por teste de contrato a estrutura de estilos, layout ou design associada a css audit, evitando regressões observáveis na base de código.
 *
 * @remarks
 * Contratos principais: `Panel`. Integrações de biblioteca: `node:assert`, `node:child_process`, `node:fs`, `node:os`, `node:path`, `node:test`. Efeitos observáveis: processamento de arquivos/FormData. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";

const projectRoot = process.cwd();
const auditScript = path.join(projectRoot, "scripts", "css_audit.py");
const pythonRunner = path.join(projectRoot, "scripts", "run-python.mjs");

test("CSS audit reports runtime literals, severity duplication, orphan classes and theme literals", () => {
  const fixture = mkdtempSync(path.join(tmpdir(), "wizen-css-audit-"));
  try {
    const src = path.join(fixture, "src");
    mkdirSync(path.join(src, "design-system", "tokens"), { recursive: true });
    mkdirSync(path.join(src, "feature"), { recursive: true });

    writeFileSync(
      path.join(src, "design-system", "tokens", "semantic.css"),
      ":root { --color-text: #17243b; --severity-5-accent: #dc2626; }\n",
    );
    writeFileSync(
      path.join(src, "feature", "panel.module.css"),
      [
        ".used { color: #17243b; background: var(--color-text); }",
        ".orphan { border-color: #dc2626; }",
        "[data-theme=\"dark\"] .used { color: #ffffff; }",
      ].join("\n"),
    );
    writeFileSync(
      path.join(src, "feature", "Panel.tsx"),
      'import styles from "./panel.module.css"; export const Panel = () => styles.used;\n',
    );

    const output = path.join(fixture, "audit.json");
    execFileSync(
      process.execPath,
      [pythonRunner, auditScript, fixture, "--json", output],
      { stdio: "pipe" },
    );
    const data = JSON.parse(readFileSync(output, "utf8"));

    assert.ok(data.totals.hardcoded_runtime_colors >= 3);
    assert.ok(data.totals.severity_literal_occurrences >= 1);
    assert.equal(data.totals.orphan_css_module_classes, 1);
    assert.ok(data.totals.theme_literal_occurrences >= 1);
    assert.ok(Array.isArray(data.hardcoded_runtime_colors));
    assert.ok(Array.isArray(data.severity_literal_occurrences));
    assert.ok(Array.isArray(data.orphan_css_module_classes));
    assert.ok(Array.isArray(data.theme_literal_occurrences));
  } finally {
    rmSync(fixture, { recursive: true, force: true });
  }
});

test("WIZEN runtime theme overrides use semantic tokens instead of literal colors", () => {
  const output = path.join(tmpdir(), `wizen-css-audit-project-${process.pid}.json`);
  try {
    execFileSync(
      process.execPath,
      [pythonRunner, auditScript, projectRoot, "--json", output],
      { stdio: "pipe" },
    );
    const data = JSON.parse(readFileSync(output, "utf8"));
    assert.equal(data.totals.theme_literal_occurrences, 0, JSON.stringify(data.theme_literal_occurrences, null, 2));
    assert.equal(data.totals.severity_literal_occurrences, 0);
    assert.equal(data.totals.missing_css_module_refs, 0);
    assert.equal(data.totals.important, 0);
  } finally {
    rmSync(output, { force: true });
  }
});
