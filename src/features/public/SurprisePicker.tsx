import { useMemo, useState } from "react";
import type { MarketplaceOffer, Page } from "../../types";


type Props = {
  offers: MarketplaceOffer[];
  onChoose: (offer: MarketplaceOffer) => void;
  onNavigate: (page: Page) => void;
};

export function SurprisePicker({ onChoose, onNavigate, offers: marketplaceOffers }: Props) {
  const [groupSize, setGroupSize] = useState(4);
  const [budget, setBudget] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [result, setResult] = useState<MarketplaceOffer | null>(null);
  const [hasShuffled, setHasShuffled] = useState(false);

  const locations = useMemo(() =>
    [...new Set(marketplaceOffers.map((offer) => offer.location))].sort(), [marketplaceOffers]
  );

  const matches = useMemo(() => marketplaceOffers.filter((offer) =>
    groupSize >= offer.minGroup &&
    groupSize <= offer.maxGroup &&
    (!budget || offer.price <= Number(budget)) &&
    (!category || offer.category === category) &&
    (!location || offer.location === location)
  ), [groupSize, budget, category, location, marketplaceOffers]);

  function shuffle() {
    setHasShuffled(true);
    if (!matches.length) {
      setResult(null);
      return;
    }
    const alternatives = matches.length > 1 && result
      ? matches.filter((offer) => offer.id !== result.id)
      : matches;
    const next = alternatives[Math.floor(Math.random() * alternatives.length)];
    setResult(next);
  }

  function changePreferences() {
    setResult(null);
    setHasShuffled(false);
  }

  return (
    <section id="surprise-picker" className="surprise-section section-shell section-space" aria-labelledby="surprise-heading">
      <div className="surprise-panel">
        <div className="eyebrow"><span /> For the indecisive crew</div>
        <h2 id="surprise-heading">Can't decide? We'll pick for you.</h2>
        <p className="surprise-intro">Tell us a little about your group, then shuffle for a fun idea. No account needed to explore.</p>
        <div className="surprise-quick" aria-label="Quick group sizes">
          <span>Quick pick:</span>
          {[2, 4, 6, 8].map((size) => (
            <button key={size} type="button" aria-pressed={groupSize === size} onClick={() => { setGroupSize(size); changePreferences(); }}>
              {size} people
            </button>
          ))}
        </div>
        <div className="surprise-fields">
          <label>How many people?
            <input type="number" min="1" max="100" value={groupSize} onChange={(e) => { setGroupSize(Math.max(1, Math.min(100, Number(e.target.value) || 1))); changePreferences(); }} />
          </label>
          <label>Maximum total budget (BHD)
            <input type="number" min="0" step="1" placeholder="Any budget" value={budget} onChange={(e) => { setBudget(e.target.value); changePreferences(); }} />
          </label>
          <label>What are you in the mood for?
            <select value={category} onChange={(e) => { setCategory(e.target.value); changePreferences(); }}>
              <option value="">Surprise me — anything!</option>
              <option value="Dining">Dining</option>
              <option value="Cinema">Cinema</option>
              <option value="Recreation">Recreation</option>
            </select>
          </label>
          <label>Location
            <select value={location} onChange={(e) => { setLocation(e.target.value); changePreferences(); }}>
              <option value="">Anywhere in Bahrain</option>
              {locations.map((place) => <option key={place} value={place}>{place}</option>)}
            </select>
          </label>
        </div>
        <p className="surprise-match-count" aria-live="polite">{matches.length} matching {matches.length === 1 ? "idea" : "ideas"} for your group</p>
        <button type="button" className="primary-button surprise-shuffle" onClick={shuffle}>
          ↝ {hasShuffled ? "Shuffle again" : "Surprise Me!"}
        </button>
        {hasShuffled && !result && (
          <div className="surprise-empty" role="status">
            <strong>No matching group deals yet.</strong>
            <p>Try a larger budget, another location, or a different group size.</p>
          </div>
        )}
        {result && (
          <div className="surprise-result" aria-live="polite">
            <img src={result.image} alt={result.title} />
            <div className="surprise-result-content">
              <span className="surprise-result-tag">Your surprise pick · {result.category}</span>
              <h3>{result.title}</h3>
              <p>{result.business} · {result.location}, Bahrain</p>
              <p><strong>BHD {result.price}</strong> for the group · {result.minGroup}–{result.maxGroup} people</p>
              <div className="surprise-result-actions">
                <button type="button" className="primary-button" onClick={() => onChoose(result)}>See details</button>
                <button type="button" className="secondary-button" onClick={shuffle}>Try another ↻</button>
              </div>
              <small>Want to claim this deal? You can sign in after viewing its details.</small>
            </div>
          </div>
        )}
        <p className="surprise-all-deals">Want to decide yourself? <button type="button" onClick={() => onNavigate("browse")}>Browse all deals</button></p>
      </div>
    </section>
  );
}
