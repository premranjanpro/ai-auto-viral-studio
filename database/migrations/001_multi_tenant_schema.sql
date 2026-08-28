-- ═══════════════════════════════════════════════════════════════════════
-- AI-AutoViral-Studio: PostgreSQL Multi-Tenant Schema Migration
-- ═══════════════════════════════════════════════════════════════════════

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Subscription Plans Table
CREATE TABLE IF NOT EXISTS subscription_plans (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    price_monthly NUMERIC(10,2) NOT NULL DEFAULT 0.00,
    video_limit INT NOT NULL DEFAULT 10,
    max_channels INT NOT NULL DEFAULT 1,
    export_quality VARCHAR(20) NOT NULL DEFAULT '720p',
    has_watermark BOOLEAN NOT NULL DEFAULT false,
    allowed_menus JSONB NOT NULL,
    features JSONB NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. Tenants Table (Companies / Organizations)
CREATE TABLE IF NOT EXISTS tenants (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_name VARCHAR(255) NOT NULL,
    subdomain VARCHAR(100) UNIQUE,
    plan_id VARCHAR(50) NOT NULL REFERENCES subscription_plans(id),
    status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE', -- ACTIVE, BLOCKED, SUSPENDED
    video_limit_monthly INT NOT NULL DEFAULT 10,
    videos_used_current_month INT NOT NULL DEFAULT 0,
    custom_api_keys JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. Users Table (Role-Based Access Control)
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID REFERENCES tenants(id) ON DELETE CASCADE,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(100),
    role VARCHAR(30) NOT NULL DEFAULT 'CREATOR', -- SUPER_ADMIN, TENANT_ADMIN, CREATOR
    status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. Custom Menu Permission Overrides per Tenant
CREATE TABLE IF NOT EXISTS tenant_menu_overrides (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    menu_key VARCHAR(50) NOT NULL,
    is_enabled BOOLEAN NOT NULL DEFAULT true,
    overridden_by UUID REFERENCES users(id),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(tenant_id, menu_key)
);

-- 5. Video Jobs & Usage History Table
CREATE TABLE IF NOT EXISTS video_jobs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id),
    title VARCHAR(255) NOT NULL,
    topic VARCHAR(255),
    script_text TEXT,
    video_url TEXT,
    thumbnail_url TEXT,
    duration_seconds INT DEFAULT 60,
    aspect_ratio VARCHAR(20) DEFAULT '9:16',
    voice_engine VARCHAR(50) DEFAULT 'edge-tts',
    status VARCHAR(30) NOT NULL DEFAULT 'COMPLETED', -- QUEUED, PROCESSING, COMPLETED, FAILED
    published_platforms JSONB DEFAULT '[]'::jsonb,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ═══════════════════════════════════════════════════════════════════════
-- Seed Initial Plans & Super Admin
-- ═══════════════════════════════════════════════════════════════════════

-- Seed Plans
INSERT INTO subscription_plans (id, name, price_monthly, video_limit, max_channels, export_quality, has_watermark, allowed_menus, features)
VALUES 
(
    'starter',
    'Starter (Free Tier)',
    0.00,
    10,
    1,
    '720p',
    true,
    '["dashboard", "story", "video", "media"]'::jsonb,
    '{"autopilot_levels": [1, 2], "custom_voice": false, "priority_queue": false}'::jsonb
),
(
    'pro',
    'Pro Creator Plan',
    999.00,
    100,
    3,
    '1080p',
    false,
    '["dashboard", "autopilot", "story", "trends", "content", "video", "media", "scheduler"]'::jsonb,
    '{"autopilot_levels": [1, 2, 3], "custom_voice": true, "priority_queue": true}'::jsonb
),
(
    'enterprise',
    'Enterprise Unlimited',
    2999.00,
    999999,
    999,
    '4K',
    false,
    '["dashboard", "autopilot", "story", "trends", "content", "video", "publisher", "analytics", "media", "pipeline", "scheduler", "settings"]'::jsonb,
    '{"autopilot_levels": [1, 2, 3, 4], "custom_voice": true, "priority_queue": true, "white_label": true, "unlimited_channels": true}'::jsonb
)
ON CONFLICT (id) DO NOTHING;

-- Seed Super Admin Tenant
INSERT INTO tenants (id, company_name, subdomain, plan_id, status, video_limit_monthly, videos_used_current_month)
VALUES 
('a0000000-0000-0000-0000-000000000001', 'GIndiaHR Global Master', 'master', 'enterprise', 'ACTIVE', 999999, 14)
ON CONFLICT (id) DO NOTHING;

-- Seed Super Admin User (admin@gindiahr.com / Protected Admin Access)
INSERT INTO users (id, tenant_id, email, password_hash, full_name, role, status)
VALUES 
(
    'b0000000-0000-0000-0000-000000000001',
    'a0000000-0000-0000-0000-000000000001',
    'admin@gindiahr.com',
    '$2b$10$KairvyHashedPasswordAdminMasterKey1810',
    'Super Administrator',
    'SUPER_ADMIN',
    'ACTIVE'
)
ON CONFLICT (email) DO NOTHING;

-- Seed Sample Demo Tenants
INSERT INTO tenants (id, company_name, subdomain, plan_id, status, video_limit_monthly, videos_used_current_month)
VALUES 
('a0000000-0000-0000-0000-000000000002', 'Tech Creators Studio', 'techcreators', 'pro', 'ACTIVE', 100, 42),
('a0000000-0000-0000-0000-000000000003', 'Meme Shorts Daily', 'memedaily', 'starter', 'ACTIVE', 10, 8),
('a0000000-0000-0000-0000-000000000004', 'Spam Bot Network (Blocked)', 'spambot', 'starter', 'BLOCKED', 10, 10)
ON CONFLICT (id) DO NOTHING;
