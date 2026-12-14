import type { PublicUser } from '../users/user.entity.js';

declare module '@nestjs/authentication' {
  interface AuthenticationTypes {
    user: PublicUser;
    // Matches `refreshToken: false` in AppModule: `issue()` returns an
    // access token alone.
    refreshTokens: false;
  }
}
