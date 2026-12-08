import { useState, useEffect } from "react";
import { supabase } from "../../lib/supabase";
import { useOffers } from "../../lib/useOffers";
import type { Page, MarketplaceOffer, CustomerClaim, ClaimStatus } from "../../types";
import { Arrow } from "../../components/Icons";
import { CustomerHeader } from "./CustomerHeader";
export function MyClaimsPage({
  claims: _initialClaims,
  onNavigate,
  onSelectOffer,
}: {
  claims: CustomerClaim[];
  onNavigate: (page: Page) => void;
  onSelectOffer: (offer: MarketplaceOffer) => void;
}) {
  const [claims, setClaims] = useState<CustomerClaim[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { offers } = useOffers();
  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const { data: { user }, error: authError } = await supabase.auth.getUser();
        if (authError || !user) throw new Error("Please log in again.");
        const { data, error } = await supabase.from("claims")
          .select("reference,offer_id,participants,created_at,status,offers(title,businesses(name))")
          .eq("customer_id", user.id).order("created_at", { ascending: false });
        if (error) throw error;
        if (!active) return;
        setClaims((data ?? []).map(row => {
          const raw = row.offers as unknown as { title: string; businesses: { name: string } | { name: string }[] | null } | null;
          const offer = Array.isArray(raw) ? raw[0] : raw;
          const business = offer?.businesses;
          return { reference: row.reference, offerId: row.offer_id,
            activity: offer?.title ?? "Unavailable offer",
            business: (Array.isArray(business) ? business[0]?.name : business?.name) ?? "Business",
            participants: row.participants, date: new Date(row.created_at).toLocaleDateString("en-GB"), status: row.status };
        }));
      } catch (e) {
        if (active) setError((e as { message?: string }).message ?? "Unable to load claims.");
      } finally { if (active) setLoading(false); }
    }
    void load();
    return () => { active = false; };
  }, []);
  const [status, setStatus] = useState<ClaimStatus | "All">("All");
  const visibleClaims =
    status === "All" ? claims : claims.filter((claim) => claim.status === status);
  const counts = {
    Pending: claims.filter((claim) => claim.status === "Pending").length,
    Approved: claims.filter((claim) => claim.status === "Approved").length,
    Rejected: claims.filter((claim) => claim.status === "Rejected").length,
  };
  const openOffer = (offerId: string) => {
    const offer = offers.find((item) => item.id === offerId);
    if (offer) {
      onSelectOffer(offer);
      onNavigate("details");
    }
  };
  return (
    <>
      <CustomerHeader page="claims" onNavigate={onNavigate} />
      <main className="claims-page">
        <section className="claims-hero">
          <div className="section-shell">
            <div>
              <div className="eyebrow light">
                <span /> Customer dashboard
              </div>
              <h1>My claims</h1>
              <p>Track every plan, from first request to final confirmation.</p>
            </div>
            <div className="claims-stats">
              {(["Pending", "Approved", "Rejected"] as ClaimStatus[]).map((item) => (
                <div key={item}>
                  <strong>{counts[item]}</strong>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="claims-content section-shell">
          <div className="claims-toolbar">
            <div>
              {(["All", "Pending", "Approved", "Rejected"] as const).map((item) => (
                <button
                  className={status === item ? "active" : ""}
                  key={item}
                  onClick={() => setStatus(item)}
                >
                  {item}
                </button>
              ))}
            </div>
            <button className="new-claim-button" onClick={() => onNavigate("browse")}>
              Find another activity <Arrow />
            </button>
          </div>
          {loading ? <p>Loading claims...</p> : error ? <p role="alert">{error}</p> : visibleClaims.length ? (
            <div className="claims-list">
              {visibleClaims.map((claim) => (
                <article className="claim-row" key={claim.reference}>
                  <div className="claim-reference">
                    <small>Claim reference</small>
                    <strong>{claim.reference}</strong>
                  </div>
                  <div className="claim-activity">
                    <small>{claim.business}</small>
                    <strong>{claim.activity}</strong>
                  </div>
                  <div>
                    <small>Participants</small>
                    <strong>{claim.participants} people</strong>
                  </div>
                  <div>
                    <small>Submitted</small>
                    <strong>{claim.date}</strong>
                  </div>
                  <span className={`status-pill ${claim.status.toLowerCase()}`}>
                    <i /> {claim.status}
                  </span>
                  <button
                    className="claim-row-arrow"
                    disabled={!offers.some(offer => offer.id === claim.offerId)}
                    onClick={() => openOffer(claim.offerId)}
                    aria-label={`View ${claim.activity}`}
                  >
                    <Arrow />
                  </button>
                </article>
              ))}
            </div>
          ) : (
            <div className="claims-empty">
              <h3>No {status.toLowerCase()} claims</h3>
              <p>Your claims with this status will appear here.</p>
            </div>
          )}
          <div className="claims-help">
            <div>
              <strong>Need a hand with a claim?</strong>
              <span>Our support team is here to help with changes or questions.</span>
            </div>
            <button>Contact support</button>
          </div>
        </section>
      </main>
    </>
  );
}

