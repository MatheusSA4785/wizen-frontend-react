/**
 * Protege por teste automatizado o contrato e as invariantes observáveis associados a permission Exports.
 *
 * @remarks
 * Integrações de biblioteca: `node:assert`, `node:fs`, `node:test`. Efeitos observáveis: processamento de arquivos/FormData. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function source(path: string): Promise<string> {
  return readFile(new URL(path, import.meta.url), "utf8");
}

test("PermissionProvider uses an unambiguous module name", async () => {
  const panel = await source("../homePanel.tsx");
  const hook = await source("./usePermissions.ts");

  assert.match(panel, /from "\.\/permissions\/PermissionProvider"/);
  assert.match(hook, /from "\.\/permissionContextValue"/);
  await access(new URL("./PermissionProvider.tsx", import.meta.url));
  await access(new URL("./permissionContextValue.ts", import.meta.url));
});
