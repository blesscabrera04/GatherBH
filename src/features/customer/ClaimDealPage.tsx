import { useState } from "react";
import { supabase } from "../../lib/supabase";
import type { FormEvent } from "react";
import type { Page, MarketplaceOffer, CustomerClaim } from "../../types";
import { Icon, Arrow, UsersIcon } from "../../components/Icons";
import { CustomerHeader } from "./CustomerHeader";
export function ClaimDealPage({
  offer,
  onNavigate,
  onCreateClaim,
}: {
  offer: MarketplaceOffer;
  onNavigate: (page: Page) => void;
  onCreateClaim: (claim: CustomerClaim) => void;
}) {
  const [participants, setParticipants] = useState(offer.minGroup);
  const [submitted, setSubmitted] = useState(false);
  const [createdClaim, setCreatedClaim] = useState<CustomerClaim | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const valid = Number.isInteger(participants) && participants >= offer.minGroup && participants <= offer.maxGroup;
  const perPerson = valid ? (offer.price / participants).toFixed(2) : "—";

  const submitClaim = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
    if (!valid || busy) return;
    setBusy(true);
    setError("");
    try {
      const { data: { user }, error: authError } = await supabase.auth.getUser();
      if (authError || !user) throw new Error("Please log in again.");
      const { data, error } = await supabase.from("claims")
        .insert({ customer_id: user.id, offer_id: offer.id, participants })
        .select("reference,offer_id,participants,created_at,status").single();
      if (error) throw error;
      const claim: CustomerClaim = {
        reference: data.reference, offerId: data.offer_id,
        activity: offer.title, business: offer.business,
        participants: data.participants,
        date: new Date(data.created_at).toLocaleDateString("en-GB"),
        status: data.status,
      };
      onCreateClaim(claim);
      setCreatedClaim(claim);
    } catch (e) {
      setError((e as { message?: string }).message ?? "Unable to submit claim.");
    } finally { setBusy(false); }
  };

  return (
    <>
      <CustomerHeader page="claim" onNavigate={onNavigate} />
      <main className="claim-page section-shell">
        {createdClaim ? (
          <section className="claim-success">
            <div className="success-rings">
              <span>✓</span>
            </div>
            <div className="eyebrow">
              <span /> Claim sent successfully
            </div>
            <h1>
              Your plan is officially
              <br />
              in motion.
            </h1>
            <p>
              {offer.business} will review your request. We’ve added it to My Claims so you can keep
              an eye on the status.
            </p>
            <div className="reference-card">
              <div>
                <small>Claim reference</small>
                <strong>{createdClaim.reference}</strong>
              </div>
              <span className="status-pill pending">
                <i /> Pending
              </span>
            </div>
            <button className="primary-button" onClick={() => onNavigate("claims")}>
              View My Claims <Arrow />
            </button>
            <button className="success-browse" onClick={() => onNavigate("browse")}>
              Keep exploring
            </button>
          </section>
        ) : (
          <>
            <button className="back-link" onClick={() => onNavigate("details")}>
              <Icon>
                <path
                  d="M19 12H5M11 18l-6-6 6-6"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                />
              </Icon>
              Back to offer
            </button>
            <div className="claim-layout">
              <section className="claim-form-card">
                <div className="eyebrow">
                  <span /> One last step
                </div>
                <h1>Claim your group deal.</h1>
                <p>
                  Tell us how many people are joining. The business will confirm availability after
                  you submit.
                </p>
                <form onSubmit={submitClaim}>
                  <label>
                    <span>Number of participants</span>
                    <small>
                      This offer welcomes {offer.minGroup} to {offer.maxGroup} people.
                    </small>
                    <div className={`participant-counter ${submitted && !valid ? "error" : ""}`}>
                      <button
                        type="button"
                        aria-label="Decrease participants"
                        onClick={() => setParticipants(Math.max(1, participants - 1))}
                      >
                        −
                      </button>
                      <input
                        aria-label="Number of participants"
                        type="number"
                        value={participants}
                        onChange={(event) => setParticipants(Number(event.target.value))}
                      />
                      <button
                        type="button"
                        aria-label="Increase participants"
                        onClick={() => setParticipants(participants + 1)}
                      >
                        +
                      </button>
                    </div>
                    {submitted && !valid && (
                      <em className="participant-error">
                        Choose between {offer.minGroup} and {offer.maxGroup} participants.
                      </em>
                    )}
                  </label>
                  <div className="claim-total">
                    <div>
                      <span>Group total</span>
                      <strong>BHD {offer.price}</strong>
                    </div>
                    <div>
                      <span>Estimated per person</span>
                      <strong>{valid ? `BHD ${perPerson}` : "Adjust group size"}</strong>
                    </div>
                  </div>
                  {error && <p role="alert" className="participant-error">{error}</p>}
                  <button className="claim-button" type="submit" disabled={busy}>
                    {busy ? "Submitting..." : "Submit Claim"} <Arrow />
                  </button>
                  <p className="claim-note">
                    By submitting, you agree to the offer terms. No payment is taken now.
                  </p>
                </form>
              </section>
              <aside className="claim-summary">
                <img src={offer.image} alt={offer.title} />
                <div>
                  <span>
                    {offer.category} · {offer.location}
                  </span>
                  <p>{offer.business}</p>
                  <h2>{offer.title}</h2>
                  <ul>
                    <li>
                      <UsersIcon />
                      <span>
                        <small>Group size</small>
                        {offer.minGroup}–{offer.maxGroup} participants
                      </span>
                    </li>
                    <li>
                      <Icon size={18}>
                        <path
                          d="M4 7h16v13H4zM7 4v6M17 4v6M4 11h16"
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeWidth="1.6"
                        />
                      </Icon>
                      <span>
                        <small>Claim status</small>Sent as pending
                      </span>
                    </li>
                  </ul>
                </div>
              </aside>
            </div>
          </>
        )}
      </main>
    </>
  );
}

