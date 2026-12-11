/**
 * Protege por teste automatizado o contrato e as invariantes observáveis associados a lint regressions.
 *
 * @remarks
 * Contratos principais: `useInsideModal`, `usePermissions`, `usePreferences`. Integrações de biblioteca: `node:assert`, `node:fs`, `node:test`. Efeitos observáveis: processamento de arquivos/FormData. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function source(path: string): Promise<string> {
  return readFile(new URL(path, import.meta.url), "utf8");
}

test("React component modules keep Fast Refresh exports component-only", async () => {
  const permission = await source("./pages/painel/permissions/PermissionProvider.tsx");
  const preferences = await source("./preferences/PreferencesProvider.tsx");
  const modal = await source("./ui/Modal.tsx");
  assert.doesNotMatch(permission, /export function usePermissions/);
  assert.doesNotMatch(preferences, /export function usePreferences/);
  assert.doesNotMatch(modal, /export function useInsideModal/);
});

test("effect-triggered loads cross an asynchronous boundary before UI resets", async () => {
  const deferredFiles = [
    "./pages/painel/hooks/useAtendimentos.ts",
    "./pages/painel/widgets/FinancialCard.tsx",
    "./pages/painel/widgets/GarantiasPanel.tsx",
    "./pages/painel/widgets/GuaranteeCard.tsx",
    "./pages/painel/widgets/PeopleManagementPanel.tsx",
    "./pages/painel/widgets/TechnicalFlowCards.tsx",
  ];
  for (const file of deferredFiles) {
    const text = await source(file);
    assert.match(text, /useEffect\(\(\) => \{[\s\S]*?Promise\.resolve\(\)\.then\(\(\) => \{/m, file);
  }

  const cookie = await source("./components/privacy/CookieBanner.tsx");
  assert.match(cookie, /const \[stored, setStored\] = useState<StoredConsent \| null>\(readConsent\)/);
  assert.doesNotMatch(cookie, /useEffect\(\(\) => \{\s*let active = true;\s*const stored = readStored/);

  const auth = await source("./pages/auth/AuthPage.tsx");
  assert.doesNotMatch(auth, /if \(resetRoute\) \{\s*setModo\("reset"\)/);

  assert.match(cookie, /BROWSER_STORAGE_CONSENT_KEY/);
  assert.match(cookie, /Somente essenciais/);
  assert.match(cookie, /Permitir preferências/);
  assert.doesNotMatch(cookie, /getCookieCatalog|saveCookieConsent|privacy\.service/);
});

test("legal documents are static and cookie choices stay in the browser", async () => {
  const footer = await source("./components/footer.tsx");
  const cookie = await source("./components/privacy/CookieBanner.tsx");
  assert.match(footer, /\/legal\/privacidade\.html/);
  assert.match(footer, /\/legal\/termos-de-uso\.html/);
  assert.match(footer, /\/legal\/cookies-e-armazenamento\.html/);
  assert.match(cookie, /window\.localStorage\.setItem\(BROWSER_STORAGE_CONSENT_KEY/);
  assert.doesNotMatch(cookie, /fetch\(|api\.|privacyService/);
});

test("service cleanup removes unused compatibility bindings and useless catches", async () => {
  const atendimento = await source("./pages/painel/services/atendimento.service.ts");
  const technical = await source("./pages/painel/services/technical.service.ts");
  assert.doesNotMatch(atendimento, /_ignorado/);
  assert.doesNotMatch(technical, /catch\s*\([^)]*\)\s*\{\s*throw\s+/);
});

test("panel refresh callback depends on a destructured reload function", async () => {
  const panel = await source("./pages/painel/homePanel.tsx");
  assert.match(panel, /const\s+recarregarPrincipal\s*=\s*detailPrincipal\.recarregar/);
  assert.match(panel, /\[atualizar,\s*recarregarPrincipal\]/);
});
