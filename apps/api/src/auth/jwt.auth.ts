import { Injectable } from '@nestjs/common';
import {
  AuthenticationRegistry,
  JwtBearerProvider,
  type JwtClaims,
} from '@nestjs/authentication';
import { type PublicUser, toPublicUser } from '../users/user.entity.js';
import { UsersRepository } from '../users/users.repository.js';

/** Reads `Authorization: Bearer <jwt>` and loads the user from its `sub`. */
@Injectable()
export class JwtAuth extends JwtBearerProvider<PublicUser> {
  constructor(
    private readonly users: UsersRepository,
    registry: AuthenticationRegistry,
  ) {
    super(); // verifies the tokens the module's `accessToken` option signs
    registry.registerProvider(this);
  }

  async validate({ sub }: JwtClaims): Promise<PublicUser | null> {
    const user = sub ? await this.users.findById(sub) : undefined;
    return user ? toPublicUser(user) : null;
  }
}
