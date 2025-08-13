import * as userDao from '@/daos/user';
import { pool } from './pool';
import { ADMIN_USERNAME } from '@/shared/constants';
import { NoRecordsFound } from '@/exceptions';

export const seed = async () => {
  try {
    await userDao.selectByUsername(pool, ADMIN_USERNAME);
  } catch (error) {
    if (error instanceof NoRecordsFound) {
      await userDao.createUser(pool, {
        username: ADMIN_USERNAME,
        password: 'admin_password',
      });
      console.log('Database seeding completed. ✅');
    }
  }
};
