/**
 * Protege por teste automatizado o contrato e as invariantes observáveis associados a overlay behavior.
 *
 * @remarks
 * Integrações de biblioteca: `node:assert`, `node:fs`, `node:test`. Efeitos observáveis: processamento de arquivos/FormData. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

function source(relative: string) {
  return readFileSync(new URL(relative, import.meta.url), "utf8");
}

test("overlay infrastructure centralizes focus, Escape, scroll lock and focus return", () => {
  const focus = source("./overlayFocus.ts");
  assert.match(focus, /document\.body\.style\.overflow\s*=\s*["']hidden["']/);
  assert.match(focus, /event\.key === ["']Escape["']/);
  assert.match(focus, /event\.key !== ["']Tab["']/);
  assert.match(focus, /event\.shiftKey/);
  assert.match(focus, /triggerRef\.current\?\.focus\(\)/);
});

test("Modal and Drawer expose accessible dialog semantics through the WIZEN API", () => {
  for (const file of ["./Modal.tsx", "./Drawer.tsx"]) {
    const text = source(file);
    assert.match(text, /role=["']dialog["']/);
    assert.match(text, /aria-modal=["']true["']/);
    assert.match(text, /aria-labelledby=/);
    assert.match(text, /useOverlayFocus/);
  }
});

test("WizenDialog is the stable adapter boundary for any future headless implementation", () => {
  assert.equal(existsSync(new URL("./WizenDialog.tsx", import.meta.url)), true);
  const adapter = source("./WizenDialog.tsx");
  assert.match(adapter, /<Modal/);
  assert.doesNotMatch(adapter, /@base-ui\/react/);
});
