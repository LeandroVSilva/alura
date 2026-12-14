export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
}

/** A user as the API exposes it: never with the password hash. */
export type PublicUser = Omit<User, 'passwordHash'>;

export function toPublicUser({ id, name, email }: User): PublicUser {
  return { id, name, email };
}
