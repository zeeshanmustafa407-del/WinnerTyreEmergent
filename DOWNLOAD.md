# How to download / run this site locally

Three options, easiest first.

---

## Option 1 — "Save to GitHub" (recommended)

In the Emergent chat UI, use **Save to GitHub** (top-right menu). That pushes this whole
project to a repo on your account, then on your own machine:

```bash
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>
```

Then follow **Running it locally** below.

---

## Option 2 — Download as a ZIP

Ask in chat: *"download my code"* — the platform produces a ZIP of `/app`. Unzip it and
follow **Running it locally**.

---

## Option 3 — Just the design assets

If all you need are the files to hand a WordPress developer:

| What | Where |
|---|---|
| Your logo | `frontend/public/winner-logo-full.png` |
| Brand logos (8 SVGs) | `frontend/public/brands/` |
| Colour + type tokens | `frontend/src/index.css` (`:root` block) |
| Full implementation guide | the `/wp-guide` page, or `frontend/src/components/guide/` |
| Design blueprint (JSON) | `design_guidelines.json` |
| Spec + verified business facts | `memory/SPEC.md` |

---

## Running it locally

**Prerequisites:** Node.js 20+ (24 recommended), Python 3.11+, MongoDB running locally.

### 1. Backend (FastAPI, port 8001)

```bash
cd backend
python -m venv .venv && source .venv/bin/activate     # Windows: .venv\Scripts\activate
pip install -r requirements.txt
```

Create `backend/.env`:

```
MONGO_URL="mongodb://localhost:27017"
DB_NAME="app"
CORS_ORIGINS="*"
```

Seed the content and start the API:

```bash
python seed.py
uvicorn server:app --host 0.0.0.0 --port 8001 --reload
```

### 2. Frontend (Vite + React, port 3000)

In a second terminal:

```bash
cd frontend
yarn install        # or: npm install
yarn dev            # or: npm run dev
```

Open **http://localhost:3000**. Vite proxies `/api/*` to port 8001, so no frontend env
vars are needed.

### 3. Production build (static files)

```bash
cd frontend
yarn build          # outputs frontend/dist/
yarn preview        # serves the built bundle locally
```

`frontend/dist/` is a plain static bundle you can host anywhere (Netlify, Vercel, cPanel,
S3). Note the tyre-enquiry form needs the FastAPI backend running to store submissions —
without it the rest of the site still renders fine, but submitting shows the error state.

---

## Notes before going live

- **The `/wp-guide` page lists every missing credential** — SMTP for form emails, GA4 ID,
  authentic workshop photos, and official brand asset packs from each distributor.
- The current photography is licensed placeholder imagery, labelled as such on the site.
- `GET /api/enquiries` is an open demo listing — protect or remove it before any public launch.
