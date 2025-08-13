import fs from 'fs';
import path from 'path';
import winston, { Logger } from 'winston';

const logDir = 'logs';
const RESET = '\x1b[0m';
const GREEN = '\x1b[32m';
const RED = '\x1b[31m';

if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir);
}

export const logger: Logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.errors({ stack: true }), // 👈 muhim
    winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
  ),
  transports: [
    new winston.transports.Console({
      format: winston.format.printf(({ timestamp, level, message, stack }) => {
        const msg =
          typeof message === 'string' ? message : JSON.stringify(message);
        const output = stack || msg;
        const outputStr =
          typeof output === 'string' ? output : JSON.stringify(output);

        if (level === 'error') {
          return `${timestamp as string} [${RED}${level.toUpperCase()}${RESET}]: ${outputStr}`;
        }
        if (msg.includes('SUCCESS')) {
          return `${timestamp as string} [${GREEN}${level.toUpperCase()}${RESET}]: ${msg}`;
        }
        return `${timestamp as string} [${level.toUpperCase()}]: ${msg}`;
      }),
    }),

    new winston.transports.File({
      filename: path.join(logDir, 'app.log'),
      level: 'error',
      format: winston.format.printf(({ timestamp, level, message, stack }) => {
        const msg =
          typeof message === 'string' ? message : JSON.stringify(message);
        const output = stack || msg;
        return `${timestamp as string} [${level.toUpperCase()}]: ${typeof output === 'string' ? output : JSON.stringify(output)}`;
      }),
    }),
  ],
});
