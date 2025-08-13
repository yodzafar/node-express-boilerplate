import pgMigrate, { RunnerOption } from 'node-pg-migrate';
import { seed } from './seed';
import {
  DATABASE_URL,
  MIGRATIONS_DIR,
  MIGRATIONS_TABLE,
} from '@/shared/constants';

async function runMigrations() {
  const options: RunnerOption = {
    databaseUrl: DATABASE_URL,
    dir: MIGRATIONS_DIR,
    migrationsTable: MIGRATIONS_TABLE,
    direction: 'up',
    verbose: true,
    singleTransaction: true,
  };

  await pgMigrate(options);
}

async function runSeedIfAllowed() {
  await seed();
}

/** Server ishga tushishidan AVVAL chaqiriladi */
export async function initDatabase() {
  await runMigrations();
  await runSeedIfAllowed();
}
