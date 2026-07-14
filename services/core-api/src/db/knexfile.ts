import type { Knex } from 'knex';

const config: { [key: string]: Knex.Config } = {
  development: {
    client: 'pg',
    connection: process.env.DATABASE_URL || 'postgresql://legal:legal@localhost:5432/legal_sahayam',
    migrations: {
      directory: './src/db/migrations',
      extension: 'ts',
    },
  },
  test: {
    client: 'pg',
    connection: process.env.DATABASE_URL || 'postgresql://legal:legal@localhost:5432/legal_sahayam_test',
    migrations: {
      directory: './src/db/migrations',
      extension: 'ts',
    },
  },
};

module.exports = config;
