import { sql } from '@ts-safeql/sql-tag';
import { DbClient, getRow } from '../../db/pool';

type Values = {
  username: string;
  password: string;
};

export const createUser = async (
  client: DbClient,
  { username, password }: Values,
) => {
  return getRow(
    client.query<{
      id: number;
      username: string;
      password: string;
      created_at: Date;
    }>(
      sql`INSERT INTO "user" (username, password) VALUES (${username}, ${password}) RETURNING *;`,
    ),
  );
};
