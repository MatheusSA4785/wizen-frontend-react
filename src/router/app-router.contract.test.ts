/**
 * Protege por teste automatizado o contrato e as invariantes observáveis associados a app router.
 *
 * @remarks
 * Integrações de biblioteca: `node:assert`, `node:fs`, `node:test`. Efeitos observáveis: processamento de arquivos/FormData. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import test from "node:test";

const src = new URL("../", import.meta.url);

async function read(path: string) { return readFile(new URL(path, src), "utf8"); }

test("application bootstrap owns declarative routing and providers", async () => {
  assert.equal(existsSync(new URL("app/router.tsx", src)), true);
  assert.equal(existsSync(new URL("app/AppProviders.tsx", src)), true);
  const [main, router, providers] = await Promise.all([
    read("main.tsx"),
    read("app/router.tsx"),
    read("app/AppProviders.tsx"),
  ]);
  assert.match(router, /createBrowserRouter/);
  for (const path of ['path: "/"', 'path: "/auth"', 'path: "/reset-password"', 'path: "/painel"', 'path: "/ticket"']) {
    assert.equal(router.includes(path), true, `missing route ${path}`);
  }
  assert.match(providers, /PreferencesProvider/);
  assert.match(providers, /ToastProvider/);
  assert.doesNotMatch(main, /ConfigurationRouter|new Route|addRoute/);
  assert.doesNotMatch(router, /console\.log/);
});

test("mutable router model is retired", () => {
  assert.equal(existsSync(new URL("router/ConfigurationRouter.tsx", src)), false);
  assert.equal(existsSync(new URL("router/Route.ts", src)), false);
});
