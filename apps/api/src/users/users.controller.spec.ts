import type { Response } from 'express';
import { UsersController } from './users.controller.js';
import type { UsersService } from './users.service.js';

describe('UsersController', () => {
  const user = { id: 'u1', name: 'Ana', email: 'ana@x.dev' };
  const links = {
    self: { href: '/users/u1' },
    token: { href: '/auth/tokens' },
  };

  it('creates a user, sets Location and returns hypermedia links', async () => {
    const register = vi.fn().mockResolvedValue(user);
    const controller = new UsersController({
      register,
    } as unknown as UsersService);
    const location = vi.fn();
    const res = { location } as unknown as Response;

    const body = { name: 'Ana', email: 'ana@x.dev', password: '12345678' };
    const result = await controller.create(body, res);

    expect(register).toHaveBeenCalledWith(body);
    expect(location).toHaveBeenCalledWith('/users/u1');
    expect(result).toEqual({ ...user, _links: links });
  });

  it('returns the authenticated user', () => {
    const controller = new UsersController({} as UsersService);

    expect(controller.me(user)).toEqual({ ...user, _links: links });
  });
});
