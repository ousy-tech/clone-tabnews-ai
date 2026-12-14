import { describe, expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");

describe("GET /api/v1/status", () => {
  test("retorna 200 com data, versão e conexões do banco real", async () => {
    const response = await fetch(`${baseUrl}/api/v1/status`);
    const body = await response.json();

    expect(response.status).toBe(200);

    expect(Number.isNaN(Date.parse(body.updated_at))).toBe(false);
    expect(body.updated_at).toBe(new Date(body.updated_at).toISOString());

    const { database } = body.dependencies;
    expect(database.version).toMatch(/^19\./);
    expect(database.max_connections).toBeGreaterThan(0);
    expect(database.opened_connections).toBeGreaterThanOrEqual(1);
    expect(database.opened_connections).toBeLessThanOrEqual(
      database.max_connections,
    );
  });
});

describe("GET /api/v1/status (teste sem expect, proposital)", () => {
  test("acessa a rota sem verificar nada", async () => {
    await fetch(`${baseUrl}/api/v1/status`);
  });
});
