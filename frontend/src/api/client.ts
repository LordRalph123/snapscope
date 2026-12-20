import type { EcosystemOverview } from "../types/ubuntu";

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? "/api/v1";

export async function fetchEcosystemOverview(): Promise<EcosystemOverview> {
  const response = await fetch(`${API_BASE}/overview`, {
    headers: { Accept: "application/json" },
  });
  if (!response.ok) {
    throw new Error(`Failed to fetch Ubuntu catalog (${response.status})`);
  }
  return (await response.json()) as EcosystemOverview;
}
