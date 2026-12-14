import { z } from 'zod';

const link = z.object({ href: z.string() });

export const createUserSchema = z
  .object({
    name: z.string().trim().min(1).max(100).meta({ example: 'Ana Souza' }),
    email: z
      .email()
      .trim()
      .toLowerCase()
      .meta({ example: 'ana@codeconnect.dev' }),
    password: z.string().min(8).max(128).meta({ example: 's3nh@forte' }),
  })
  .meta({ id: 'CreateUser' });

export type CreateUserDto = z.infer<typeof createUserSchema>;

export const userResponseSchema = z
  .object({
    id: z.uuid(),
    name: z.string(),
    email: z.email(),
    _links: z.object({
      self: link,
      token: link,
    }),
  })
  .meta({ id: 'User' });

export type UserResponse = z.infer<typeof userResponseSchema>;
