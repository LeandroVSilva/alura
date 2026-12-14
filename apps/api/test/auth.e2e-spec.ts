import { Test } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import { PasswordHasher } from '@nestjs/authentication';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from './../src/app.module.js';
import { resetDatabase } from './database.js';

async function createApp(): Promise<INestApplication<App>> {
  const moduleFixture = await Test.createTestingModule({
    imports: [AppModule],
  })
    .overrideProvider(PasswordHasher)
    .useValue(new PasswordHasher({ logN: 10 }))
    .compile();

  const app = moduleFixture.createNestApplication<INestApplication<App>>();
  await app.init();
  return app;
}

describe('Users and auth (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    app = await createApp();
    await resetDatabase(app);
  });

  afterEach(async () => {
    await app.close();
  });

  const ana = { name: 'Ana', email: 'Ana@X.dev', password: '12345678' };

  it('keeps the users across app restarts', async () => {
    await request(app.getHttpServer()).post('/users').send(ana).expect(201);
    await app.close();

    app = await createApp();
    await request(app.getHttpServer())
      .post('/auth/tokens')
      .send({ email: 'ana@x.dev', password: ana.password })
      .expect(200);
  });

  it('signs up, signs in and reads the current user', async () => {
    const created = await request(app.getHttpServer())
      .post('/users')
      .send(ana)
      .expect(201);
    expect(created.headers.location).toBe(`/users/${created.body.id}`);
    expect(created.body).toMatchObject({ name: 'Ana', email: 'ana@x.dev' });
    expect(created.body).not.toHaveProperty('passwordHash');

    const token = await request(app.getHttpServer())
      .post('/auth/tokens')
      .send({ email: 'ana@x.dev', password: ana.password })
      .expect(200);
    expect(token.body).toMatchObject({ tokenType: 'Bearer', expiresIn: 900 });

    const me = await request(app.getHttpServer())
      .get('/users/me')
      .set('Authorization', `Bearer ${token.body.accessToken}`)
      .expect(200);
    expect(me.headers['cache-control']).toBe('private, no-store');
    expect(me.body).toEqual(created.body);
  });

  it('answers 409 for an email already registered', async () => {
    await request(app.getHttpServer()).post('/users').send(ana).expect(201);
    await request(app.getHttpServer())
      .post('/users')
      .send({ ...ana, email: 'ana@x.dev' })
      .expect(409);
  });

  it('answers 400 for an invalid body', async () => {
    await request(app.getHttpServer())
      .post('/users')
      .send({ name: '', email: 'not-an-email', password: '1' })
      .expect(400);
  });

  it('answers 401 for a wrong password', async () => {
    await request(app.getHttpServer()).post('/users').send(ana).expect(201);
    await request(app.getHttpServer())
      .post('/auth/tokens')
      .send({ email: 'ana@x.dev', password: 'wrong-pass' })
      .expect(401);
  });

  it('answers 401 on /users/me without a valid token', async () => {
    await request(app.getHttpServer()).get('/users/me').expect(401);
    await request(app.getHttpServer())
      .get('/users/me')
      .set('Authorization', 'Bearer not-a-jwt')
      .expect(401);
  });
});
