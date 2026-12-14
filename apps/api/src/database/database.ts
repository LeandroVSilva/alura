import { Logger } from '@nestjs/common';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import * as schema from './schema.js';

export { schema };

/** The database the app injects with `@InjectDrizzle()`. */
export type Database = NodePgDatabase<typeof schema>;

/** The database of `docker-compose.yml`, at the repository root. */
export const DEFAULT_DATABASE_URL =
  'postgres://codeconnect:codeconnect@localhost:5432/codeconnect';

/**
 * The PostgreSQL connection string. Outside production, a missing
 * `DATABASE_URL` falls back to the Docker Compose database.
 */
export function databaseUrl(): string {
  const url = process.env.DATABASE_URL;
  if (url) return url;
  if (process.env.NODE_ENV === 'production') {
    throw new Error('DATABASE_URL is required in production');
  }
  new Logger('DrizzleModule').warn(
    'DATABASE_URL is not set: using the Docker Compose database',
  );
  return DEFAULT_DATABASE_URL;
}
