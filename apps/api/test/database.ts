import type { INestApplication } from '@nestjs/common';
import { getDrizzleToken } from '@nestjs/drizzle';
import { sql } from 'drizzle-orm';
import type { Database } from '../src/database/database.js';

/**
 * The e2e tests' database: `codeconnect_test`, created by
 * docker/postgres/init at the repository root. `E2E_DATABASE_URL` overrides it.
 */
export const TEST_DATABASE_URL =
  process.env.E2E_DATABASE_URL ??
  'postgres://codeconnect:codeconnect@localhost:5432/codeconnect_test';

/** Empties the tables, so each test starts from a clean database. */
export async function resetDatabase(app: INestApplication): Promise<void> {
  const db = app.get<Database>(getDrizzleToken());
  await db.execute(sql`TRUNCATE TABLE users`);
}
