<p align="center">
  <img src="./frontend/app/icon.svg" width="68" height="68" alt="FireClip logo" />
</p>

<h1 align="center">FireClip</h1>

<p align="center">
  <strong>Clip every moment with AI and precision.</strong><br />
  Self-hosted live stream &amp; video clipping, editing, rendering, and publishing.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-111111?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white" alt="FastAPI" />
  <img src="https://img.shields.io/badge/Python-3.12-3776AB?style=flat-square&logo=python&logoColor=white" alt="Python 3.12" />
  <img src="https://img.shields.io/badge/license-AGPL--3.0-F26E24?style=flat-square" alt="License AGPL-3.0" />
</p>

---

## Screenshots

| Homepage Hero | Flame-Wave Footer |
| --- | --- |
| ![FireClip Homepage Hero](./docs/screenshots/homepage-hero.png) | ![FireClip Flame-Wave Footer](./docs/screenshots/homepage-footer.png) |

| Split-Screen Sign In | Pricing Plans |
| --- | --- |
| ![FireClip Login Page](./docs/screenshots/login.png) | ![FireClip Pricing Page](./docs/screenshots/pricing.png) |

---

## Features

- **Unified Add Video (`/upload`):** Upload local files (MP4, MOV, MKV, WebM, audio) or import public YouTube, Twitch, and Kick links in one clean tabbed page.
- **Live Stream Clipping (`/live`, `/streamers`):** Monitor public Twitch, Kick, and YouTube channels and capture highlights while live.
- **Auditable Virality Scoring (`/clips`):** Every candidate moment carries a `0–100` score and a plain-English explanation.
- **11 Ready-Made Brand Kits & Caption Styles (`/brand-kits`):** `Bounce`, `Hype`, `Clean`, `Box`, `Fill`, `One word`, `Minimal`, `Full screen`, `Podcast split`, `Stand-up`, and `Cam on top`, with real vertical preview stills, English/translation/Hinglish support, and custom kit creation.
- **FFmpeg Rendering Layouts:** Supports `fit`, `fill`, `facecam`, `gameplay`, `cam_on_top`, and `podcast_split` (50/50 vertical stack with divider).
- **Timeline Clip Editor & Exports:** Trim, adjust framing, rewrite hooks, and re-render watermark-free 1080p MP4s for free.
- **Auto Post & Scheduler (`/publish`, `/schedule`, `/accounts`):** Connect YouTube, Instagram, and TikTok via your own OAuth apps with spaced daily limits.
- **Campaign Automation (`/campaigns`):** Attach logos, watermarks, mentions, and `#ad` tags per streamer workspace.
- **6 Free Creator Tools (`/tools`):** Earnings calculator, credits calculator, hashtag generator, hook generator, best time to post, and title checker, with no sign-in required.
- **Guides, Compare, FAQ & Changelog:** Full public resource pages built in (`/guides`, `/guides/[slug]`, `/compare`, `/faq`, `/changelog`).

---

## Quick Start

### Option 1: Docker Compose

```bash
cp .env.example .env
python -c "import secrets; print(secrets.token_urlsafe(48))"   # paste into JWT_SECRET
docker compose up --build -d
```

### Option 2: Local Development (without Docker)

Requires **Python 3.10–3.12**, **Node 20+**, and **FFmpeg / ffprobe** on `PATH` (Windows: `winget install Gyan.FFmpeg`).

```bash
cd backend && python -m venv .venv && ./.venv/Scripts/pip install -r requirements.txt
cd ../frontend && npm install
cd .. && cp .env.example .env
node scripts/dev.mjs
```

| Service | URL |
| --- | --- |
| Web app | http://localhost:3000 |
| API | http://127.0.0.1:8000 |
| OpenAPI docs | http://127.0.0.1:8000/docs |

---

## Demo Mode (One-Click Showcase Login)

To let visitors explore FireClip instantly with pre-filled credentials on `/login` and `/register`, enable demo mode in `.env`:

```ini
DEMO_MODE=true
DEMO_EMAIL=demo@fireclip.app
DEMO_PASSWORD=DemoClip2026!
DEMO_NAME=Demo Creator
```

When `DEMO_MODE=true`:
1. The backend automatically creates the demo account and **FireClip Demo** workspace on startup.
2. `/login` and `/register` fetch `GET /api/auth/demo` and automatically fill in the email and password so visitors just click **Sign in**.
3. When `DEMO_MODE=false` (default), `GET /api/auth/demo` returns empty credentials and nothing is auto-filled.

---

## Honesty by Design

If FFmpeg, a speech model, an AI API key, SMTP, or a platform OAuth credential is missing, FireClip reports the real state and error rather than fabricating clips, uploads, or deliveries.

---

## License

Licensed under the **GNU Affero General Public License v3.0 (AGPL-3.0)**. See [LICENSE](./LICENSE) for the full verbatim text.
