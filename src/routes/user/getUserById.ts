import { createRoute, Endpoint, HttpResponse } from '@/shared/http';
import * as userDao from '@/daos/user';
import { pool } from '@/db/pool';
import { HttpError } from '@/exceptions';
import { UserDto } from '@/dtos/userDto';

export const getUserById = createRoute({
  endpoint: new Endpoint<{ id: string }>('get', '/users/:id'),
  process: async ({ params }) => {
    const user = await userDao.selectById(pool, Number(params.id));
    if (!user) {
      throw new HttpError(404, 'User not found');
    }

    return new HttpResponse(
      200,
      new UserDto(user.id, user.username, user.created_at),
    );
  },
});
