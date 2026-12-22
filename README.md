# Sari-Sari Store Utang Tracker API

**Tools:** GitHub Actions (CI/CD), Docker + GitHub Container Registry (artifact), Render (deployment).

## Endpoints
| Method | Path | Body |
|---|---|---|
| GET | /health | |
| GET / POST | /api/utang | POST: `{"customer":"Ana","amount":100}` |
| GET / DELETE | /api/utang/:id | |
| PUT | /api/utang/:id/pay | `{"amount":30}` |

Data is kept in memory and resets on restart.

## Run locally
    npm ci
    npm test
    npm start      # http://localhost:3000/health

## What the pipeline does
Push → install → build check → unit and integration tests → build Docker image.
On `main` only: push image to GHCR → deploy to Render → health check confirms the new commit is live.

## Trigger manually
GitHub repo → Actions → CI/CD → Run workflow → choose `main`.

## One-time setup
1. Push this folder to a new GitHub repo (branch `main`). The first run fails at **Deploy**; this is expected.
2. GitHub profile → Packages → this package → Package settings → change visibility to **Public**.
3. Render → New → Web Service → **Existing Image** → `ghcr.io/<username>/<repo>:<commit SHA>` (lowercase; SHA is shown on the package page) → Free instance.
4. Render service → Settings → copy the **Deploy Hook**.
5. GitHub repo → Settings → Secrets and variables → Actions:
   - Secret `RENDER_DEPLOY_HOOK` = the hook URL
   - Variable `APP_URL` = your Render URL, no trailing slash
6. Actions → CI/CD → Run workflow.
