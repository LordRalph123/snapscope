export type SupportPhase = "standard-support" | "esm-only" | "end-of-life";
export type Confinement = "strict" | "classic" | "devmode";
export type ChannelRisk = "stable" | "candidate" | "beta" | "edge";
export type Architecture = "amd64" | "arm64" | "s390x" | "ppc64el";

export interface UbuntuRelease {
  version: string;
  codename: string;
  lts: boolean;
  kernel: string;
  release_date: string;
  standard_support_until: string;
  esm_until: string;
  support_phase: SupportPhase;
  days_until_standard_eol: number;
}

export interface SnapChannelInfo {
  track: string;
  risk: ChannelRisk;
  version: string;
  revision: number;
  size_mb: number;
  released_at: string;
}

export interface SnapPackage {
  slug: string;
  name: string;
  publisher: string;
  verified_publisher: boolean;
  summary: string;
  description: string;
  category: string;
  confinement: Confinement;
  base: string;
  license: string;
  architectures: Architecture[];
  channels: SnapChannelInfo[];
  install_command: string;
}

export interface EcosystemOverview {
  total_releases: number;
  active_lts_count: number;
  total_packages: number;
  strict_confinement_count: number;
  verified_publisher_count: number;
  releases: UbuntuRelease[];
  packages: SnapPackage[];
}
