/**
 * Protege por teste de contrato a estrutura de estilos, layout ou design associada a Attachments Section.layout, evitando regressões observáveis na base de código.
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

test("attachments heading separates title and helper text with explicit spacing", () => {
  const component = read("./widgets/AttachmentsSection.tsx");
  const css = read("./formPage.module.css");

  assert.match(component, /className=\{styles\.attachmentsCopy\}/);
  assert.match(component, /className=\{styles\.attachmentsTitle\}/);
  assert.match(component, /className=\{styles\.attachmentsHint\}/);

  const copy = rules(css, ".attachmentsCopy");
  const title = rules(css, ".attachmentsTitle");
  const hint = rules(css, ".attachmentsHint");

  assert.match(copy, /display:\s*grid/);
  assert.match(copy, /gap:\s*\.25rem/);
  assert.match(copy, /min-width:\s*0/);
  assert.match(title, /line-height:\s*1\.3/);
  assert.match(hint, /display:\s*block/);
  assert.match(hint, /margin:\s*0/);
  assert.match(hint, /line-height:\s*1\.45/);
});

test("attachments header keeps comfortable padding and stacks the upload action on narrow screens", () => {
  const css = read("./formPage.module.css");

  const attachments = rules(css, ".attachments");
  const header = rules(css, ".attachmentsHeader");

  assert.match(attachments, /gap:\s*1rem/);
  assert.match(header, /align-items:\s*center/);
  assert.match(header, /gap:\s*1rem/);
  assert.match(css, /@media \(max-width:\s*760px\)[\s\S]*?\.uploadButton\s*\{[\s\S]*?width:\s*100%/);
});
