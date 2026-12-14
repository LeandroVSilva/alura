import { ConflictException, Injectable } from '@nestjs/common';
import { PasswordHasher } from '@nestjs/authentication';
import { PublicUser, toPublicUser } from './user.entity.js';
import {
  EmailAlreadyRegisteredError,
  UsersRepository,
} from './users.repository.js';
import type { CreateUserDto } from './users.schemas.js';

@Injectable()
export class UsersService {
  constructor(
    private readonly users: UsersRepository,
    private readonly passwordHasher: PasswordHasher,
  ) {}

  async register({
    name,
    email,
    password,
  }: CreateUserDto): Promise<PublicUser> {
    // Checked first so a taken email doesn't cost a hash.
    if (await this.users.findByEmail(email)) {
      throw new ConflictException('Email already registered');
    }
    const passwordHash = await this.passwordHasher.hash(password);
    try {
      // Two sign-ups with the same email can both pass the check above:
      // the database's unique index refuses the second one.
      return toPublicUser(
        await this.users.create({ name, email, passwordHash }),
      );
    } catch (error) {
      if (error instanceof EmailAlreadyRegisteredError) {
        throw new ConflictException('Email already registered');
      }
      throw error;
    }
  }
}
