import { useState, useMemo, useEffect } from "react";
import type { FormEvent } from "react";
import type { Page, MarketplaceOffer, CustomerClaim } from "../../types";
import { marketplaceOffers, categories, deals, photos } from "../../data/marketplace";
import { Icon, Arrow, SearchIcon, UsersIcon, Logo } from "../../components/Icons";
import { CustomerHeader } from "./CustomerHeader";
import { MarketplaceCard } from "./MarketplaceCard";
export function OfferDetailsPage({
  offer,
  onNavigate,
}: {
  offer: MarketplaceOffer;
  onNavigate: (page: Page) => void;
}) {
  const perPersonLow = (offer.price / offer.maxGroup).toFixed(2);
  const perPersonHigh = (offer.price / offer.minGroup).toFixed(2);
  return (
    <>
      <CustomerHeader page="details" onNavigate={onNavigate} />
      <main className="details-page section-shell">
        <button className="back-link" onClick={() => onNavigate("browse")}>
          <Icon>
            <path
              d="M19 12H5M11 18l-6-6 6-6"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.8"
            />
          </Icon>
          Back to Browse
        </button>
        <div className="details-layout">
          <section className="details-image">
            <img src={offer.image} alt={offer.title} />
            <div className="details-image-label">
              <span>{offer.category}</span>
              <strong>{offer.location}, Bahrain</strong>
            </div>
          </section>
          <section className="details-content">
            <div className="eyebrow">
              <span /> Group offer
            </div>
            <p className="details-business">{offer.business}</p>
            <h1>{offer.title}</h1>
            <div className="details-location">
              <Icon size={17}>
                <path
                  d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"
                  stroke="currentColor"
                  strokeWidth="1.7"
                />
                <circle cx="12" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.7" />
              </Icon>
              {offer.location}, Bahrain
            </div>
            <p className="details-description">{offer.description}</p>
            <div className="details-metrics">
              <div>
                <small>Total group price</small>
                <strong>BHD {offer.price}</strong>
                <span>for the whole group</span>
              </div>
              <div>
                <small>Estimated per person</small>
                <strong>
                  BHD {perPersonLow}–{perPersonHigh}
                </strong>
                <span>based on group size</span>
              </div>
              <div>
                <small>Group eligibility</small>
                <strong>
                  {offer.minGroup}–{offer.maxGroup}
                </strong>
                <span>participants</span>
              </div>
            </div>
            <div className="terms-box">
              <h3>A few things first</h3>
              <ul>
                {offer.terms.map((term) => (
                  <li key={term}>
                    <span>✓</span>
                    {term}
                  </li>
                ))}
              </ul>
            </div>
            <button className="claim-button" onClick={() => onNavigate("claim")}>
              Claim This Deal <Arrow />
            </button>
            <p className="claim-note">
              No payment required. The business will review your claim first.
            </p>
          </section>
        </div>
      </main>
    </>
  );
}

