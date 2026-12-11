#!/usr/bin/env node
import { spawnSync } from "node:child_process";

const args = process.argv.slice(2);
if (args.length === 0) {
  console.error("Uso: node scripts/run-python.mjs <script.py> [argumentos...]");
  process.exit(2);
}

const configuredPython = process.env.PYTHON?.trim();
const candidates = [
  ...(configuredPython ? [{ command: configuredPython, prefix: [] }] : []),
  ...(process.platform === "win32"
    ? [
        { command: "python", prefix: [] },
        { command: "py", prefix: ["-3"] },
      ]
    : [
        { command: "python3", prefix: [] },
        { command: "python", prefix: [] },
      ]),
];

for (const candidate of candidates) {
  const result = spawnSync(
    candidate.command,
    [...candidate.prefix, ...args],
    { stdio: "inherit", shell: false },
  );

  if (result.error?.code === "ENOENT") continue;
  if (result.error) {
    console.error(`Não foi possível executar Python: ${result.error.message}`);
    process.exit(1);
  }
  process.exit(result.status ?? 1);
}

console.error(
  "Python 3 não foi encontrado. Instale Python 3 e adicione-o ao PATH, ou defina a variável PYTHON.",
);
process.exit(127);
