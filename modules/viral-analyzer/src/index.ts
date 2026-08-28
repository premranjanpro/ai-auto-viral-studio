/**
 * Viral Analyzer Module — Main Express Server
 * Port: 3001 (configurable via PORT env)
 * Can run standalone OR as part of the full studio.
 */

import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { initDatabase } from '@autoviral/core/config/database';
import trendsRouter from './routes/trends.routes';
import { ViralScanWorker } from './workers/ViralScan.worker';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3001;

app.use(cors());
app.use(express.json());

// Health check
app.get('/health', (_, res) => res.json({ module: 'viral-analyzer', status: 'ok', timestamp: new Date() }));

// Routes
app.use('/trends', trendsRouter);

// Start
(async () => {
  await initDatabase();
  app.listen(PORT, () => {
    console.log(`[viral-analyzer] Running on http://localhost:${PORT}`);
    ViralScanWorker.start(); // Start background scanning
  });
})();

export default app;
