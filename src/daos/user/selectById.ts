import { DbClient, getRow } from '@/db/pool';
import { sql } from '@ts-safeql/sql-tag';

export const selectById = async (client: DbClient, id: number) => {
  return getRow(
    client.query<{
      id: number;
      username: string;
      password: string;
      created_at: Date;
    }>(sql`SELECT * FROM "user" WHERE id = ${id};`),
    false,
  );
};
