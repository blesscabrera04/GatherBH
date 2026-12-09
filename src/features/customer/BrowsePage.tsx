import { useState, useMemo, useEffect } from "react";
import type { FormEvent } from "react";
import type { Page, MarketplaceOffer, CustomerClaim } from "../../types";
import { useOffers } from "../../lib/useOffers";
import { Icon, Arrow, SearchIcon, UsersIcon, Logo } from "../../components/Icons";
import { CustomerHeader } from "./CustomerHeader";
import { MarketplaceCard, SelectChevron } from "./MarketplaceCard";
export function BrowsePage({
  onNavigate,
  onSelect,
}: {
  onNavigate: (page: Page) => void;
  onSelect: (offer: MarketplaceOffer) => void;
}) {
  const { offers: marketplaceOffers, loading, error } = useOffers();
  const [search, setSearch] = useState("");
  const [groupSize, setGroupSize] = useState("");
  const [budget, setBudget] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [surprise, setSurprise] = useState<MarketplaceOffer | null>(null);

  const filteredOffers = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    const numericGroup = Number(groupSize);
    const numericBudget = Number(budget);
    return marketplaceOffers.filter((offer) => {
      const matchesSearch =
        !normalizedSearch ||
        `${offer.business} ${offer.title} ${offer.location} ${offer.category}`
          .toLowerCase()
          .includes(normalizedSearch);
      const matchesGroup =
        !numericGroup || (numericGroup >= offer.minGroup && numericGroup <= offer.maxGroup);
      const matchesBudget = !numericBudget || offer.price <= numericBudget;
      const matchesCategory = !category || offer.category === category;
      const matchesLocation = !location || offer.location === location;
      return matchesSearch && matchesGroup && matchesBudget && matchesCategory && matchesLocation;
    });
  }, [search, groupSize, budget, category, location, marketplaceOffers]);

  const clearFilters = () => {
    setSearch("");
    setGroupSize("");
    setBudget("");
    setCategory("");
    setLocation("");
    setSurprise(null);
  };

  const pickSurprise = () => {
    if (!filteredOffers.length) return;
    const choices = filteredOffers.length > 1 && surprise ? filteredOffers.filter(offer => offer.id !== surprise.id) : filteredOffers;
    setSurprise(choices[Math.floor(Math.random() * choices.length)]);
  };

  const viewOffer = (offer: MarketplaceOffer) => {
    onSelect(offer);
    onNavigate("details");
  };

  return (
    <>
      <CustomerHeader page="browse" onNavigate={onNavigate} />
      <main className="browse-page">
        {loading && <p role="status">Loading offers…</p>}
        {error && <p role="alert">Unable to load offers: {error}</p>}
        <section className="browse-hero">
          <div className="section-shell">
            <div className="eyebrow">
              <span /> Made for the whole crew
            </div>
            <div className="browse-title-row">
              <div>
                <h1>
                  Find your group’s
                  <br />
                  <em>next favourite plan.</em>
                </h1>
                <p>Explore original experiences and exclusive group prices across Bahrain.</p>
              </div>
              <div className="browse-count">
                <strong>{marketplaceOffers.length}</strong>
                <span>
                  handpicked
                  <br />
                  group offers
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="filter-section section-shell">
          <div className="market-search">
            <SearchIcon />
            <input
              aria-label="Search activities, businesses, or places"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search activities, businesses, or places"
            />
            {search && (
              <button aria-label="Clear search" onClick={() => setSearch("")}>
                ×
              </button>
            )}
          </div>
          <div className="filter-grid">
            <label>
              <span>Group size</span>
              <div className="filter-control">
                <UsersIcon />
                <select value={groupSize} onChange={(event) => setGroupSize(event.target.value)}>
                  <option value="">Any size</option>
                  {[2, 3, 4, 5, 6, 7, 8, 9, 10].map((size) => (
                    <option key={size} value={size}>
                      {size} people
                    </option>
                  ))}
                </select>
                <SelectChevron />
              </div>
            </label>
            <label>
              <span>Total budget</span>
              <div className="filter-control budget-control">
                <b>BHD</b>
                <input
                  min="1"
                  type="number"
                  value={budget}
                  onChange={(event) => setBudget(event.target.value)}
                  placeholder="Any budget"
                />
              </div>
            </label>
            <label>
              <span>Category</span>
              <div className="filter-control">
                <select value={category} onChange={(event) => setCategory(event.target.value)}>
                  <option value="">All categories</option>
                  <option>Dining</option>
                  <option>Cinema</option>
                  <option>Recreation</option>
                </select>
                <SelectChevron />
              </div>
            </label>
            <label>
              <span>Location</span>
              <div className="filter-control">
                <select value={location} onChange={(event) => setLocation(event.target.value)}>
                  <option value="">All Bahrain</option>
                  {[...new Set(marketplaceOffers.map(offer => offer.location))].sort().map(
                    (place) => (
                      <option key={place}>{place}</option>
                    ),
                  )}
                </select>
                <SelectChevron />
              </div>
            </label>
          </div>
          <div className="filter-actions">
            <button className="clear-filters" onClick={clearFilters}>
              Clear Filters
            </button>
            <button
              className="surprise-button"
              onClick={pickSurprise}
              disabled={!filteredOffers.length}
            >
              <Icon>
                <path
                  d="M12 3l1.1 3.9L17 8l-3.9 1.1L12 13l-1.1-3.9L7 8l3.9-1.1L12 3ZM18.5 13l.7 2.3 2.3.7-2.3.7-.7 2.3-.7-2.3-2.3-.7 2.3-.7.7-2.3Z"
                  fill="currentColor"
                />
              </Icon>
              Surprise Me
            </button>
          </div>
        </section>

        <section className="market-results section-shell">
          <div className="results-heading">
            <div>
              <h2>Group activities</h2>
              <span>
                {filteredOffers.length} {filteredOffers.length === 1 ? "offer" : "offers"} found
              </span>
            </div>
            {(search || groupSize || budget || category || location) && (
              <p>Filtered for your group</p>
            )}
          </div>
          {filteredOffers.length ? (
            <div className="market-grid">
              {filteredOffers.map((offer) => (
                <MarketplaceCard key={offer.id} offer={offer} onView={viewOffer} />
              ))}
            </div>
          ) : (
            <div className="market-empty">
              <div className="empty-illustration">
                <SearchIcon />
              </div>
              <h3>Nothing fits those plans just yet.</h3>
              <p>
                Try widening your budget, group size, or location. There’s a great day out waiting.
              </p>
              <button className="primary-button" onClick={clearFilters}>
                Clear all filters
              </button>
            </div>
          )}
        </section>
      </main>
      {surprise && (
        <div
          className="surprise-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Surprise activity suggestion"
          onClick={() => setSurprise(null)}
        >
          <div className="surprise-modal" onClick={(event) => event.stopPropagation()}>
            <button className="surprise-close" onClick={() => setSurprise(null)} aria-label="Close">
              ×
            </button>
            <div className="surprise-image">
              <img src={surprise.image} alt={surprise.title} />
              <span>Our pick for your group</span>
            </div>
            <div className="surprise-content">
              <div className="eyebrow">
                <span /> A little spontaneity
              </div>
              <p>{surprise.business}</p>
              <h2>{surprise.title}</h2>
              <div>
                <span>{surprise.location}</span>
                <span>BHD {surprise.price} total</span>
                <span>
                  {surprise.minGroup}–{surprise.maxGroup} people
                </span>
              </div>
              <button className="primary-button" onClick={() => viewOffer(surprise)}>
                See this deal <Arrow />
              </button>
              <button className="try-again" onClick={pickSurprise}>
                Pick another
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

