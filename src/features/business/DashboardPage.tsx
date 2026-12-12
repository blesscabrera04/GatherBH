import "../../styles/business-welcome.css";
import type { Offer, Claim, BusinessPage } from "./businessData";
export function DashboardPage({ offers, claims, changePage }: { offers: Offer[]; claims: Claim[]; changePage: (page: BusinessPage) => void; }) {
 return (<>

            <section className="business-welcome" aria-labelledby="business-welcome-title">
              <div className="business-welcome-copy">
                <p className="business-eyebrow">Business Account</p>
                <h1 id="business-welcome-title">Welcome back!</h1>
                <p className="business-muted">Bring people together, one group deal at a time.</p>
              </div>
              <img className="business-welcome-photo" src="/images/business-owner.webp" alt="Shop worker at the entrance of a business" width={900} height={600} />
            </section>
            <div className="business-metrics">
              <div><strong>{offers.length}</strong><span>Total Offers</span></div>
              <div><strong>{offers.filter((offer) => offer.status === "Active").length}</strong><span>Active Offers</span></div>
              <div><strong>{claims.filter((claim) => claim.status === "Pending").length}</strong><span>Pending Claims</span></div>
              <div><strong>{claims.filter((claim) => claim.status === "Redeemed").length}</strong><span>Redeemed Claims</span></div>
            </div>
            <div className="business-actions">
              <button type="button" onClick={() => changePage("offers")}>Manage Offers</button>
              <button type="button" onClick={() => changePage("claims")}>Review Customer Claims</button>
            </div>
          
 </>);
}
