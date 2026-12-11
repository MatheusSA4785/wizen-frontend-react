/**
 * Protege por teste de contrato a estrutura de estilos, layout ou design associada a panel Css Architecture, evitando regressões observáveis na base de código.
 *
 * @remarks
 * Integrações de biblioteca: `node:assert`, `node:fs`, `node:path`, `node:test`, `node:url`, `\.\.\`. Efeitos observáveis: processamento de arquivos/FormData. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const widgetsDir = fileURLToPath(new URL("./", import.meta.url));

async function listTsx(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map(async (entry) => {
      const absolute = path.join(dir, entry.name);
      if (entry.isDirectory()) return listTsx(absolute);
      return entry.isFile() && entry.name.endsWith(".tsx") ? [absolute] : [];
    }),
  );
  return nested.flat();
}

function block(css: string, selector: string) {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = css.match(new RegExp(`${escaped}\\s*\\{([^}]*)\\}`, "s"));
  assert.ok(match, `missing CSS block ${selector}`);
  return match[1];
}

const modules = [
  "shared.module.css",
  "AtendimentoTable.module.css",
  "ClientOverview.module.css",
  "AtendimentoStages.module.css",
  "attachments.module.css",
  "financial.module.css",
  "guarantees.module.css",
  "peopleManagement.module.css",
  "ownerIdentity.module.css",
  "technicalFlow.module.css",
  "reports.module.css",
  "accountPrivacy.module.css",
] as const;

test("panel CSS is split by responsibility and the widget monolith is retired", async () => {
  for (const moduleName of modules) {
    assert.equal(
      existsSync(path.join(widgetsDir, moduleName)),
      true,
      `missing modular stylesheet ${moduleName}`,
    );
  }
  assert.equal(
    existsSync(path.join(widgetsDir, "widgets.module.css")),
    false,
    "widgets.module.css must be retired",
  );
  assert.equal(
    existsSync(path.join(widgetsDir, "ticket.module.css")),
    false,
    "ticket.module.css hotspot must be retired after ownership split",
  );
  for (const moduleName of [
    "TicketShell.module.css",
    "TicketOverview.module.css",
    "TicketControls.module.css",
    "TicketTimeline.module.css",
  ]) {
    assert.equal(
      existsSync(path.join(widgetsDir, "ticket", moduleName)),
      true,
      `missing ticket-owned stylesheet ${moduleName}`,
    );
  }

  const widgetFiles = await listTsx(widgetsDir);
  assert.ok(
    widgetFiles.length >= 20,
    "expected the panel widget set to be discovered",
  );
  for (const file of widgetFiles) {
    const source = await readFile(file, "utf8");
    assert.doesNotMatch(
      source,
      /widgets\.module\.css/,
      `${path.basename(file)} still imports the retired CSS monolith`,
    );
  }
});

test("panel shell owns navigation/topbar and shared module owns reusable primitives", async () => {
  const shellCss = await readFile(
    new URL("../homePanel.module.css", import.meta.url),
    "utf8",
  );
  for (const selector of [
    ".sidebar",
    ".sidebarOpen",
    ".navButton",
    ".navIcon",
    ".navLabel",
    ".topbar",
    ".mobileTabs",
  ]) {
    assert.match(
      shellCss,
      new RegExp(`\\${selector}\\s*[,{]`),
      `missing shell selector ${selector}`,
    );
  }

  const sharedCss = await readFile(
    new URL("./shared.module.css", import.meta.url),
    "utf8",
  );
  for (const selector of [
    ".modulePanel",
    ".domainCard",
    ".eyebrow",
    ".actionRow",
    ".statusBadge",
    ".gravityBadge",
    ".errorBox",
    ".loadingLine",
  ]) {
    assert.match(
      sharedCss,
      new RegExp(`\\${selector}\\s*[,{]`),
      `missing shared selector ${selector}`,
    );
  }
});

test("password eye is grid-anchored inside the input and never absolutely positioned", async () => {
  const css = await readFile(
    new URL("../../../ui/ui.module.css", import.meta.url),
    "utf8",
  );
  const wrap = block(css, ".passwordWrap");
  const toggle = block(css, ".passwordToggle");
  assert.match(wrap, /display:\s*grid/);
  assert.match(wrap, /grid-template-columns:/);
  assert.doesNotMatch(toggle, /position:\s*absolute/);
  assert.match(toggle, /grid-column:/);
  assert.match(toggle, /align-self:\s*center/);
  assert.match(toggle, /justify-self:\s*center/);
});

test("sidebar navigation owns its two-column DOM without the shared Button wrapper", async () => {
  const source = await readFile(
    new URL("./Sidebar.tsx", import.meta.url),
    "utf8",
  );
  assert.doesNotMatch(
    source,
    /import\s+\{\s*Button\s*\}\s+from\s+"\.\.\/\.\.\/\.\.\/ui"/,
  );
  assert.match(source, /<button[\s\S]*className=\{`\$\{styles\.navButton\}/);
  assert.match(source, /className=\{styles\.navIcon\}/);
  assert.match(source, /className=\{styles\.navLabel\}/);
  assert.match(source, /import styles from "\.\.\/homePanel\.module\.css"/);
});
