/**
 * API Gateway
 * Single entry point that proxies all module requests.
 * Also handles WebSocket for real-time dashboard updates.
 * Port: 3000
 */

import express from 'express';
import { createProxyMiddleware } from 'http-proxy-middleware';
import { createServer } from 'http';
import { Server as SocketIOServer } from 'socket.io';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const httpServer = createServer(app);
const io = new SocketIOServer(httpServer, { cors: { origin: '*' } });

app.use(cors());
app.use(express.json());

// ─── Module Port Map ──────────────────────────────────────────
const MODULES: Record<string, string> = {
  '/trends':    `http://localhost:${process.env.VIRAL_ANALYZER_PORT  || 3001}`,
  '/content':   `http://localhost:${process.env.CONTENT_GEN_PORT     || 3002}`,
  '/video':     `http://localhost:${process.env.VIDEO_GEN_PORT       || 3003}`,
  '/publish':   `http://localhost:${process.env.PUBLISHER_PORT       || 3004}`,
  '/analytics': `http://localhost:${process.env.ANALYTICS_PORT       || 3005}`,
  '/schedule':  `http://localhost:${process.env.SCHEDULER_PORT       || 3006}`,
  '/media':     `http://localhost:${process.env.MEDIA_LIB_PORT       || 3007}`,
};

// ─── Proxy Routes ─────────────────────────────────────────────
Object.entries(MODULES).forEach(([path, target]) => {
  app.use(path, createProxyMiddleware({
    target,
    changeOrigin: true,
    on: {
      error: (err, req, res: any) => {
        console.error(`[Gateway] Proxy error for ${path}:`, err.message);
        res.status(502).json({ error: `Module unavailable: ${path}`, message: err.message });
      }
    }
  }));
});

// ─── Gateway Health ───────────────────────────────────────────
app.get('/health', async (_, res) => {
  const checks = await Promise.allSettled(
    Object.entries(MODULES).map(async ([route, url]) => {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 2000);
      try {
        const r = await fetch(`${url}/health`, { signal: controller.signal });
        clearTimeout(timeout);
        return { module: route, status: r.ok ? 'ok' : 'degraded' };
      } catch {
        clearTimeout(timeout);
        return { module: route, status: 'offline' };
      }
    })
  );

  res.json({
    gateway: 'ok',
    timestamp: new Date(),
    modules: checks.map(c => c.status === 'fulfilled' ? c.value : { status: 'error' }),
  });
});

// ─── WebSocket Events ─────────────────────────────────────────
io.on('connection', (socket) => {
  console.log(`[WS] Client connected: ${socket.id}`);

  socket.on('subscribe:pipeline', (pipelineId: string) => {
    socket.join(`pipeline:${pipelineId}`);
  });

  socket.on('disconnect', () => {
    console.log(`[WS] Client disconnected: ${socket.id}`);
  });
});

// Export io for use in other modules
export { io };

// ─── Serve Frontend in production ────────────────────────────
app.use(express.static('../frontend'));

// ─── Start ────────────────────────────────────────────────────
const PORT = Number(process.env.GATEWAY_PORT) || 3000;
httpServer.listen(PORT, () => {
  console.log(`[Gateway] Running on http://localhost:${PORT}`);
  console.log(`[Gateway] WebSocket ready`);
  console.log(`[Gateway] Proxying ${Object.keys(MODULES).length} modules`);
});
