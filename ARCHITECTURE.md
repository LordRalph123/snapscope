# SnapScope Architecture

## System Overview

- **Backend (`backend/app/`)**:
  - `schemas.py` — Pydantic v2 models defining strict contracts for Ubuntu releases, Snap channels, confinement types, and architectures.
  - `catalog.py` — Domain logic calculating support phases (`standard-support`, `esm-only`, `end-of-life`) relative to the current date, plus multi-facet package filtering.
  - `main.py` — FastAPI REST endpoints under `/api/v1` with explicit HTTP status codes and CORS configuration.
- **Frontend (`frontend/src/`)**:
  - `styles.css` — Ubuntu / Vanilla Framework-inspired CSS custom properties (`#E95420` accent, `#262626` header, WCAG 2.1 AA foreground/background contrast).
  - `components/ReleaseTable.tsx` — Accessible data table with `<caption>` and column scopes.
  - `components/PackageCard.tsx` — Confinement/publisher badges, architecture chips, and clipboard copy with screen-reader announcements.
  - `App.tsx` — Memoized client-side filtering (`useMemo`) across confinement, CPU architecture, and text search.

## Extending to Live Snapcraft Store Data

`catalog.py` is structured behind clean repository-style functions (`get_releases`, `get_packages`, `get_package_by_slug`) so it can be backed by a cached HTTP client querying the public Snapcraft Store API (`https://api.snapcraft.io/v2/snaps/info/<snap>`) and `distro-info-data` without changing any route handlers or frontend code.
