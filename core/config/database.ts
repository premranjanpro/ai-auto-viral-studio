/**
 * ╔══════════════════════════════════════════════════════════╗
 * ║         AI-AutoViral-Studio — Database Config            ║
 * ║   THIS IS THE ONLY FILE YOU NEED TO CHANGE THE DATABASE  ║
 * ╚══════════════════════════════════════════════════════════╝
 *
 * To switch databases:
 *   1. Change `type` below (e.g., "mssql" → "postgres")
 *   2. Update .env with new host/port/credentials
 *   3. Run: npm run db:migrate
 *   That's it. No other file changes needed.
 *
 * Supported types:
 *   "mssql"    → Microsoft SQL Server (default, enterprise)
 *   "postgres" → PostgreSQL
 *   "mysql"    → MySQL / MariaDB
 *   "sqlite"   → SQLite (dev/testing only)
 *   "mongodb"  → MongoDB (requires typeorm-mongo entities)
 */

import { DataSource, DataSourceOptions } from 'typeorm';
import dotenv from 'dotenv';

dotenv.config();

// ─── Import all entities ─────────────────────────────────────
import { TrendEntity }            from '../dal/entities/Trend.entity';
import { ContentPackageEntity }   from '../dal/entities/ContentPackage.entity';
import { VideoJobEntity }         from '../dal/entities/VideoJob.entity';
import { VideoEntity }            from '../dal/entities/Video.entity';
import { PublicationEntity }      from '../dal/entities/Publication.entity';
import { SocialAccountEntity }    from '../dal/entities/SocialAccount.entity';
import { AnalyticsSnapshotEntity }from '../dal/entities/AnalyticsSnapshot.entity';
import { ScheduledJobEntity }     from '../dal/entities/ScheduledJob.entity';
import { MediaAssetEntity }       from '../dal/entities/MediaAsset.entity';
import { PipelineRunEntity }      from '../dal/entities/PipelineRun.entity';

// ─── Database Config ─────────────────────────────────────────
const dbType = (process.env.DB_TYPE || 'postgres') as DataSourceOptions['type'];

const baseConfig = {
  type: dbType,
  entities: [
    TrendEntity,
    ContentPackageEntity,
    VideoJobEntity,
    VideoEntity,
    PublicationEntity,
    SocialAccountEntity,
    AnalyticsSnapshotEntity,
    ScheduledJobEntity,
    MediaAssetEntity,
    PipelineRunEntity,
  ],
  migrations: ['./database/migrations/*.ts'],
  synchronize: process.env.NODE_ENV === 'development', // Never true in production!
  logging: process.env.DB_LOGGING === 'true',
};

// ─── Type-specific overrides ─────────────────────────────────
const typeSpecific: Partial<DataSourceOptions> = (() => {
  switch (dbType) {
    case 'mssql':
      return {
        host:     process.env.DB_HOST || 'localhost',
        port:     Number(process.env.DB_PORT) || 1433,
        username: process.env.DB_USER || 'sa',
        password: process.env.DB_PASS,
        database: process.env.DB_NAME || 'autoviral_db',
        options: {
          encrypt:            process.env.DB_ENCRYPT === 'true',
          trustServerCertificate: true,
          enableArithAbort:   true,
        },
        pool: { min: 2, max: 10, acquireTimeoutMillis: 30000 },
      };

    case 'postgres':
      return {
        host:     process.env.DB_HOST || 'localhost',
        port:     Number(process.env.DB_PORT) || 5432,
        username: process.env.DB_USER || 'postgres',
        password: process.env.DB_PASS,
        database: process.env.DB_NAME || 'autoviral_db',
        ssl:      process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false,
        poolSize: 10,
      };

    case 'mysql':
      return {
        host:     process.env.DB_HOST || 'localhost',
        port:     Number(process.env.DB_PORT) || 3306,
        username: process.env.DB_USER || 'root',
        password: process.env.DB_PASS,
        database: process.env.DB_NAME || 'autoviral_db',
        charset:  'utf8mb4_unicode_ci',
        poolSize: 10,
      };

    case 'sqlite':
      return {
        database: process.env.SQLITE_PATH || './database/autoviral.sqlite',
      };

    default:
      throw new Error(`Unsupported DB_TYPE: "${dbType}". Valid: mssql, postgres, mysql, sqlite`);
  }
})();

// ─── Export DataSource ────────────────────────────────────────
export const AppDataSource = new DataSource({
  ...baseConfig,
  ...typeSpecific,
} as DataSourceOptions);

// ─── Init function (call once at startup) ────────────────────
export async function initDatabase(): Promise<void> {
  if (!AppDataSource.isInitialized) {
    await AppDataSource.initialize();
    console.log(`[DB] Connected to ${dbType.toUpperCase()} at ${process.env.DB_HOST}`);
  }
}

export default AppDataSource;
