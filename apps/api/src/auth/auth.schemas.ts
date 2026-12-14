import { z } from 'zod';

export const signInSchema = z
  .object({
    email: z
      .email()
      .trim()
      .toLowerCase()
      .meta({ example: 'ana@codeconnect.dev' }),
    password: z.string().min(1).max(128).meta({ example: 's3nh@forte' }),
  })
  .meta({ id: 'SignIn' });

export type SignInDto = z.infer<typeof signInSchema>;

export const tokenResponseSchema = z
  .object({
    accessToken: z.string().meta({ description: 'JWT assinado (HS256).' }),
    tokenType: z.literal('Bearer'),
    expiresIn: z
      .number()
      .int()
      .meta({ description: 'Segundos até o token expirar.', example: 900 }),
    _links: z.object({
      me: z.object({ href: z.string() }),
    }),
  })
  .meta({ id: 'Token' });

export type TokenResponse = z.infer<typeof tokenResponseSchema>;
