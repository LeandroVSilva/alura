import { randomBytes } from 'node:crypto';
import { Logger, Module, StandardSchemaValidationPipe } from '@nestjs/common';
import { APP_PIPE } from '@nestjs/core';
import { AuthenticationModule } from '@nestjs/authentication';
import { DrizzleModule } from '@nestjs/drizzle';
import { createObserveModule } from '@nestjs/observe';
import { drizzle } from 'drizzle-orm/node-postgres';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AuthModule } from './auth/auth.module.js';
import './auth/authentication-types.js';
import { databaseUrl, schema } from './database/database.js';
import { UsersModule } from './users/users.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

/**
 * The HS256 secret for access tokens. Outside production, a missing
 * `JWT_SECRET` gets a random one per process: tokens die with a restart,
 * though the users stay in the database.
 */
function jwtSecret(): string {
  const secret = process.env.JWT_SECRET;
  if (secret) return secret;
  if (process.env.NODE_ENV === 'production') {
    throw new Error('JWT_SECRET is required in production');
  }
  new Logger('AuthenticationModule').warn(
    'JWT_SECRET is not set: using a random secret for this process',
  );
  return randomBytes(32).toString('base64');
}

@Module({
  imports: [
    // Distributed tracing, auto-correlated logs, request/job metrics, error
    // telemetry, alarms, and more — out of the box. Sign up at https://observe.nestjs.com,
    // then run `npx @nestjs/observe link` to write your key pair into .env.
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'api',
    }),
    // PostgreSQL through Drizzle. Async, so `DATABASE_URL` is read when the
    // app starts, not when this file is imported. The pool closes with the app.
    DrizzleModule.forRootAsync({
      useFactory: () => ({ drizzle, connection: databaseUrl(), schema }),
    }),
    // Registers a global guard: every route needs a bearer token unless it
    // is marked `@Public()`.
    AuthenticationModule.forRootAsync({
      useFactory: () => ({
        accessToken: { key: jwtSecret(), ttl: '15m' },
        refreshToken: false,
      }),
    }),
    UsersModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    // Validates every parameter that declares a `schema` (Zod).
    { provide: APP_PIPE, useClass: StandardSchemaValidationPipe },
  ],
})
export class AppModule {}
