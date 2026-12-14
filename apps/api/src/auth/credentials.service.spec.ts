import { PasswordHasher } from '@nestjs/authentication';
import { InMemoryUsersRepository } from '../users/testing/in-memory-users.repository.js';
import { CredentialsService } from './credentials.service.js';

describe('CredentialsService', () => {
  const hasher = new PasswordHasher({ logN: 10 });
  let service: CredentialsService;

  beforeEach(async () => {
    const repository = new InMemoryUsersRepository();
    await repository.create({
      name: 'Ana',
      email: 'ana@x.dev',
      passwordHash: await hasher.hash('12345678'),
    });
    service = new CredentialsService(repository.asRepository(), hasher);
  });

  it('returns the user for the right password', async () => {
    await expect(service.verify('ana@x.dev', '12345678')).resolves.toEqual({
      id: expect.any(String),
      name: 'Ana',
      email: 'ana@x.dev',
    });
  });

  it('returns null for a wrong password', async () => {
    await expect(service.verify('ana@x.dev', 'wrong-pass')).resolves.toBeNull();
  });

  it('returns null for an unknown email', async () => {
    await expect(
      service.verify('nobody@x.dev', '12345678'),
    ).resolves.toBeNull();
  });
});
