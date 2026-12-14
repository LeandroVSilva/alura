import { ConflictException } from '@nestjs/common';
import { PasswordHasher } from '@nestjs/authentication';
import { InMemoryUsersRepository } from './testing/in-memory-users.repository.js';
import { UsersService } from './users.service.js';

describe('UsersService', () => {
  const hasher = new PasswordHasher({ logN: 10 });
  let repository: InMemoryUsersRepository;
  let service: UsersService;

  beforeEach(() => {
    repository = new InMemoryUsersRepository();
    service = new UsersService(repository.asRepository(), hasher);
  });

  const input = { name: 'Ana', email: 'ana@x.dev', password: '12345678' };

  it('registers a user and returns it without the password hash', async () => {
    const user = await service.register(input);

    expect(user).toEqual({
      id: expect.any(String),
      name: 'Ana',
      email: 'ana@x.dev',
    });
    expect(user).not.toHaveProperty('passwordHash');
  });

  it('stores a scrypt hash, not the password', async () => {
    const { id } = await service.register(input);
    const stored = (await repository.findById(id))!;

    expect(stored.passwordHash).not.toBe(input.password);
    await expect(
      hasher.verify(input.password, stored.passwordHash),
    ).resolves.toBe(true);
  });

  it('refuses an email that is already registered', async () => {
    await service.register(input);

    await expect(
      service.register({ ...input, name: 'Outra' }),
    ).rejects.toBeInstanceOf(ConflictException);
  });

  it('refuses the second of two concurrent sign-ups with the same email', async () => {
    const results = await Promise.allSettled([
      service.register(input),
      service.register({ ...input, name: 'Outra' }),
    ]);

    expect(results.map((r) => r.status).sort()).toEqual([
      'fulfilled',
      'rejected',
    ]);
    const rejected = results.find((r) => r.status === 'rejected');
    expect(rejected?.reason).toBeInstanceOf(ConflictException);
  });
});
