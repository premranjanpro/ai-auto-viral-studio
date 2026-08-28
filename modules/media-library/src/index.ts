/**
 * Media Library Module
 * Port: 3007
 *
 * Manages all generated media assets:
 *  - Videos (MP4, multiple formats)
 *  - Thumbnails (PNG)
 *  - Audio (MP3 TTS files)
 *  - Scripts (text)
 *  - Captions (SRT)
 *
 * Supports local storage, Azure Blob, and AWS S3.
 */

import express from 'express';
import cors from 'cors';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import dotenv from 'dotenv';
import { initDatabase } from '@autoviral/core/config/database';
import { AppDataSource } from '@autoviral/core/config/database';
import { MediaAssetEntity } from '@autoviral/core/dal/entities';

dotenv.config();

const app  = express();
const PORT = Number(process.env.PORT) || 3007;

app.use(cors());
app.use(express.json());

// ─── Storage Config ───────────────────────────────────────────
const STORAGE_ROOT = process.env.STORAGE_LOCAL_PATH || './storage/media';

// Ensure storage dirs exist
['videos', 'thumbnails', 'audio', 'scripts', 'captions'].forEach(dir => {
  fs.mkdirSync(path.join(STORAGE_ROOT, dir), { recursive: true });
});

// Multer for file uploads
const upload = multer({
  dest: path.join(STORAGE_ROOT, 'uploads'),
  limits: { fileSize: 2 * 1024 * 1024 * 1024 }, // 2GB max
});

// Serve static files
app.use('/files', express.static(STORAGE_ROOT));

app.get('/health', (_, res) => res.json({ module: 'media-library', status: 'ok', timestamp: new Date() }));

// ─── Routes ──────────────────────────────────────────────────

/** List all media assets */
app.get('/media', async (req, res) => {
  try {
    const repo  = AppDataSource.getRepository(MediaAssetEntity);
    const type  = req.query.type as string | undefined;
    const page  = Number(req.query.page)  || 1;
    const limit = Number(req.query.limit) || 20;

    const qb = repo.createQueryBuilder('m')
      .orderBy('m.createdAt', 'DESC')
      .skip((page - 1) * limit)
      .take(limit);

    if (type) qb.where('m.type = :type', { type });

    const [items, total] = await qb.getManyAndCount();

    res.json({ items, total, page, pages: Math.ceil(total / limit) });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

/** Get single asset */
app.get('/media/:id', async (req, res) => {
  try {
    const repo = AppDataSource.getRepository(MediaAssetEntity);
    const asset = await repo.findOneOrFail({ where: { id: req.params.id } });
    res.json(asset);
  } catch (err: any) {
    res.status(404).json({ error: 'Asset not found' });
  }
});

/** Register a new media asset (called by other modules after generating files) */
app.post('/media/register', async (req, res) => {
  try {
    const repo  = AppDataSource.getRepository(MediaAssetEntity);
    const asset = repo.create({
      name:            req.body.name,
      type:            req.body.type,
      filePath:        req.body.filePath,
      sizeBytes:       req.body.sizeBytes || fs.statSync(req.body.filePath).size,
      mimeType:        req.body.mimeType,
      platform:        req.body.platform,
      linkedContentId: req.body.linkedContentId,
      metadata:        req.body.metadata,
    });
    await repo.save(asset);
    res.json(asset);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

/** Delete an asset and its file */
app.delete('/media/:id', async (req, res) => {
  try {
    const repo  = AppDataSource.getRepository(MediaAssetEntity);
    const asset = await repo.findOneOrFail({ where: { id: req.params.id } });

    // Delete the file
    if (fs.existsSync(asset.filePath)) {
      fs.unlinkSync(asset.filePath);
    }
    await repo.remove(asset);
    res.json({ success: true });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

/** Storage stats */
app.get('/media/stats/storage', async (req, res) => {
  try {
    const repo = AppDataSource.getRepository(MediaAssetEntity);
    const stats = await repo
      .createQueryBuilder('m')
      .select('m.type', 'type')
      .addSelect('COUNT(*)', 'count')
      .addSelect('SUM(m.sizeBytes)', 'totalBytes')
      .groupBy('m.type')
      .getRawMany();

    let totalSize = 0;
    try {
      totalSize = getDirSizeBytes(STORAGE_ROOT);
    } catch {}

    res.json({ byType: stats, totalSize, storagePath: STORAGE_ROOT });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

/** Cleanup old assets (older than N days) */
app.post('/media/cleanup', async (req, res) => {
  try {
    const days    = req.body.olderThanDays || 30;
    const repo    = AppDataSource.getRepository(MediaAssetEntity);
    const cutoff  = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

    const old = await repo.createQueryBuilder('m')
      .where('m.createdAt < :cutoff', { cutoff })
      .getMany();

    let deleted = 0;
    for (const asset of old) {
      try {
        if (fs.existsSync(asset.filePath)) fs.unlinkSync(asset.filePath);
        await repo.remove(asset);
        deleted++;
      } catch {}
    }

    res.json({ deleted, message: `Cleaned up ${deleted} assets older than ${days} days` });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// ─── Helpers ─────────────────────────────────────────────────
function getDirSizeBytes(dir: string): number {
  let total = 0;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const e of entries) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      total += getDirSizeBytes(p);
    } else {
      total += fs.statSync(p).size;
    }
  }
  return total;
}

// ─── Start ────────────────────────────────────────────────────
(async () => {
  await initDatabase();
  app.listen(PORT, () => console.log(`[media-library] Running on http://localhost:${PORT}`));
})();

export default app;
