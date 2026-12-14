import database from "infra/database";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const databaseName = process.env.POSTGRES_DB;

    const [version, maxConnections, openedConnections] = await Promise.all([
      database.query("SHOW server_version;"),
      database.query("SHOW max_connections;"),
      database.query({
        text: "SELECT count(*)::int AS count FROM pg_stat_activity WHERE datname = $1;",
        values: [databaseName],
      }),
    ]);

    return Response.json({
      updated_at: new Date().toISOString(),
      dependencies: {
        database: {
          // QUEBRA PROPOSITAL: versão errada para validar o CI.
          version: "16.0",
          max_connections: Number(maxConnections.rows[0].max_connections),
          opened_connections: openedConnections.rows[0].count,
        },
      },
    });
  } catch (error) {
    console.error("Falha ao consultar o status do banco:", error);
    return Response.json(
      { error: "Banco de dados indisponível." },
      { status: 503 },
    );
  }
}
