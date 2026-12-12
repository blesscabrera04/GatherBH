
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
          <table role="table">
            <thead role="rowgroup">
              <tr role="row">
                <th role="columnheader" scope="col">Reference</th>
                <th role="columnheader" scope="col">Customer</th>
                <th role="columnheader" scope="col">Offer</th>
                <th role="columnheader" scope="col">People</th>
                <th role="columnheader" scope="col">Status</th>
                <th role="columnheader" scope="col">Actions</th>
              </tr>
            </thead>
            <tbody role="rowgroup">
              {claims.map((claim) => (
                <tr role="row" key={claim.reference}>
                  <td role="cell" data-label="Reference">{claim.reference}</td>
                  <td role="cell" data-label="Customer">{claim.customer}</td>
                  <td role="cell" data-label="Offer">{claim.offer}</td>
                  <td role="cell" data-label="People">{claim.groupSize}</td>
                  <td role="cell" data-label="Status">
                    <span className={`business-status ${claim.status.toLowerCase()}`}>
                      {claim.status}
                    </span>
                  </td>
                  <td role="cell" data-label="Actions">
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
                <tr role="row">
                  <td role="cell" colSpan={6}>No customer claims yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
