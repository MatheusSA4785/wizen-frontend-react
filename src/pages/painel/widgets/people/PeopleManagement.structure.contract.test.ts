/**
 * Protege por teste automatizado o contrato e as invariantes observáveis associados a People Management.structure.
 *
 * @remarks
 * Integrações de biblioteca: `node:assert`, `node:fs`, `node:test`. Efeitos observáveis: processamento de arquivos/FormData. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

function source(relative: string) {
  return readFileSync(new URL(relative, import.meta.url), "utf8");
}

test("people management keeps orchestration in the panel and rendering in focused children", () => {
  const panel = source("../PeopleManagementPanel.tsx");
  const detail = source("./PeopleDetail.tsx");

  for (const component of ["PeopleList", "PeopleDetail"]) {
    assert.match(
      panel,
      new RegExp(`import\\s+\\{?\\s*${component}`),
      `${component} deve ser importado pelo orquestrador`,
    );
    assert.match(panel, new RegExp(`<${component}`));
  }
  assert.match(detail, /PeopleSessions/);
  assert.match(detail, /PeopleAudit/);
});

test("people rendering children do not call admin services directly", () => {
  for (const file of [
    "./PeopleList.tsx",
    "./PeopleDetail.tsx",
    "./PeopleSessions.tsx",
    "./PeopleAudit.tsx",
  ]) {
    const content = source(file);
    assert.doesNotMatch(
      content,
      /services\/admin\.service/,
      `${file} deve receber dados e callbacks por props`,
    );
  }
});
