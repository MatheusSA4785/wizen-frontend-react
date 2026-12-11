/**
 * Protege por teste de contrato restrições estruturais e de infraestrutura relacionadas a test infrastructure portability.
 *
 * @remarks
 * Integrações de biblioteca: `node:assert`, `node:child_process`, `node:fs`, `node:os`, `node:path`, `node:test`. Efeitos observáveis: processamento de arquivos/FormData. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";

const projectRoot = process.cwd();
const pythonRunner = path.join(projectRoot, "scripts", "run-python.mjs");

test("CSS audit runs with Python standard library only", () => {
  const fixture = mkdtempSync(path.join(tmpdir(), "wizen-css-audit-stdlib-"));
  try {
    mkdirSync(path.join(fixture, "src"), { recursive: true });
    writeFileSync(path.join(fixture, "src", "sample.css"), ".sample { color: var(--color-text); }\n");
    const output = path.join(fixture, "audit.json");
    execFileSync(
      process.execPath,
      [
        pythonRunner,
        "-S",
        path.join(projectRoot, "scripts", "css_audit.py"),
        fixture,
        "--json",
        output,
      ],
      { stdio: "pipe" },
    );
    const data = JSON.parse(readFileSync(output, "utf8"));
    assert.equal(data.totals.files, 1);
  } finally {
    rmSync(fixture, { recursive: true, force: true });
  }
});

test("filesystem tests convert file URLs instead of using URL pathname", () => {
  for (const relativePath of ["src/css-widgets-contract.test.ts", "src/pessoas-css-contract.test.ts"]) {
    const source = readFileSync(path.join(projectRoot, relativePath), "utf8");
    assert.doesNotMatch(source, /new URL\([^\n]+import\.meta\.url\)\.pathname/);
    assert.match(source, /fileURLToPath/);
  }
});
