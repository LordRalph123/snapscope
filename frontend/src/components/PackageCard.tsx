import type { SnapPackage } from "../types/ubuntu";

interface PackageCardProps {
  pkg: SnapPackage;
  copiedSlug: string | null;
  onCopyInstall: (pkg: SnapPackage) => void;
}

export function PackageCard({
  pkg,
  copiedSlug,
  onCopyInstall,
}: PackageCardProps) {
  const isStrict = pkg.confinement === "strict";
  const primaryChannel = pkg.channels[0];
  const isCopied = copiedSlug === pkg.slug;

  return (
    <li className="package-card">
      <div className="package-header">
        <div>
          <h3>{pkg.name}</h3>
          <p className="package-publisher">
            {pkg.publisher}
            {pkg.verified_publisher ? " ✓ Verified" : ""} · {pkg.category} ·{" "}
            {pkg.base}
          </p>
        </div>
        <span
          className={`badge ${isStrict ? "badge--standard" : "badge--classic"}`}
        >
          <span aria-hidden="true">{isStrict ? "●" : "▲"}</span>
          {pkg.confinement}
        </span>
      </div>

      <p className="package-summary">{pkg.summary}</p>

      {primaryChannel && (
        <p className="package-publisher">
          Channel:{" "}
          <code>
            {primaryChannel.track}/{primaryChannel.risk}
          </code>{" "}
          · v{primaryChannel.version} ({primaryChannel.size_mb} MB)
        </p>
      )}

      <div className="arch-list" aria-label={`Supported architectures for ${pkg.name}`}>
        {pkg.architectures.map((arch) => (
          <span key={arch} className="arch-chip">
            {arch}
          </span>
        ))}
      </div>

      <div className="install-box">
        <code>{pkg.install_command}</code>
        <button
          type="button"
          className="btn"
          onClick={() => onCopyInstall(pkg)}
          aria-label={`Copy install command for ${pkg.name}`}
        >
          {isCopied ? "Copied" : "Copy"}
        </button>
      </div>
    </li>
  );
}
