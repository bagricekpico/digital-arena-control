# Digital Arena Control – Personal Media Server

A minimal, production-minded media server for streaming your private video collection. The stack combines a Node.js + Express backend, SQLite database, on-demand ffmpeg transcoding, and a modern Vite + React frontend powered by hls.js playback. Everything is designed to run on your own machine with Docker support out of the box.

## Features

- 🔎 **Smart library scanner** – Indexes video files from a configurable media folder and stores metadata (filename, duration, size, thumbnail).
- 🧠 **On-demand HLS** – Generates adaptive HLS manifests and segments on the first play, caching them for future requests.
- 🖼️ **Automatic thumbnails** – Uses ffmpeg to snapshot artwork when missing.
- 🔐 **Local-only auth** – Single admin account stored in SQLite with session cookies/JWT.
- 🔍 **Search & filtering** – Quickly locate videos by filename and duration range.
- 📺 **Responsive UI** – Animated cards, real-time transcode status, and a full-screen player using hls.js.
- 📦 **Container ready** – Backend + frontend Dockerfiles plus a docker-compose stack with persistent media/cache volumes.

## Project structure

```
.
├── backend/              # Express API, ffmpeg helpers, SQLite access, CLI
│   ├── src/
│   ├── Dockerfile
│   └── .env.example
├── src/                  # React frontend source (Vite + Tailwind)
├── frontend.Dockerfile   # Production frontend image (nginx)
├── docker-compose.yml    # Orchestrates backend + frontend containers
├── .dockerignore
└── README.md
```

## Prerequisites

- Node.js 18+ and npm (or run everything via Docker)
- ffmpeg & ffprobe available on your PATH
- Docker + docker-compose (optional, for containerized runs)

## Configuration

All backend settings live in `backend/.env.example`. Copy it to `backend/.env` and adjust for your environment.

```bash
cp backend/.env.example backend/.env
```

Key settings:

| Variable | Description |
| --- | --- |
| `MEDIA_ROOT` | Absolute path on the host where your video files live. |
| `CACHE_ROOT` | Folder for generated HLS playlists/segments and thumbnails. |
| `SQLITE_PATH` | Location of the SQLite database file. |
| `ACCESS_TOKEN` | Secret used to sign JWT access tokens (keep private). |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | Credentials for the single admin account. |
| `PORT` | Backend HTTP port (defaults to 4000). |
| `BIND_HOST` | Interface to bind the API (use `127.0.0.1` locally, `0.0.0.0` for Docker). |

Frontend requests the backend at `VITE_API_BASE_URL` (defaults to `http://localhost:4000`). Override via `.env` or Docker build args if needed.

## Running locally (without Docker)

Install dependencies for both backend and frontend, run migrations, and start the dev servers.

```bash
# Backend setup
yarn --cwd backend install    # or npm install --prefix backend
npm --prefix backend run migrate
npm --prefix backend run dev

# Frontend setup (in another terminal)
npm install
npm run dev
```

Open <http://localhost:5173>. The frontend proxies API requests to the backend defined by `VITE_API_BASE_URL`.

> ℹ️ The player loads `hls.js@1.5.8` from the jsDelivr CDN at runtime so you do not need to install the package locally.

### Library management CLI

Run through the backend package scripts:

```bash
# Scan new media and update thumbnails
npm --prefix backend run cli -- scan

# Drop existing metadata and rebuild from scratch
npm --prefix backend run cli -- reindex

# Clear generated HLS playlists/segments
npm --prefix backend run cli -- clear-cache
```

## Running with Docker

```bash
cp backend/.env.example backend/.env  # ensure configuration exists

# Build and start both services
docker compose up --build
```

Services:

- **backend** – Express API + ffmpeg helpers exposed on `localhost:4000`.
- **frontend** – Static React build served by nginx on `localhost:5173`.

Volumes:

- `media-library` – Mount this to your host media directory in production.
- `cache-store` – Persist transcoded segments and thumbnails.
- `backend-data` – Stores the SQLite database file.

To point at an existing media folder on the host, edit `docker-compose.yml` and bind mount the directory (e.g. `- ./movies:/media`).

## ffmpeg reference commands

The server wraps these commands internally. Use them as a reference when troubleshooting or customizing:

```bash
# Generate HLS (run inside backend container)
ffmpeg -y -i <input> -preset fast -g 48 -sc_threshold 0 \
  -map 0:v:0 -map 0:a:0? -c:v libx264 -c:a aac -b:a 128k \
  -hls_time 6 -hls_playlist_type vod \
  -hls_segment_filename "segment-%03d.ts" index.m3u8

# Create a thumbnail 2 seconds into the file
ffmpeg -ss 00:00:02 -i <input> -frames:v 1 -vf scale=320:-1 thumbnail.jpg
```

## Security notes

- The backend binds to `0.0.0.0` inside containers; when running bare-metal set `BIND_HOST=127.0.0.1` and keep it behind your LAN unless you add HTTPS, authentication hardening, and DRM/licensing if required.
- Always set a strong `ACCESS_TOKEN`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` before going live.
- The stack is designed for personal, local usage. Do not expose it to the public internet without additional security layers.

## Extensibility ideas

- Add multi-user support with per-user watchlists.
- Track play history and resume progress.
- Introduce background jobs for proactive transcoding.
- Support hardware-accelerated ffmpeg profiles.

Enjoy your private streaming setup! 🎬
