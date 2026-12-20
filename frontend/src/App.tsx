import { useCallback, useEffect, useMemo, useState } from "react";
import { fetchEcosystemOverview } from "./api/client";
import { PackageCard } from "./components/PackageCard";
import { ReleaseTable } from "./components/ReleaseTable";
import type {
  Architecture,
  Confinement,
  EcosystemOverview,
  SnapPackage,
} from "./types/ubuntu";

export function App() {
  const [overview, setOverview] = useState<EcosystemOverview | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [confinementFilter, setConfinementFilter] = useState<
    "all" | Confinement
  >("all");
  const [archFilter, setArchFilter] = useState<"all" | Architecture>("all");
  const [query, setQuery] = useState("");
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState("");

  const loadOverview = useCallback(async () => {
    try {
      const data = await fetchEcosystemOverview();
      setOverview(data);
      setError(null);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to load Ubuntu catalog"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadOverview();
  }, [loadOverview]);

  const filteredPackages = useMemo(() => {
    if (!overview) return [];
    const needle = query.trim().toLowerCase();
    return overview.packages.filter((pkg) => {
      if (confinementFilter !== "all" && pkg.confinement !== confinementFilter) {
        return false;
      }
      if (archFilter !== "all" && !pkg.architectures.includes(archFilter)) {
        return false;
      }
      if (!needle) return true;
      return (
        pkg.name.toLowerCase().includes(needle) ||
        pkg.summary.toLowerCase().includes(needle) ||
        pkg.publisher.toLowerCase().includes(needle) ||
        pkg.category.toLowerCase().includes(needle)
      );
    });
  }, [overview, confinementFilter, archFilter, query]);

  const handleCopyInstall = async (pkg: SnapPackage) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(pkg.install_command);
      }
      setCopiedSlug(pkg.slug);
      setAnnouncement(`Copied install command for ${pkg.name}`);
      window.setTimeout(() => setCopiedSlug(null), 2000);
    } catch {
      setAnnouncement(`Install command for ${pkg.name}: ${pkg.install_command}`);
    }
  };

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      <header className="site-header">
        <div className="container header-inner">
          <div className="brand">
            <div className="brand-dot" aria-hidden="true">
              U
            </div>
            <div>
              <h1>SnapScope</h1>
              <p>Ubuntu Release Lifecycle &amp; Snap Package Explorer</p>
            </div>
          </div>
        </div>
      </header>

      <main id="main-content" className="container main-content">
        {error && (
          <div className="section-card" role="alert">
            <p>{error}</p>
            <button
              type="button"
              className="btn"
              onClick={() => void loadOverview()}
            >
              Retry
            </button>
          </div>
        )}

        {loading && !overview ? (
          <p role="status">Loading Ubuntu ecosystem catalog...</p>
        ) : overview ? (
          <>
            <section aria-label="Ecosystem metrics" className="kpi-grid">
              <div className="kpi-card">
                <p className="kpi-label">Active Standard LTS</p>
                <p className="kpi-value">{overview.active_lts_count}</p>
              </div>
              <div className="kpi-card">
                <p className="kpi-label">Tracked Releases</p>
                <p className="kpi-value">{overview.total_releases}</p>
              </div>
              <div className="kpi-card">
                <p className="kpi-label">Cataloged Snaps</p>
                <p className="kpi-value">{overview.total_packages}</p>
              </div>
              <div className="kpi-card">
                <p className="kpi-label">Strict Confinement</p>
                <p className="kpi-value">{overview.strict_confinement_count}</p>
              </div>
            </section>

            <ReleaseTable releases={overview.releases} />

            <section className="section-card" aria-labelledby="snaps-heading">
              <h2 id="snaps-heading">Ubuntu &amp; Canonical Snap Catalog</h2>

              <div className="toolbar">
                <div className="filter-group">
                  <label htmlFor="confinement-filter" className="sr-only">
                    Filter by confinement
                  </label>
                  <select
                    id="confinement-filter"
                    className="control-select"
                    value={confinementFilter}
                    onChange={(e) =>
                      setConfinementFilter(
                        e.target.value as "all" | Confinement
                      )
                    }
                  >
                    <option value="all">All confinements</option>
                    <option value="strict">Strict confinement</option>
                    <option value="classic">Classic confinement</option>
                  </select>

                  <label htmlFor="arch-filter" className="sr-only">
                    Filter by architecture
                  </label>
                  <select
                    id="arch-filter"
                    className="control-select"
                    value={archFilter}
                    onChange={(e) =>
                      setArchFilter(e.target.value as "all" | Architecture)
                    }
                  >
                    <option value="all">All architectures</option>
                    <option value="amd64">amd64</option>
                    <option value="arm64">arm64</option>
                    <option value="s390x">s390x</option>
                    <option value="ppc64el">ppc64el</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="snap-search" className="sr-only">
                    Search Snap packages
                  </label>
                  <input
                    id="snap-search"
                    type="search"
                    className="control-input"
                    placeholder="Search snaps, publishers..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                </div>
              </div>

              {filteredPackages.length === 0 ? (
                <p>No Snap packages match the current filter.</p>
              ) : (
                <ul className="package-grid">
                  {filteredPackages.map((pkg) => (
                    <PackageCard
                      key={pkg.slug}
                      pkg={pkg}
                      copiedSlug={copiedSlug}
                      onCopyInstall={(p) => void handleCopyInstall(p)}
                    />
                  ))}
                </ul>
              )}
            </section>
          </>
        ) : null}
      </main>

      <footer className="site-footer">
        <div className="container">
          SnapScope · Open-source MIT licensed Ubuntu &amp; Snap explorer ·
          React, TypeScript &amp; FastAPI
        </div>
      </footer>
    </>
  );
}

export default App;
