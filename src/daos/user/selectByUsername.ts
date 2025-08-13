import { sql } from '@ts-safeql/sql-tag';
import { DbClient, getRow } from '../../db/pool';

export const selectByUsername = async (client: DbClient, username: string) => {
  return getRow(
    client.query<{
      id: number;
      username: string;
      password: string;
      created_at: Date;
    }>(sql`SELECT * FROM "user" WHERE username = ${username};`),
  );
};
