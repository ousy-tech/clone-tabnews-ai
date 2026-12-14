import { spawn } from "node:child_process";
import { existsSync } from "node:fs";

// Carrega o .env.development (variáveis já definidas no ambiente, como no CI, têm prioridade).
if (existsSync(".env.development")) process.loadEnvFile(".env.development");

// Sobe o servidor de produção (`next start`) antes dos testes e o desliga ao final.
// O build é feito pelo script `npm test` antes do Vitest iniciar.

const PORT = Number(process.env.TEST_PORT ?? 3100);
const BASE_URL = `http://localhost:${PORT}`;
const STARTUP_TIMEOUT_MS = 30_000;

async function waitForServer(server) {
  const deadline = Date.now() + STARTUP_TIMEOUT_MS;

  while (Date.now() < deadline) {
    if (server.exitCode !== null) {
      throw new Error(`O servidor encerrou com código ${server.exitCode}.`);
    }
    try {
      await fetch(BASE_URL);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }

  throw new Error(`O servidor não respondeu em ${STARTUP_TIMEOUT_MS} ms.`);
}

function stopServer(server) {
  if (server.exitCode !== null) return Promise.resolve();

  return new Promise((resolve) => {
    server.once("exit", resolve);
    server.kill("SIGTERM");
  });
}

export default async function setup({ provide }) {
  const server = spawn(
    "node_modules/.bin/next",
    ["start", "-p", String(PORT)],
    {
      stdio: "inherit",
      env: process.env,
    },
  );

  try {
    await waitForServer(server);
  } catch (error) {
    await stopServer(server);
    throw error;
  }

  provide("baseUrl", BASE_URL);

  return () => stopServer(server);
}
