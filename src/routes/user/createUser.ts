import { createRoute, Endpoint, HttpResponse } from '@/shared/http';
import * as userDao from '@/daos/user';
import z from 'zod';
import { pool } from '@/db/pool';
import { UserDto } from '@/dtos/userDto';

export const createUser = createRoute({
  endpoint: new Endpoint('post', '/users'),
  bodySchema: z.object({
    username: z.string().min(1, 'Username is required'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
  }),
  process: async ({ body }) => {
    const user = await userDao.createUser(pool, {
      username: body.username,
      password: body.password,
    });

    return new HttpResponse(
      201,
      new UserDto(user.id, user.username, user.created_at),
    );
  },
});
