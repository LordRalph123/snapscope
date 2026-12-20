from __future__ import annotations

from typing import List, Literal
from pydantic import BaseModel

SupportPhase = Literal["standard-support", "esm-only", "end-of-life"]
Confinement = Literal["strict", "classic", "devmode"]
ChannelRisk = Literal["stable", "candidate", "beta", "edge"]
Architecture = Literal["amd64", "arm64", "s390x", "ppc64el"]


class UbuntuRelease(BaseModel):
    version: str
    codename: str
    lts: bool
    kernel: str
    release_date: str
    standard_support_until: str
    esm_until: str
    support_phase: SupportPhase
    days_until_standard_eol: int


class SnapChannelInfo(BaseModel):
    track: str
    risk: ChannelRisk
    version: str
    revision: int
    size_mb: float
    released_at: str


class SnapPackage(BaseModel):
    slug: str
    name: str
    publisher: str
    verified_publisher: bool
    summary: str
    description: str
    category: str
    confinement: Confinement
    base: str
    license: str
    architectures: List[Architecture]
    channels: List[SnapChannelInfo]
    install_command: str


class EcosystemOverview(BaseModel):
    total_releases: int
    active_lts_count: int
    total_packages: int
    strict_confinement_count: int
    verified_publisher_count: int
    releases: List[UbuntuRelease]
    packages: List[SnapPackage]
