/**
 * Protege por teste de contrato a estrutura de estilos, layout ou design associada a public shell css contract, evitando regressões observáveis na base de código.
 *
 * @remarks
 * Integrações de biblioteca: `node:assert`, `node:fs`, `node:test`. Efeitos observáveis: processamento de arquivos/FormData. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function source(path: string) {
  return readFile(new URL(path, import.meta.url), "utf8");
}

test("landing hero keeps its heading readable on the invariant brand surface", async () => {
  const css = await source("./pages/home/home.module.css");
  assert.match(css, /\.heroCopy\s+h1\s*\{[^}]*color:\s*var\(--brand-surface-fg\)/s);
  assert.match(css, /\.heroOverlay\s*\{[^}]*var\(--brand-surface-overlay\)/s);
});

test("public header separates visual context from Light/Dark theme", async () => {
  const css = await source("./components/header.module.css");
  const component = await source("./components/Header.tsx");
  assert.match(component, /variant\?:\s*"hero"\s*\|\s*"surface"/);
  assert.match(css, /\.hero\s*\{[^}]*background:\s*transparent/s);
  assert.match(css, /\.surface\s*\{[^}]*background:\s*var\(--color-surface\)/s);
  assert.doesNotMatch(css, /WIZEN HEADER POLISH/);
  assert.doesNotMatch(css, /!important/);
});

test("auth visual layer belongs to auth main instead of covering the header", async () => {
  const css = await source("./pages/auth/formulario.module.css");
  assert.doesNotMatch(css, /\.page\s*\{[^}]*solar-panels-bg\.jpg/s);
  assert.match(css, /\.authMain\s*\{[^}]*solar-panels-bg\.jpg/s);
  assert.doesNotMatch(css, /WIZEN AUTH WIDGET POLISH/);
});

test("all password fields use the reusable in-input eye control", async () => {
  const fields = await source("./ui/Fields.tsx");
  const uiCss = await source("./ui/ui.module.css");
  assert.match(fields, /function PasswordField/);
  assert.match(fields, /aria-label=\{visible \? "Ocultar senha" : "Mostrar senha"\}/);
  assert.match(fields, /<svg[\s\S]*viewBox="0 0 24 24"/);
  assert.match(uiCss, /\.passwordWrap\s*\{/);
  assert.match(uiCss, /\.passwordToggle\s*\{/);

  for (const path of [
    "./pages/auth/LoginPage.tsx",
    "./pages/auth/RegisterPage.tsx",
    "./pages/auth/PasswordChangePage.tsx",
    "./pages/auth/ResetPasswordPage.tsx",
    "./pages/painel/widgets/AccountPanel.tsx",
  ]) {
    const page = await source(path);
    assert.match(page, /PasswordField/);
    assert.doesNotMatch(page, />Mostrar</);
    assert.doesNotMatch(page, />Ocultar</);
  }
});
