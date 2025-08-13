import { Request, Response, NextFunction } from 'express';
import { logger } from '../shared/logger';

export const loggerMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  res.on('finish', () => {
    const logMsg = `${req.method} ${req.originalUrl} - Status: ${res.statusCode}`;
    if (res.statusCode >= 200 && res.statusCode < 300) {
      logger.info(`SUCCESS: ${logMsg}`);
    } else if (res.statusCode >= 400) {
      logger.error(logMsg);
    } else {
      logger.info(logMsg);
    }
  });
  next();
};
