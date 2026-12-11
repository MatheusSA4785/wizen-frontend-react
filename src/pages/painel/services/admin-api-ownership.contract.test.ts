/**
 * Protege por teste automatizado o contrato e as invariantes observáveis associados a admin api ownership.
 *
 * @remarks
 * Integrações de biblioteca: `node:assert`, `node:fs`, `node:test`. Efeitos observáveis: processamento de arquivos/FormData. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import { constants } from "node:fs";
import test from "node:test";

async function exists(url: URL) {
  try {
    await access(url, constants.F_OK);
    return true;
  } catch {
    return false;
  }
}

test("admin.service is the single owner of technician administration endpoints", async () => {
  const duplicate = new URL("./technician.service.ts", import.meta.url);
  assert.equal(
    await exists(duplicate),
    false,
    "duplicate technician.service.ts must be retired",
  );

  const admin = await readFile(
    new URL("./admin.service.ts", import.meta.url),
    "utf8",
  );
  assert.match(admin, /\/admin\/technicians/);
  assert.match(admin, /regenerate-credentials/);
  assert.match(admin, /revoke-credentials/);
});
