/**
 * Protege por teste automatizado o contrato e as invariantes observáveis associados a people management layout.
 *
 * @remarks
 * Integrações de biblioteca: `node:assert`, `node:fs`, `node:test`. Efeitos observáveis: processamento de arquivos/FormData. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("people list rows expose avatar, identity and status as direct grid items", async () => {
  const component = await readFile(
    new URL("./pages/painel/widgets/people/PeopleList.tsx", import.meta.url),
    "utf8",
  );

  assert.doesNotMatch(
    component,
    /<Button[\s\S]{0,500}?className=\{selectedId === item\.id \? styles\.managementRowActive : styles\.managementRow\}/,
    "management rows must not use the shared Button because it wraps children in a span",
  );
  assert.match(
    component,
    /<button[\s\S]{0,500}?className=\{\s*selectedId === item\.id\s*\?\s*styles\.managementRowActive\s*:\s*styles\.managementRow\s*\}/,
  );
});

test("people cards reserve stable columns and keyboard focus styling", async () => {
  const css = await readFile(
    new URL("./pages/painel/widgets/peopleManagement.module.css", import.meta.url),
    "utf8",
  );

  assert.match(css, /grid-template-columns:\s*42px\s+minmax\(0,\s*1fr\)\s+minmax\(100px,\s*auto\)/);
  assert.match(css, /\.managementRow:focus-visible,\s*\.managementRowActive:focus-visible\s*{/);
  assert.match(css, /\.managementRow\s*>\s*span:last-child[^{]*{[\s\S]*?min-width:\s*100px;/);
});
