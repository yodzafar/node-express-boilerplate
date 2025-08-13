import express from 'express';
import { loggerMiddleware } from './middleware/logger.middleware';
import cors from 'cors';

export const app = express();
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ limit: '10mb' }));
app.use(cors());
app.use(loggerMiddleware);
