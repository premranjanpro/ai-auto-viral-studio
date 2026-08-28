/**
 * Video Generator Module — Main Express Server
 * Port: 3003
 *
 * Pipeline: Script → TTS → AI Visuals → Captions → Music → FFmpeg → MP4
 */

import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { initDatabase } from '@autoviral/core/config/database';
import videoRouter from './routes/video.routes';
import { VideoWorker } from './workers/Video.worker';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3003;

app.use(cors());
app.use(express.json({ limit: '10mb' }));

app.get('/health', (_, res) => res.json({ module: 'video-generator', status: 'ok', timestamp: new Date() }));
app.use('/video', videoRouter);

(async () => {
  await initDatabase();
  VideoWorker.init(); // Register BullMQ worker
  app.listen(PORT, () => console.log(`[video-generator] Running on http://localhost:${PORT}`));
})();

export default app;
