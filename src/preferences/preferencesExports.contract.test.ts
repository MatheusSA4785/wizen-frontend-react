/**
 * Protege por teste automatizado o contrato e as invariantes observáveis associados a preferences Exports.
 *
 * @remarks
 * Integrações de biblioteca: `node:assert`, `node:fs`, `node:path`, `node:url`, `node:test`. Efeitos observáveis: processamento de arquivos/FormData. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const here = dirname(fileURLToPath(import.meta.url));
const indexSource = readFileSync(join(here, "index.ts"), "utf8");

test("preferences barrel exports PreferencesProvider from an unambiguous module", () => {
  assert.match(
    indexSource,
    /export\s*\{\s*PreferencesProvider\s*\}\s*from\s*["']\.\/PreferencesProvider["']\s*;/,
  );
  assert.equal(existsSync(join(here, "PreferencesProvider.tsx")), true);
  assert.doesNotMatch(indexSource, /from\s*["']\.\/PreferencesContext["']/);
});

test("provider and hook use a context module whose name cannot collide by case", () => {
  const providerPath = join(here, "PreferencesProvider.tsx");
  assert.equal(existsSync(providerPath), true);
  const providerSource = readFileSync(providerPath, "utf8");
  const hookSource = readFileSync(join(here, "usePreferences.ts"), "utf8");

  assert.match(providerSource, /from\s*["']\.\/preferencesContextValue["']/);
  assert.match(hookSource, /from\s*["']\.\/preferencesContextValue["']/);
  assert.equal(existsSync(join(here, "preferencesContextValue.ts")), true);
});
