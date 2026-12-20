# SnapScope

An open-source **Ubuntu Release Lifecycle & Snap Package Explorer** built with **React**, **TypeScript**, **Python (FastAPI)**, and **Vanilla Framework-inspired accessible design tokens**.

SnapScope helps Ubuntu developers and operators track LTS Standard Support vs. Expanded Security Maintenance (ESM) timelines and inspect Snap packages by confinement model (`strict` vs `classic`), architecture (`amd64`, `arm64`, `s390x`, `ppc64el`), release track/risk channels, and copyable install commands.

## Key Features

- **Ubuntu LTS Lifecycle Tracker** — Computes Standard Support (5-year) and ESM (10-year) phases dynamically for Ubuntu LTS releases (`26.04 LTS`, `24.04 LTS Noble Numbat`, `22.04 LTS Jammy Jellyfish`, `20.04 LTS Focal Fossa`).
- **Snap Package Explorer** — Inspect Canonical and community Snaps (`lxd`, `multipass`, `microk8s`, `snapcraft`, `juju`, `firefox`) with confinement badges, verified publisher indicators, multi-architecture chips, and one-click install command copy.
- **Clean REST API (FastAPI + Pydantic v2)** — Typed `/api/v1` endpoints with query filtering (`confinement`, `architecture`, `category`, `q`) and auto-generated OpenAPI documentation at `/docs`.
- **Accessibility-First UI (WCAG 2.1 AA)** — Semantic `<table>` with `<caption>` and `<th scope="col">`, skip-to-content link, `aria-live="polite"` clipboard announcements, non-color-only badges, and automated `axe-core` tests in CI.

## Quickstart

### 1. Run the FastAPI Backend
```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

### 2. Run the React + TypeScript Frontend
```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

## Testing

```bash
# Backend
cd backend && source .venv/bin/activate && pytest -v

# Frontend
cd frontend && npm run typecheck && npm test && npm run build
```

## License

MIT — see [LICENSE](./LICENSE).
