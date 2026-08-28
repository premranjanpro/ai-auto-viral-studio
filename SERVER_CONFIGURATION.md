# 🖥️ Server Hardware & Cloud Deployment Specification Guide
### AI-AutoViral-Studio Production & Development Infrastructure

This document specifies the exact server specifications, cloud sizing, memory limits, and software dependencies required to run **AI-AutoViral-Studio** efficiently across different workloads.

---

## 📊 Summary: Server Tier Matrix

| Tier | Workload Capacity | Recommended Cloud VPS | CPU / vCPU | RAM | Storage (SSD/NVMe) | GPU Acceleration | Est. Monthly Cost |
|---|---|---|---|---|---|---|---|
| **Tier 1: Starter / Dev** | 1 - 50 videos / day | **Hetzner CX22 / DigitalOcean** | 2 vCPU | 4 GB RAM | 40 GB NVMe | Optional (CPU Render) | **$5 - $12 / mo** |
| **Tier 2: Agency Pro** | 50 - 500 videos / day | **Hetzner CPX31 / AWS c6i.2xlarge** | 4 - 8 vCPU | 16 GB RAM | 160 GB NVMe | Optional / T4 GPU | **$25 - $60 / mo** |
| **Tier 3: SaaS Cluster** | 500 - 5,000+ videos / day | **RunPod / AWS G4dn / Dedicated** | 16+ vCPU | 32 - 64 GB RAM | 500 GB NVMe | NVIDIA RTX 3090 / T4 / A10G | **$80 - $200 / mo** |

---

## 🛠️ Detailed Server Configurations

### 🟢 1. Tier 1: Minimum Starter Server (Best for Personal / Testing)
- **Target:** 1 to 50 automated vertical videos per day.
- **Provider Recommendation:** Hetzner Cloud (CX22 / CPX21), DigitalOcean Droplet ($12/mo), Linode / Akamai.
- **CPU:** 2 vCPU (Intel Xeon or AMD EPYC)
- **RAM:** 4 GB DDR4 (8 GB Swap space recommended)
- **Storage:** 40 GB SSD / NVMe (for video caching and temporary audio waveforms)
- **Bandwidth:** 1 Gbps (1 TB/month traffic)
- **OS:** Ubuntu 22.04 LTS / 24.04 LTS (x86_64) or Windows Server 2022

---

### 🟡 2. Tier 2: Recommended Agency Production Server (Best Balance)
- **Target:** 50 to 500 multi-scene storytelling videos, podcast clipping, and multi-language dubbing.
- **Provider Recommendation:** Hetzner Cloud (CPX31), AWS EC2 (`t3.xlarge` or `c6i.xlarge`), Vultr High Frequency.
- **CPU:** 4 to 8 Cores (AMD EPYC or Intel Core 13th Gen)
- **RAM:** 16 GB DDR4/DDR5
- **Storage:** 160 GB NVMe SSD
- **GPU:** Optional. Fast CPU FFmpeg encoding (`libx264 -preset veryfast`)
- **OS:** Ubuntu 22.04 LTS

---

### 🔴 3. Tier 3: Enterprise SaaS Multi-Tenant Cloud (High Speed Video Rendering)
- **Target:** 500 to 5,000+ videos daily for 100+ concurrent agency tenants.
- **Provider Recommendation:** AWS EC2 (`g4dn.xlarge`), RunPod Serverless GPU, Hetzner Dedicated Server (AX52/EX101).
- **CPU:** 16 vCPU (AMD Ryzen 9 or AMD EPYC 7003)
- **RAM:** 32 GB to 64 GB RAM
- **GPU:** NVIDIA GPU with NVENC hardware encoder (NVIDIA T4, RTX 3080/3090, or A10G)
- **Storage:** 500 GB NVMe Gen4 SSD (Read/Write > 5,000 MB/s)
- **OS:** Ubuntu 22.04 LTS with NVIDIA CUDA 12.2 Drivers

---

## 📦 Required Software & System Dependencies

To run the complete suite on any Linux / Windows VPS, install:

### 1. Core Runtimes:
- **Node.js:** v18.18.0 or v20.x LTS (`node -v`)
- **Python:** v3.10 or v3.11 (`python3 -v`)
- **FFmpeg:** v6.0+ with `libx264` and `aac` support (`ffmpeg -version`)

### 2. Databases & Cache:
- **Persistent File DB:** Included out-of-the-box (`database/autoviral_db.json`)
- **PostgreSQL (Optional for Multi-Tenant Scaling):** PostgreSQL 15+
- **Redis (Optional for BullMQ job queue):** Redis 7+

---

## 🚀 Quick Linux VPS Setup Script (1-Click Run)

Run these commands on a fresh Ubuntu 22.04 LTS VPS:

```bash
# 1. Update package manager
sudo apt update && sudo apt upgrade -y

# 2. Install FFmpeg, Git, Curl & Python3
sudo apt install -y git curl ffmpeg python3 python3-pip python3-venv build-essential

# 3. Install Node.js 20 LTS
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# 4. Clone Repository
git clone https://github.com/premranjanpro/ai-auto-viral-studio.git
cd ai-auto-viral-studio

# 5. Setup Python AI Engine
cd python-core
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cd ..

# 6. Start Studio Dev / Production Server
node dev-server/server.js
```

---

## 🌐 Port Mappings

| Service | Port | Description |
|---|---|---|
| **Web Dashboard & API** | `4000` | Full Studio SPA + REST API + Database |
| **Python AI Engine (FastAPI)** | `8000` | Whisper Clipper, Dubbing, SFX, Cutout |
| **PostgreSQL (Optional)** | `5432` | Production Relational DB |
| **Redis (Optional)** | `6379` | Queue worker cache |
