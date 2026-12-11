/**
 * Protege por teste automatizado o contrato e as invariantes observáveis associados a modal form layout.
 *
 * @remarks
 * Integrações de biblioteca: `node:assert`, `node:fs`, `node:test`. Efeitos observáveis: processamento de arquivos/FormData. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const uiCss = readFileSync(new URL("./ui/ui.module.css", import.meta.url), "utf8");
const sharedCss = readFileSync(new URL("./pages/painel/widgets/shared.module.css", import.meta.url), "utf8");
const guaranteeCss = readFileSync(new URL("./pages/painel/widgets/guarantees.module.css", import.meta.url), "utf8");
const globalCss = readFileSync(new URL("./index.css", import.meta.url), "utf8");
const guaranteeSource = readFileSync(new URL("./pages/painel/widgets/GuaranteeCard.tsx", import.meta.url), "utf8");

function rule(css: string, selector: string) {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return css.match(new RegExp(`${escaped}\\s*\\{([^}]*)\\}`, "s"))?.[1] ?? "";
}

test("shared fields pin their content to the top instead of stretching beside textareas", () => {
  const fieldRule = rule(uiCss, ".field");
  assert.match(fieldRule, /align-content\s*:\s*start/i);
  assert.match(fieldRule, /align-self\s*:\s*start/i);
  assert.match(fieldRule, /width\s*:\s*100%/i);
});

test("panel action forms align widgets at the top and keep every grid child shrinkable", () => {
  const formRule = rule(sharedCss, ".actionForm");
  assert.match(formRule, /align-items\s*:\s*start/i);
  assert.match(formRule, /align-content\s*:\s*start/i);
  assert.doesNotMatch(formRule, /flex-direction/i);
  assert.match(sharedCss, /\.actionForm\s*>\s*\*\s*\{[^}]*min-width\s*:\s*0/si);
});

test("modal shell keeps header/footer fixed and body content width-safe", () => {
  const bodyRule = rule(uiCss, ".dialogBody");
  assert.match(bodyRule, /min-width\s*:\s*0/i);
  assert.match(bodyRule, /min-height\s*:\s*0/i);
  assert.match(uiCss, /\.dialogFooter(?:\s*,\s*\.drawerFooterUi)?\s*\{[^}]*flex\s*:\s*0\s+0\s+auto/si);
  assert.match(uiCss, /\.dialogHeader(?:\s*,\s*\.drawerHeaderUi)?\s*\{[^}]*flex\s*:\s*0\s+0\s+auto/si);
});


test("generic modal form stacks have real spacing and nested panel grids do not compress fields", () => {
  assert.match(globalCss, /\.wizenFormStack\s*\{[^}]*display\s*:\s*grid[^}]*gap\s*:\s*(?:16px|var\(--space-4\))/si);
  const actionRule = rule(sharedCss, ".actionForm");
  assert.match(actionRule, /align-items\s*:\s*start/i);
  assert.match(sharedCss, /\.actionForm\s*>\s*\*\s*\{[^}]*min-width\s*:\s*0/si);
  assert.doesNotMatch(guaranteeSource, /<div className=\{styles\.formGrid\}>/);
  assert.match(guaranteeCss, /\.formFieldFull\s*\{[^}]*grid-column\s*:\s*1\s*\/\s*-1/si);
});
