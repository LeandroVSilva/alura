import { Injectable } from '@nestjs/common';
import { PasswordHasher } from '@nestjs/authentication';
import { type PublicUser, toPublicUser } from '../users/user.entity.js';
import { UsersRepository } from '../users/users.repository.js';

@Injectable()
export class CredentialsService {
  constructor(
    private readonly users: UsersRepository,
    private readonly passwordHasher: PasswordHasher,
  ) {}

  /**
   * The user, or `null` for a wrong email or password. An unknown email
   * still checks a dummy hash, so the response time doesn't reveal which
   * emails are registered.
   */
  async verify(email: string, password: string): Promise<PublicUser | null> {
    const found = await this.users.findByEmail(email);
    const valid = await this.passwordHasher.verify(
      password,
      found?.passwordHash,
    );
    return valid && found ? toPublicUser(found) : null;
  }
}
