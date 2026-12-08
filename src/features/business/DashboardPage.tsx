import type { Offer, Claim, BusinessPage } from "./businessData";
export function DashboardPage({ offers, claims, changePage }: { offers: Offer[]; claims: Claim[]; changePage: (page: BusinessPage) => void; }) {
 return (<>

            <p className="business-eyebrow">Business Account</p>
            <h1>Welcome back!</h1>
            <p className="business-muted">An overview of your group deals and customer claims.</p>
            <div className="business-metrics">
              <div><strong>{offers.length}</strong><span>Total Offers</span></div>
              <div><strong>{offers.filter((offer) => offer.status === "Active").length}</strong><span>Active Offers</span></div>
              <div><strong>{claims.filter((claim) => claim.status === "Pending").length}</strong><span>Pending Claims</span></div>
            </div>
            <div className="business-actions">
              <button type="button" onClick={() => changePage("offers")}>Manage Offers</button>
              <button type="button" onClick={() => changePage("claims")}>Review Customer Claims</button>
            </div>
          
 </>);
}
