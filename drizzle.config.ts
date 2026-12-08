import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  schema: './src/lib/server/db/schema.ts',
  out: './drizzle',
  dialect: 'postgresql',
  dbCredentials: {
    host: process.env.POSTGRES_HOST ?? 'localhost',
    port: Number(process.env.POSTGRES_PORT ?? 5433),
    user: process.env.POSTGRES_USER ?? 'titis_dev',
    password: process.env.POSTGRES_PASSWORD ?? 'titis_dev_password',
    database: process.env.POSTGRES_DB ?? 'titis_dev',
    ssl: false,
  },
  verbose: true,
  strict: true,
});