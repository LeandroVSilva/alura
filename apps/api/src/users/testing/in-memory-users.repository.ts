import { randomUUID } from 'node:crypto';
import type { User } from '../user.entity.js';
import {
  EmailAlreadyRegisteredError,
  type UsersRepository,
} from '../users.repository.js';

/**
 * A `UsersRepository` for unit tests: it keeps the users in memory and
 * refuses a taken email as the database's unique index does.
 */
export class InMemoryUsersRepository implements Pick<
  UsersRepository,
  'create' | 'findById' | 'findByEmail'
> {
  private readonly users = new Map<string, User>();

  create(data: Omit<User, 'id'>): Promise<User> {
    const email = data.email.toLowerCase();
    if ([...this.users.values()].some((u) => u.email === email)) {
      return Promise.reject(new EmailAlreadyRegisteredError());
    }
    const user: User = { id: randomUUID(), ...data, email };
    this.users.set(user.id, user);
    return Promise.resolve({ ...user });
  }

  findById(id: string): Promise<User | undefined> {
    const user = this.users.get(id);
    return Promise.resolve(user && { ...user });
  }

  findByEmail(email: string): Promise<User | undefined> {
    const normalized = email.toLowerCase();
    const user = [...this.users.values()].find((u) => u.email === normalized);
    return Promise.resolve(user && { ...user });
  }

  /** This fake, typed as the repository its consumers inject. */
  asRepository(): UsersRepository {
    return this as unknown as UsersRepository;
  }
}
