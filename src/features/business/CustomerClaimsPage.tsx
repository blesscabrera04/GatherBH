
import type { Claim } from "./businessData";

export function CustomerClaimsPage({
  claims,
  updateClaim,
  busy,
}: {
  claims: Claim[];
  updateClaim: (reference: string, status: Claim["status"]) => void;
  busy: boolean;
}) {
  return (
    <>
      <p className="business-eyebrow">Business Account</p>
      <h1>Customer Claims</h1>
      <p className="business-muted">
        Review incoming customer requests and redeem approved claims.
      </p>

      <div className="business-panel">
        <div className="business-table-wrap">
          <table>
            <thead>
              <tr>
                <th>Reference</th>
                <th>Customer</th>
                <th>Offer</th>
                <th>People</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {claims.map((claim) => (
                <tr key={claim.reference}>
                  <td>{claim.reference}</td>
                  <td>{claim.customer}</td>
                  <td>{claim.offer}</td>
                  <td>{claim.groupSize}</td>
                  <td>
                    <span className={`business-status ${claim.status.toLowerCase()}`}>
                      {claim.status}
                    </span>
                  </td>
                  <td>
                    <div className="business-inline-actions">
                      {claim.status === "Pending" && (
                        <>
                          <button
                            type="button"
                            className="business-small"
                            disabled={busy}
                            onClick={() => updateClaim(claim.reference, "Approved")}
                          >
                            Approve
                          </button>

                          <button
                            type="button"
                            className="business-small"
                            disabled={busy}
                            onClick={() => updateClaim(claim.reference, "Rejected")}
                          >
                            Reject
                          </button>
                        </>
                      )}

                      {claim.status === "Approved" && (
                        <button
                          type="button"
                          className="business-small"
                          disabled={busy}
                          onClick={() => {
                            if (
                              window.confirm(
                                "Have you verified the customer's claim reference? Redemption cannot be undone."
                              )
                            ) {
                              updateClaim(claim.reference, "Redeemed");
                            }
                          }}
                        >
                          Redeem
                        </button>
                      )}

                      {claim.status === "Redeemed" && (
                        <span>Already redeemed</span>
                      )}

                      {claim.status === "Rejected" && (
                        <span>Claim closed</span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}

              {!claims.length && (
                <tr>
                  <td colSpan={6}>No customer claims yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
