from __future__ import annotations

from datetime import date
from typing import List, Optional

from app.schemas import (
    Architecture,
    Confinement,
    EcosystemOverview,
    SnapChannelInfo,
    SnapPackage,
    SupportPhase,
    UbuntuRelease,
)

_RAW_RELEASES = [
    {
        "version": "26.04 LTS",
        "codename": "Resolute Raccoon",
        "lts": True,
        "kernel": "6.14",
        "release_date": "2026-04-23",
        "standard_support_until": "2031-04-30",
        "esm_until": "2036-04-30",
    },
    {
        "version": "24.04 LTS",
        "codename": "Noble Numbat",
        "lts": True,
        "kernel": "6.8",
        "release_date": "2024-04-25",
        "standard_support_until": "2029-05-31",
        "esm_until": "2034-04-25",
    },
    {
        "version": "22.04 LTS",
        "codename": "Jammy Jellyfish",
        "lts": True,
        "kernel": "5.15",
        "release_date": "2022-04-21",
        "standard_support_until": "2027-06-01",
        "esm_until": "2032-04-21",
    },
    {
        "version": "20.04 LTS",
        "codename": "Focal Fossa",
        "lts": True,
        "kernel": "5.4",
        "release_date": "2020-04-23",
        "standard_support_until": "2025-05-31",
        "esm_until": "2030-04-23",
    },
]

_PACKAGES: List[SnapPackage] = [
    SnapPackage(
        slug="lxd",
        name="LXD",
        publisher="Canonical",
        verified_publisher=True,
        summary="Next-generation system container and virtual machine manager.",
        description="Manage Linux system containers and VMs at scale with image-based workflows, clustering, and REST APIs.",
        category="Infrastructure",
        confinement="strict",
        base="core24",
        license="Apache-2.0",
        architectures=["amd64", "arm64", "s390x", "ppc64el"],
        channels=[
            SnapChannelInfo(track="5.21", risk="stable", version="5.21.3", revision=31333, size_mb=178.4, released_at="2026-10-14"),
            SnapChannelInfo(track="latest", risk="edge", version="6.3-dev", revision=31902, size_mb=184.1, released_at="2026-12-12"),
        ],
        install_command="sudo snap install lxd --channel=5.21/stable",
    ),
    SnapPackage(
        slug="multipass",
        name="Multipass",
        publisher="Canonical",
        verified_publisher=True,
        summary="Instant Ubuntu VMs on Linux, macOS, and Windows.",
        description="Launch clean Ubuntu instances in seconds with cloud-init support for local development and CI testing.",
        category="Developer Tools",
        confinement="classic",
        base="core24",
        license="GPL-3.0",
        architectures=["amd64", "arm64"],
        channels=[
            SnapChannelInfo(track="latest", risk="stable", version="1.15.1", revision=14120, size_mb=210.2, released_at="2026-11-02"),
            SnapChannelInfo(track="latest", risk="beta", version="1.16.0-rc1", revision=14285, size_mb=214.0, released_at="2026-12-08"),
        ],
        install_command="sudo snap install multipass",
    ),
    SnapPackage(
        slug="microk8s",
        name="MicroK8s",
        publisher="Canonical",
        verified_publisher=True,
        summary="Zero-ops, pure-upstream Kubernetes for workstations and edge.",
        description="Lightweight CNCF-certified Kubernetes distribution with single-command clustering and addons.",
        category="Cloud Native",
        confinement="classic",
        base="core24",
        license="Apache-2.0",
        architectures=["amd64", "arm64", "s390x"],
        channels=[
            SnapChannelInfo(track="1.32", risk="stable", version="1.32.2", revision=7620, size_mb=242.5, released_at="2026-11-18"),
            SnapChannelInfo(track="1.33", risk="candidate", version="1.33.0-rc2", revision=7715, size_mb=246.8, released_at="2026-12-15"),
        ],
        install_command="sudo snap install microk8s --classic --channel=1.32/stable",
    ),
    SnapPackage(
        slug="snapcraft",
        name="Snapcraft",
        publisher="Canonical",
        verified_publisher=True,
        summary="Package any app for every Linux desktop, server, cloud, or IoT device.",
        description="Build, sign, and publish confined Snap packages with declarative snapcraft.yaml recipes.",
        category="Developer Tools",
        confinement="classic",
        base="core24",
        license="GPL-3.0",
        architectures=["amd64", "arm64", "ppc64el", "s390x"],
        channels=[
            SnapChannelInfo(track="8.x", risk="stable", version="8.7.2", revision=13440, size_mb=118.6, released_at="2026-11-28"),
            SnapChannelInfo(track="8.x", risk="edge", version="8.8.0.dev4", revision=13519, size_mb=119.3, released_at="2026-12-18"),
        ],
        install_command="sudo snap install snapcraft --classic",
    ),
    SnapPackage(
        slug="juju",
        name="Juju",
        publisher="Canonical",
        verified_publisher=True,
        summary="Model-driven operations engine for Kubernetes and bare-metal workloads.",
        description="Deploy, integrate, and manage lifecycle operations across hybrid clouds using Charmed Operators.",
        category="Infrastructure",
        confinement="strict",
        base="core24",
        license="AGPL-3.0",
        architectures=["amd64", "arm64", "s390x", "ppc64el"],
        channels=[
            SnapChannelInfo(track="3.6", risk="stable", version="3.6.3", revision=29610, size_mb=132.4, released_at="2026-11-10"),
            SnapChannelInfo(track="3.6", risk="beta", version="3.6.4-beta1", revision=29740, size_mb=133.0, released_at="2026-12-11"),
        ],
        install_command="sudo snap install juju --channel=3.6/stable",
    ),
    SnapPackage(
        slug="firefox",
        name="Firefox",
        publisher="Mozilla",
        verified_publisher=True,
        summary="Fast, private, and open-source web browser packaged as a strict Snap.",
        description="Default web browser on Ubuntu Desktop with hardware acceleration and strict AppArmor sandboxing.",
        category="Desktop",
        confinement="strict",
        base="core24",
        license="MPL-2.0",
        architectures=["amd64", "arm64"],
        channels=[
            SnapChannelInfo(track="latest", risk="stable", version="135.0.1", revision=5840, size_mb=274.2, released_at="2026-12-09"),
            SnapChannelInfo(track="esr", risk="stable", version="128.7.0esr", revision=5791, size_mb=268.0, released_at="2026-12-04"),
        ],
        install_command="sudo snap install firefox",
    ),
]


def _compute_support_phase(standard_eol: date, esm_eol: date, today: date) -> SupportPhase:
    if today <= standard_eol:
        return "standard-support"
    if today <= esm_eol:
        return "esm-only"
    return "end-of-life"


def get_releases(lts_only: bool = False, reference_date: Optional[date] = None) -> List[UbuntuRelease]:
    today = reference_date or date.today()
    releases: List[UbuntuRelease] = []
    for item in _RAW_RELEASES:
        if lts_only and not item["lts"]:
            continue
        std_eol = date.fromisoformat(str(item["standard_support_until"]))
        esm_eol = date.fromisoformat(str(item["esm_until"]))
        phase = _compute_support_phase(std_eol, esm_eol, today)
        days_remaining = max(0, (std_eol - today).days)
        releases.append(
            UbuntuRelease(
                version=str(item["version"]),
                codename=str(item["codename"]),
                lts=bool(item["lts"]),
                kernel=str(item["kernel"]),
                release_date=str(item["release_date"]),
                standard_support_until=str(item["standard_support_until"]),
                esm_until=str(item["esm_until"]),
                support_phase=phase,
                days_until_standard_eol=days_remaining,
            )
        )
    return releases


def get_packages(
    confinement: Optional[Confinement] = None,
    architecture: Optional[Architecture] = None,
    category: Optional[str] = None,
    q: Optional[str] = None,
) -> List[SnapPackage]:
    results = _PACKAGES
    if confinement:
        results = [pkg for pkg in results if pkg.confinement == confinement]
    if architecture:
        results = [pkg for pkg in results if architecture in pkg.architectures]
    if category:
        results = [pkg for pkg in results if pkg.category.lower() == category.lower()]
    if q:
        needle = q.strip().lower()
        results = [
            pkg
            for pkg in results
            if needle in pkg.name.lower()
            or needle in pkg.summary.lower()
            or needle in pkg.publisher.lower()
            or needle in pkg.category.lower()
        ]
    return results


def get_package_by_slug(slug: str) -> Optional[SnapPackage]:
    for pkg in _PACKAGES:
        if pkg.slug == slug:
            return pkg
    return None


def get_overview(reference_date: Optional[date] = None) -> EcosystemOverview:
    releases = get_releases(reference_date=reference_date)
    packages = get_packages()
    return EcosystemOverview(
        total_releases=len(releases),
        active_lts_count=sum(
            1 for r in releases if r.lts and r.support_phase == "standard-support"
        ),
        total_packages=len(packages),
        strict_confinement_count=sum(1 for p in packages if p.confinement == "strict"),
        verified_publisher_count=sum(1 for p in packages if p.verified_publisher),
        releases=releases,
        packages=packages,
    )
