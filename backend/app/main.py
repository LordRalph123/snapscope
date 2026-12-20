from __future__ import annotations

from typing import Dict, List, Optional

from fastapi import FastAPI, HTTPException, Query, status
from fastapi.middleware.cors import CORSMiddleware

from app import catalog
from app.schemas import (
    Architecture,
    Confinement,
    EcosystemOverview,
    SnapPackage,
    UbuntuRelease,
)

app = FastAPI(
    title="SnapScope API",
    version="1.0.0",
    description="Open-source Ubuntu Release Lifecycle and Snap Package Explorer REST API.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:4173",
    ],
    allow_credentials=False,
    allow_methods=["GET", "OPTIONS"],
    allow_headers=["Accept", "Content-Type"],
)


@app.get("/api/v1/health", tags=["Health"])
def health_check() -> Dict[str, str]:
    return {"status": "ok", "service": "snapscope", "version": app.version}


@app.get("/api/v1/overview", response_model=EcosystemOverview, tags=["Overview"])
def get_overview() -> EcosystemOverview:
    return catalog.get_overview()


@app.get("/api/v1/releases", response_model=List[UbuntuRelease], tags=["Ubuntu Releases"])
def list_releases(lts_only: bool = Query(default=False)) -> List[UbuntuRelease]:
    return catalog.get_releases(lts_only=lts_only)


@app.get("/api/v1/packages", response_model=List[SnapPackage], tags=["Snap Packages"])
def list_packages(
    confinement: Optional[Confinement] = Query(default=None),
    architecture: Optional[Architecture] = Query(default=None),
    category: Optional[str] = Query(default=None),
    q: Optional[str] = Query(default=None, max_length=80),
) -> List[SnapPackage]:
    return catalog.get_packages(
        confinement=confinement,
        architecture=architecture,
        category=category,
        q=q,
    )


@app.get("/api/v1/packages/{slug}", response_model=SnapPackage, tags=["Snap Packages"])
def get_package(slug: str) -> SnapPackage:
    pkg = catalog.get_package_by_slug(slug)
    if pkg is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Snap package '{slug}' not found",
        )
    return pkg
