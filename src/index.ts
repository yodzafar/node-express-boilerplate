import http from 'http';
import { app } from './app';
import { initDatabase } from './db';
import { setupSwagger } from './swagger';
import { ZodError } from 'zod';
import { HttpError } from './exceptions';
import type { NextFunction, Request, Response } from 'express';
import { HTTP_PORT } from './shared/constants';
import { registerRoute } from './shared/http';

import * as userRoutes from '@/routes/user';

let server: http.Server | null = null;
let ready = false;

process.on('unhandledRejection', (err) => {
  console.error('[unhandledRejection]', err);
  process.exit(1);
});
process.on('uncaughtException', (err) => {
  console.error('[uncaughtException]', err);
  process.exit(1);
});

async function bootstrap() {
  // 1) DB: migrate + (dev) seed
  console.info('[bootstrap] initDatabase...');
  await initDatabase();
  console.info('[bootstrap] DB ready');

  setupSwagger(app);
  registerRoute(app, userRoutes.createUser);
  registerRoute(app, userRoutes.getUserById);

  app.get('/healthz', (_req, res) =>
    ready ? res.send('ok') : res.status(503).send('not-ready'),
  );
  app.get('/', (_req, res) => res.status(200).send('Hello, World!'));

  app.use(
    (error: unknown, _req: Request, res: Response, _next: NextFunction) => {
      if (error instanceof ZodError)
        return res.status(422).json({ error: error.issues });
      if (error instanceof HttpError)
        return res.status(error.status).json({ error: error.message });
      console.error('[error]', error);
      return res
        .status(500)
        .json({ error: 'Something went wrong, please try again later.' });
    },
  );

  // 4) Serverni ko‘tarish
  server = http.createServer((req, res) => {
    // Explicitly type the return value to void
    (app as (req: http.IncomingMessage, res: http.ServerResponse) => void)(
      req,
      res,
    );
  });
  server.listen(HTTP_PORT, () => {
    ready = true;
    console.info(`Server is running on port ${HTTP_PORT}`);
  });

  // Graceful shutdown
  const shutdown = (signal: string) => {
    console.info(`[${signal}] received, shutting down...`);
    ready = false;
    server?.close((err) => process.exit(err ? 1 : 0));
  };
  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
}

bootstrap().catch((err) => {
  console.error('[bootstrap] failed:', err);
  process.exit(1);
});
