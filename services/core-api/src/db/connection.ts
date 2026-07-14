import knex from 'knex';

const config: knex.Knex.Config = {
  client: 'pg',
  connection: process.env.DATABASE_URL || 'postgresql://legal:legal@localhost:5432/legal_sahayam',
  migrations: {
    directory: './src/db/migrations',
    extension: 'ts',
  },
};

const db = knex(config);

export async function checkConnection(): Promise<boolean> {
  try {
    await db.raw('SELECT 1');
    return true;
  } catch {
    return false;
  }
}

export default db;
