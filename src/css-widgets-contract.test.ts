/**
 * Protege por teste de contrato a estrutura de estilos, layout ou design associada a css widgets contract, evitando regressões observáveis na base de código.
 *
 * @remarks
 * Integrações de biblioteca: `node:assert`, `node:fs`, `node:path`, `node:url`, `node:test`. Efeitos observáveis: processamento de arquivos/FormData. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const sourceRoot = fileURLToPath(new URL("./", import.meta.url));

async function walk(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = await Promise.all(entries.map(async (entry) => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? walk(path) : [path];
  }));
  return files.flat();
}

test("all CSS variables used by widgets are defined", async () => {
  const files = (await walk(sourceRoot)).filter((file) => file.endsWith(".css"));
  const css = (await Promise.all(files.map((file) => readFile(file, "utf8")))).join("\n");
  const defined = new Set([...css.matchAll(/--([A-Za-z0-9_-]+)\s*:/g)].map((match) => match[1]));
  const used = new Set([...css.matchAll(/var\(\s*--([A-Za-z0-9_-]+)/g)].map((match) => match[1]));
  const missing = [...used].filter((name) => !defined.has(name)).sort();
  assert.deepEqual(missing, []);
});

test("every CSS module class referenced by a widget exists", async () => {
  const files = await walk(sourceRoot);
  const cssModules = new Map<string, Set<string>>();
  for (const file of files.filter((entry) => entry.endsWith(".module.css"))) {
    const css = await readFile(file, "utf8");
    const classes = new Set([...css.matchAll(/\.([_a-zA-Z][\w-]*)(?=[\s.{:#[,>])/g)].map((match) => match[1]));
    cssModules.set(resolve(file), classes);
  }

  const missing: string[] = [];
  for (const file of files.filter((entry) => entry.endsWith(".tsx"))) {
    const source = await readFile(file, "utf8");
    const imports = [...source.matchAll(/import\s+(\w+)\s+from\s+["'](.+?\.module\.css)["']/g)];
    for (const [, alias, importPath] of imports) {
      const cssPath = resolve(dirname(file), importPath);
      const defined = cssModules.get(cssPath) ?? new Set<string>();
      const used = new Set([
        ...[...source.matchAll(new RegExp(`${alias}\\.([A-Za-z_][\\w]*)`, "g"))].map((match) => match[1]),
        ...[...source.matchAll(new RegExp(`${alias}\\[["']([A-Za-z_][\\w-]*)["']\\]`, "g"))].map((match) => match[1]),
      ]);
      for (const className of used) {
        if (!defined.has(className)) {
          missing.push(`${relative(sourceRoot, file)} -> ${relative(sourceRoot, cssPath)}.${className}`);
        }
      }
    }
  }
  assert.deepEqual(missing.sort(), []);
});

test("panel widgets use the responsibility-focused modular CSS system", async () => {
  const shell = await readFile(new URL("./pages/painel/homePanel.module.css", import.meta.url), "utf8");
  const shared = await readFile(new URL("./pages/painel/widgets/shared.module.css", import.meta.url), "utf8");
  const ticketParts = await Promise.all([
    "AtendimentoTable.module.css",
    "ClientOverview.module.css",
    "AtendimentoStages.module.css",
    "ticket/TicketShell.module.css",
    "ticket/TicketOverview.module.css",
    "ticket/TicketControls.module.css",
    "ticket/TicketTimeline.module.css",
  ].map((file) => readFile(new URL(`./pages/painel/widgets/${file}`, import.meta.url), "utf8")));
  const ticket = ticketParts.join("\n");
  const guarantees = await readFile(new URL("./pages/painel/widgets/guarantees.module.css", import.meta.url), "utf8");
  const owner = await readFile(new URL("./pages/painel/widgets/ownerIdentity.module.css", import.meta.url), "utf8");
  for (const token of [".sidebar", ".topbar", ".navButton"]) assert.ok(shell.includes(token), `missing shell token: ${token}`);
  for (const token of [".modulePanel", ".domainCard", ".statusBadge", ".gravityBadge"]) assert.ok(shared.includes(token), `missing shared token: ${token}`);
  for (const token of [".currentTicket", ".drawerBody", ".timeline"]) assert.ok(ticket.includes(token), `missing ticket token: ${token}`);
  assert.ok(guarantees.includes(".warrantyPaymentBox"));
  assert.ok(owner.includes(".ownerIdentity"));
});
