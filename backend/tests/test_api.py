from __future__ import annotations

from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_health_endpoint() -> None:
    res = client.get("/api/v1/health")
    assert res.status_code == 200
    assert res.json()["service"] == "snapscope"


def test_overview_and_releases() -> None:
    res = client.get("/api/v1/overview")
    assert res.status_code == 200
    data = res.json()
    assert data["total_releases"] >= 4
    assert data["total_packages"] >= 6
    assert any(r["codename"] == "Noble Numbat" for r in data["releases"])


def test_package_filters_confinement_architecture_and_search() -> None:
    strict_res = client.get("/api/v1/packages", params={"confinement": "strict"})
    assert strict_res.status_code == 200
    strict_pkgs = strict_res.json()
    assert len(strict_pkgs) >= 3
    assert all(p["confinement"] == "strict" for p in strict_pkgs)

    s390x_res = client.get("/api/v1/packages", params={"architecture": "s390x"})
    assert s390x_res.status_code == 200
    assert all("s390x" in p["architectures"] for p in s390x_res.json())

    search_res = client.get("/api/v1/packages", params={"q": "kubernetes"})
    assert search_res.status_code == 200
    assert any(p["slug"] == "microk8s" for p in search_res.json())


def test_get_package_by_slug_and_404() -> None:
    ok_res = client.get("/api/v1/packages/lxd")
    assert ok_res.status_code == 200
    assert ok_res.json()["name"] == "LXD"

    missing_res = client.get("/api/v1/packages/does-not-exist")
    assert missing_res.status_code == 404
