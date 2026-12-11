/**
 * Protege por teste automatizado o contrato e as invariantes observáveis associados a Garantias Panel.structure.
 *
 * @remarks
 * Integrações de biblioteca: `node:assert`, `node:fs`, `node:test`. Efeitos observáveis: processamento de arquivos/FormData. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import test from "node:test";

const panelUrl = new URL("../GarantiasPanel.tsx", import.meta.url);
const children = [
  "./GuaranteeFilters.tsx",
  "./OfferList.tsx",
  "./CoverageList.tsx",
  "./ClaimList.tsx",
  "./GuaranteeActionDialogs.tsx",
] as const;

test("GarantiasPanel is an orchestrator over specialized guarantee components", async () => {
  const panel = await readFile(panelUrl, "utf8");
  for (const child of children) {
    assert.equal(
      existsSync(new URL(child, import.meta.url)),
      true,
      `${child} must exist`,
    );
    const componentName = child.replace("./", "").replace(".tsx", "");
    assert.match(
      panel,
      new RegExp(
        `import\\s+${componentName}\\s+from\\s+["']\\.\\/guarantees\\/${componentName}["']`,
      ),
    );
    assert.match(panel, new RegExp(`<${componentName}\\b`));
  }
});

test("guarantee leaf components stay presentation-only and preserve explicit owner identity", async () => {
  for (const child of [
    "./OfferList.tsx",
    "./CoverageList.tsx",
    "./ClaimList.tsx",
  ] as const) {
    const source = await readFile(new URL(child, import.meta.url), "utf8");
    assert.doesNotMatch(
      source,
      /services\/(?:guarantee|admin|commercial|action-availability)\.service/,
    );
    assert.match(source, /OwnerIdentity/);
    assert.match(source, /showOwner/);
  }
});
