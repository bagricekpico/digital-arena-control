# Digital Arena Media Server

A minimal, production-minded personal media server that scans a local folder, generates HLS streams on demand with FFmpeg, and serves a modern React interface for browsing and watching your library.

## Features

- 🔎 **Library indexing** – Recursively scan a configured folder, probe metadata with `ffprobe`, and store it in SQLite.
- 🖼️ **Automatic artwork** – Generate thumbnails the first time a file is seen and cache them for reuse.
- 📺 **On-demand HLS** – Transcode and segment videos into HLS the first time you press play, then stream cached segments.
- 🔐 **Local authentication** – Single admin user stored in SQLite with PBKDF2 hashing and JWT cookies.
- 🔍 **Search & filtering** – Filter by filename and duration, view responsive cards with progress state.
- 🧰 **CLI helpers** – Scan, reindex, and clear the cache directly from the command line.
- 📦 **Docker ready** – Separate backend and frontend containers with persisted volumes for media and cache.
- 📝 **Documented** – Comments throughout the codebase plus FFmpeg command templates for manual workflows.
- 🎞️ **Video aware** – Indexes common containers out of the box (`mp4`, `mkv`, `mov`, `avi`, `wmv`, `flv`, `webm`, `m4v`).

## Architecture Overview

| Layer      | Tech                                                                 |
|------------|----------------------------------------------------------------------|
| Backend    | Node.js 18+, Express, SQLite (`better-sqlite3`), JWT auth, FFmpeg    |
| Frontend   | React (Vite), React Query, Tailwind, runtime `hls.js` loader         |
| Media      | Local folder defined in `.env`, on-demand HLS output cached to disk  |
| Container  | `Dockerfile` for backend and frontend, `docker-compose.yml` for dev  |

The backend binds to `127.0.0.1` by default and should not be exposed to the internet without adding hardened auth, TLS, and licensing/DRM that matches your jurisdiction.

## Prerequisites

- Node.js 18+
- npm 9+
- FFmpeg 6+ with `ffmpeg` and `ffprobe` available on your PATH
- Docker + docker-compose (optional, for containerized runs)
- Outbound internet access for the frontend if you rely on the default CDN-delivered `hls.js` bundle (or drop a local copy in `public/vendor` and update `src/lib/hls.ts`).

## Getting Started (bare metal)

1. **Clone and install dependencies**

   ```bash
   git clone <repo-url>
   cd digital-arena-control
   cp .env.example .env

   # Install frontend dependencies
   npm install

   # Install backend dependencies
   cd backend
   npm install
   cd ..
   ```

2. **Configure the environment**

   Update `.env` to point at the folder holding your media files and choose secure credentials:

   ```env
   ACCESS_TOKEN_SECRET=replace-this
   ACCESS_TOKEN_EXPIRES=12h # supports ms, s, m, h, d suffixes
   MEDIA_LIBRARY_PATH=/absolute/path/to/videos
   CACHE_PATH=/absolute/path/to/cache
   ADMIN_USER=myuser
   ADMIN_PASSWORD=my-strong-password
   CLIENT_ORIGIN=http://localhost:5173
   ```

   For the frontend build, set `VITE_API_ORIGIN` (defaults to the local backend) if you serve the UI from a different origin.

3. **Run the backend**

   ```bash
   cd backend
   npm run dev
   ```

   The server starts on `http://127.0.0.1:4000` and immediately scans the media folder.

4. **Run the frontend**

   ```bash
   cd ..
   npm run dev
   ```

   Visit `http://localhost:5173`, log in with the admin credentials you configured, and start streaming.

## CLI Utilities

Run these inside `backend/` (or via the root helpers `npm run backend:scan` etc.):

- `npm run scan` – Perform a fresh scan of the media directory.
- `npm run reindex` – Alias for `scan`, useful for scripts.
- `npm run clear-cache` – Delete generated HLS segments and thumbnails.

## FFmpeg Reference

The backend wraps FFmpeg/FFprobe, but you can reproduce the behaviour manually for troubleshooting:

```bash
# Probe media details
ffprobe -v quiet -print_format json -show_format -show_streams "movie.mkv"

# Generate a thumbnail
ffmpeg -y -i "movie.mkv" -ss 00:00:02 -vframes 1 -vf scale=320:-1 thumb.jpg

# Produce an HLS playlist with 6s segments
ffmpeg -y -i "movie.mkv" \
  -codec:v libx264 -preset veryfast \
  -codec:a aac -b:a 128k \
  -hls_time 6 -hls_playlist_type vod \
  -hls_segment_filename "cache/segment_%03d.ts" \
  cache/index.m3u8
```

## Docker Workflow

```bash
docker compose up --build
```

This launches:

- **backend** – Express API with volumes for `/data/media`, `/data/cache`, and `/data/db`. The image bundles FFmpeg so transcoding works out of the box.
- **frontend** – Nginx serving the Vite build (proxied to the backend).

Set environment overrides when invoking compose, for example:

```bash
ACCESS_TOKEN_SECRET=$(openssl rand -hex 32) \
ADMIN_PASSWORD='another-secret' \
docker compose up --build
```

Persistent volumes:

- `media` – Your actual video files (mount or replace with a host bind).
- `cache` – Generated HLS segments & thumbnails.
- `db` – SQLite database storing metadata and user credentials.

Bind-mount `media` to a host folder if you want to stream an existing library, e.g. `media:/data/media:rw` → `./my-videos` in your compose override.

## Security Notes

- The backend binds to `127.0.0.1` by default. Only expose it through a trusted reverse proxy.
- Always set a long random `ACCESS_TOKEN_SECRET` and strong `ADMIN_PASSWORD` before exposing anything.
- No DRM is provided. Streaming copyrighted material without rights is illegal in many regions.
- HLS playlists are cached as plain files on disk; secure the cache volume if you handle sensitive content.

## Project Structure

```
backend/
  src/
    app.js            # Express app + bootstrapping
    server.js         # HTTP server entry point
    config.js         # Environment/config loader
    db/               # SQLite setup and migrations
    services/         # Media and auth services
    controllers/      # Route handlers
    routes/           # API routers
    utils/ffmpeg.js   # Thin FFmpeg/FFprobe wrapper
  Dockerfile          # Production-ready backend image
frontend.Dockerfile    # Builds the React client with Vite
src/
  pages/              # Login, Library, Player, NotFound
  context/AuthContext # JWT + cookie auth client
  lib/api.ts          # Fetch helper with credentials
  lib/hls.ts          # Runtime loader for hls.js from CDN
```

## Extending

- Add websockets for real-time transcoding progress.
- Swap SQLite for Postgres if you need multi-user support.
- Expand metadata parsing (actors, codecs, subtitles) via FFprobe.
- Integrate a job queue to pre-transcode frequently watched files.

Enjoy building on top of this lightweight foundation!
