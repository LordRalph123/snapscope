import type { UbuntuRelease } from "../types/ubuntu";

interface ReleaseTableProps {
  releases: UbuntuRelease[];
}

export function ReleaseTable({ releases }: ReleaseTableProps) {
  return (
    <section className="section-card" aria-labelledby="releases-heading">
      <h2 id="releases-heading">Ubuntu LTS Release Lifecycle</h2>
      <div className="table-scroll">
        <table className="release-table">
          <caption>
            Standard Support (5 years) and Expanded Security Maintenance (ESM,
            10 years) timelines for Ubuntu LTS releases.
          </caption>
          <thead>
            <tr>
              <th scope="col">Release</th>
              <th scope="col">Codename</th>
              <th scope="col">Kernel</th>
              <th scope="col">Standard Support</th>
              <th scope="col">ESM Until</th>
              <th scope="col">Phase</th>
            </tr>
          </thead>
          <tbody>
            {releases.map((rel) => {
              const isStandard = rel.support_phase === "standard-support";
              return (
                <tr key={rel.version}>
                  <td>
                    <strong>{rel.version}</strong>
                  </td>
                  <td>{rel.codename}</td>
                  <td>
                    <code>{rel.kernel}</code>
                  </td>
                  <td>{rel.standard_support_until}</td>
                  <td>{rel.esm_until}</td>
                  <td>
                    <span
                      className={`badge ${
                        isStandard ? "badge--standard" : "badge--esm"
                      }`}
                    >
                      <span aria-hidden="true">{isStandard ? "●" : "◆"}</span>
                      {isStandard ? "Standard support" : "ESM only"}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
