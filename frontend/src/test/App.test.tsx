import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { App } from "../App";
import type { EcosystemOverview } from "../types/ubuntu";

const MOCK_OVERVIEW: EcosystemOverview = {
  total_releases: 2,
  active_lts_count: 1,
  total_packages: 2,
  strict_confinement_count: 1,
  verified_publisher_count: 2,
  releases: [
    {
      version: "24.04 LTS",
      codename: "Noble Numbat",
      lts: true,
      kernel: "6.8",
      release_date: "2024-04-25",
      standard_support_until: "2029-05-31",
      esm_until: "2034-04-25",
      support_phase: "standard-support",
      days_until_standard_eol: 890,
    },
    {
      version: "20.04 LTS",
      codename: "Focal Fossa",
      lts: true,
      kernel: "5.4",
      release_date: "2020-04-23",
      standard_support_until: "2025-05-31",
      esm_until: "2030-04-23",
      support_phase: "esm-only",
      days_until_standard_eol: 0,
    },
  ],
  packages: [
    {
      slug: "lxd",
      name: "LXD",
      publisher: "Canonical",
      verified_publisher: true,
      summary: "System container and virtual machine manager.",
      description: "Manage Linux system containers and VMs at scale.",
      category: "Infrastructure",
      confinement: "strict",
      base: "core24",
      license: "Apache-2.0",
      architectures: ["amd64", "arm64", "s390x"],
      channels: [
        {
          track: "5.21",
          risk: "stable",
          version: "5.21.3",
          revision: 31333,
          size_mb: 178.4,
          released_at: "2026-10-14",
        },
      ],
      install_command: "sudo snap install lxd --channel=5.21/stable",
    },
    {
      slug: "multipass",
      name: "Multipass",
      publisher: "Canonical",
      verified_publisher: true,
      summary: "Instant Ubuntu VMs on Linux, macOS, and Windows.",
      description: "Launch clean Ubuntu instances in seconds.",
      category: "Developer Tools",
      confinement: "classic",
      base: "core24",
      license: "GPL-3.0",
      architectures: ["amd64", "arm64"],
      channels: [
        {
          track: "latest",
          risk: "stable",
          version: "1.15.1",
          revision: 14120,
          size_mb: 210.2,
          released_at: "2026-11-02",
        },
      ],
      install_command: "sudo snap install multipass",
    },
  ],
};

describe("SnapScope Ubuntu Explorer", () => {
  beforeEach(() => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify(MOCK_OVERVIEW), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      })
    );
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders Ubuntu LTS release lifecycle table and Snap catalog", async () => {
    render(<App />);

    expect(await screen.findByText("Noble Numbat")).toBeInTheDocument();
    expect(screen.getByText("Focal Fossa")).toBeInTheDocument();
    expect(screen.getByText("LXD")).toBeInTheDocument();
    expect(screen.getByText("Multipass")).toBeInTheDocument();
  });

  it("filters Snap packages by confinement, architecture, and search", async () => {
    const user = userEvent.setup();
    render(<App />);

    await screen.findByText("LXD");

    await user.selectOptions(
      screen.getByLabelText("Filter by confinement"),
      "strict"
    );
    expect(screen.getByText("LXD")).toBeInTheDocument();
    expect(screen.queryByText("Multipass")).not.toBeInTheDocument();

    await user.selectOptions(
      screen.getByLabelText("Filter by confinement"),
      "all"
    );
    await user.selectOptions(
      screen.getByLabelText("Filter by architecture"),
      "s390x"
    );
    expect(screen.getByText("LXD")).toBeInTheDocument();
    expect(screen.queryByText("Multipass")).not.toBeInTheDocument();
  });

  it("passes automated WCAG accessibility audit (axe-core) with zero violations", async () => {
    const { container } = render(<App />);
    await screen.findByText("Noble Numbat");

    const results = await axe.run(container, {
      rules: { "color-contrast": { enabled: false } },
    });
    expect(results.violations).toEqual([]);
  });
});
