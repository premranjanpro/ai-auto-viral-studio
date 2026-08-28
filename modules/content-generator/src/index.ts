/**
 * Content Generator Module — Main Express Server
 * Port: 3002
 */

import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { initDatabase } from '@autoviral/core/config/database';
import contentRouter from './routes/content.routes';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3002;

app.use(cors());
app.use(express.json({ limit: '5mb' }));

app.get('/health', (_, res) => res.json({ module: 'content-generator', status: 'ok', timestamp: new Date() }));
app.use('/content', contentRouter);

(async () => {
  await initDatabase();
  app.listen(PORT, () => console.log(`[content-generator] Running on http://localhost:${PORT}`));
})();

export default app;
