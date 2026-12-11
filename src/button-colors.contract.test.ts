/**
 * Protege por teste automatizado o contrato e as invariantes observáveis associados a button colors.
 *
 * @remarks
 * Integrações de biblioteca: `node:assert`, `node:fs`, `node:test`. Efeitos observáveis: processamento de arquivos/FormData. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const uiCss = new URL("./ui/ui.module.css", import.meta.url);
const guaranteeCss = new URL("./pages/painel/widgets/guarantees.module.css", import.meta.url);

test("button variants keep readable foreground colors inside nested spans", async () => {
  const [ui, guarantees] = await Promise.all([
    readFile(uiCss, "utf8"),
    readFile(guaranteeCss, "utf8"),
  ]);
  assert.match(ui, /\.button\s*>\s*span(?:[^{]*)\{[^}]*color:\s*inherit;/s);
  assert.match(ui, /\.primary\s*\{[^}]*color:\s*var\(--color-on-primary\)/s);
  assert.match(ui, /\.danger\s*\{[^}]*color:\s*var\(--color-on-danger\)/s);
  assert.doesNotMatch(guarantees, /\.compactList\s+span\s*,\s*\.compactList\s+strong\s*,\s*\.compactList\s+small/);
  assert.doesNotMatch(guarantees, /\.compactList\s+(?:span|strong|small)\b/);
  assert.match(guarantees, /\.compactMeta\s*>\s*span/);
});

test("legacy operational and privacy primary actions use semantic on-primary foreground", async () => {
  const [shared, privacy] = await Promise.all([
    readFile(new URL("./pages/painel/widgets/shared.module.css", import.meta.url), "utf8"),
    readFile(new URL("./components/privacy/privacy.module.css", import.meta.url), "utf8"),
  ]);
  assert.match(shared, /\.primaryButton\s*\{[^}]*color:\s*var\(--color-on-primary\)/s);
  assert.match(privacy, /\.primaryButton\s*\{[^}]*color:\s*var\(--color-on-primary\)/s);
});
