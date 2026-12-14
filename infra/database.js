import { Client } from "pg";

function getClient() {
  return new Client({
    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT),
    user: process.env.POSTGRES_USER,
    database: process.env.POSTGRES_DB,
    password: process.env.POSTGRES_PASSWORD,
  });
}

async function query(queryObject) {
  const client = getClient();
  await client.connect();
  try {
    return await client.query(queryObject);
  } finally {
    await client.end();
  }
}

const database = { query };

export default database;
