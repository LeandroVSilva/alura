import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { AppModule } from './../src/app.module.js';
import {
  EmailAlreadyRegisteredError,
  UsersRepository,
} from './../src/users/users.repository.js';
import { resetDatabase } from './database.js';

describe('UsersRepository (PostgreSQL)', () => {
  let app: INestApplication;
  let repository: UsersRepository;

  beforeEach(async () => {
    const moduleFixture = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = moduleFixture.createNestApplication();
    await app.init();
    await resetDatabase(app);
    repository = app.get(UsersRepository);
  });

  afterEach(async () => {
    await app.close();
  });

  const ana = { name: 'Ana', email: 'ana@x.dev', passwordHash: 'hash' };

  it('creates a user with a generated uuid and finds it by id and email', async () => {
    const created = await repository.create(ana);

    expect(created).toEqual({ id: expect.any(String), ...ana });
    await expect(repository.findById(created.id)).resolves.toEqual(created);
    await expect(repository.findByEmail('ANA@x.dev')).resolves.toEqual(created);
  });

  it('refuses a taken email, whatever its case', async () => {
    await repository.create(ana);

    await expect(
      repository.create({ ...ana, email: 'Ana@X.dev' }),
    ).rejects.toBeInstanceOf(EmailAlreadyRegisteredError);
  });

  it('finds nothing for an unknown or malformed id', async () => {
    await expect(
      repository.findById('00000000-0000-4000-8000-000000000000'),
    ).resolves.toBeUndefined();
    await expect(repository.findById('not-a-uuid')).resolves.toBeUndefined();
  });
});
