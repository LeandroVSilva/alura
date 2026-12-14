import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { eq } from 'drizzle-orm';
import { z } from 'zod';
import type { Database } from '../database/database.js';
import { users } from '../database/schema.js';
import { User } from './user.entity.js';

/** Thrown by `create()` when the email belongs to another user. */
export class EmailAlreadyRegisteredError extends Error {
  constructor() {
    super('Email already registered');
    this.name = 'EmailAlreadyRegisteredError';
  }
}

/** PostgreSQL's `unique_violation` SQLSTATE. */
const UNIQUE_VIOLATION = '23505';

/** The columns of a `User`: the table's other columns stay inside. */
const userColumns = {
  id: users.id,
  name: users.name,
  email: users.email,
  passwordHash: users.passwordHash,
};

const uuidSchema = z.uuid();

/** Users stored in PostgreSQL, through Drizzle. */
@Injectable()
export class UsersRepository {
  constructor(@InjectDrizzle() private readonly db: Database) {}

  /** @throws {EmailAlreadyRegisteredError} if the email is taken. */
  async create(data: Omit<User, 'id'>): Promise<User> {
    try {
      const [user] = await this.db
        .insert(users)
        .values({ ...data, email: data.email.toLowerCase() })
        .returning(userColumns);
      return user;
    } catch (error) {
      if (isUniqueViolation(error)) throw new EmailAlreadyRegisteredError();
      throw error;
    }
  }

  async findById(id: string): Promise<User | undefined> {
    // A malformed id (e.g., a forged token's `sub`) can't match any user,
    // and PostgreSQL would reject it as an invalid uuid.
    if (!uuidSchema.safeParse(id).success) return undefined;
    const [user] = await this.db
      .select(userColumns)
      .from(users)
      .where(eq(users.id, id));
    return user;
  }

  async findByEmail(email: string): Promise<User | undefined> {
    const [user] = await this.db
      .select(userColumns)
      .from(users)
      .where(eq(users.email, email.toLowerCase()));
    return user;
  }
}

/** Drizzle wraps the driver's error in `cause`. */
function isUniqueViolation(error: unknown): boolean {
  for (let e = error; e instanceof Error; e = e.cause) {
    if ((e as { code?: unknown }).code === UNIQUE_VIOLATION) return true;
  }
  return false;
}
