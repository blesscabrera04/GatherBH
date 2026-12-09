import { Icon, Arrow, UsersIcon } from "../../components/Icons";
import type { MarketplaceOffer } from "../../types";
export function SelectChevron() {
  return (
    <Icon size={15}>
      <path
        d="m7 9 5 5 5-5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
      />
    </Icon>
  );
}

export function MarketplaceCard({
  offer,
  onView,
}: {
  offer: MarketplaceOffer;
  onView: (offer: MarketplaceOffer) => void;
}) {
  return (
    <article className="market-card">
      <div className="market-card-image">
        <img src={offer.image} alt={offer.title} loading="lazy" decoding="async" />
        <span>{offer.category}</span>
        <small>{offer.location}</small>
      </div>
      <div className="market-card-body">
        <p>{offer.business}</p>
        <h3>{offer.title}</h3>
        <div className="market-location">
          <Icon size={15}>
            <path
              d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"
              stroke="currentColor"
              strokeWidth="1.7"
            />
            <circle cx="12" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.7" />
          </Icon>
          {offer.location}, Bahrain
        </div>
        <div className="market-price">
          <div>
            <small>Total group price</small>
            <strong>BHD {offer.price}</strong>
          </div>
          <div>
            <small>From</small>
            <strong>
              BHD {(offer.price / offer.maxGroup).toFixed(2)} <em>/ person</em>
            </strong>
          </div>
        </div>
        <div className="market-card-footer">
          <span>
            <UsersIcon /> {offer.minGroup}–{offer.maxGroup} people
          </span>
          <button onClick={() => onView(offer)}>
            View Details <Arrow />
          </button>
        </div>
      </div>
    </article>
  );
}

