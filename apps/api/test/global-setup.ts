import { join } from 'node:path';
import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import { TEST_DATABASE_URL } from './database.js';

/** Applies the migrations to the test database before any e2e test runs. */
export default async function setup(): Promise<void> {
  const db = drizzle(TEST_DATABASE_URL);
  try {
    await migrate(db, {
      migrationsFolder: join(import.meta.dirname, '..', 'drizzle'),
    });
  } finally {
    await db.$client.end();
  }
}
