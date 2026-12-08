import { useState, useMemo } from "react";
import type { Page, MarketplaceOffer } from "../../types";
import { useOffers } from "../../lib/useOffers";
import { SurprisePicker } from "./SurprisePicker";
import { photos, categories } from "../../data/marketplace";
import { Icon, Arrow, SearchIcon, UsersIcon, Logo } from "../../components/Icons";
function Header({ onNavigate }: { onNavigate: (page: Page) => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const goTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="site-header">
      <div className="nav-shell">
        <Logo />
        <nav className={`nav-links ${menuOpen ? "open" : ""}`} aria-label="Main navigation">
          <button onClick={() => onNavigate("home")}>Home</button>
          <button onClick={() => onNavigate("browse")}>Explore Deals</button>
          <button onClick={() => goTo("how-it-works")}>How It Works</button>
          <button className="mobile-login" onClick={() => onNavigate("auth")}>
            Login / Sign Up
          </button>
        </nav>
        <button className="login-button" onClick={() => onNavigate("auth")}>
          Login / Sign Up <Arrow />
        </button>
        <button
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          className={`menu-button ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}

function Hero({ onExplore }: { onExplore: () => void }) {
  const surprise = () => document.getElementById("surprise-picker")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="hero section-shell" id="home">
      <div className="hero-copy">
        <div className="eyebrow">
          <span /> Bahrain’s group activity guide
        </div>
        <h1>
          Better plans.
          <br />
          Better deals.
          <br />
          <em>Better together.</em>
        </h1>
        <p>
          Discover exciting group activities, compare exclusive deals, and make every outing
          unforgettable.
        </p>
        <div className="hero-actions">
          <button className="primary-button" onClick={onExplore}>
            Explore Deals <Arrow />
          </button>
          <button className="secondary-button" onClick={surprise}>
            <Icon>
              <path
                d="M12 3l1.1 3.9L17 8l-3.9 1.1L12 13l-1.1-3.9L7 8l3.9-1.1L12 3ZM18.5 13l.7 2.3 2.3.7-2.3.7-.7 2.3-.7-2.3-2.3-.7 2.3-.7.7-2.3ZM5.5 14l.8 2.7 2.7.8-2.7.8L5.5 21l-.8-2.7-2.7-.8 2.7-.8.8-2.7Z"
                fill="currentColor"
              />
            </Icon>
            Surprise Me
          </button>
        </div>
        <div className="hero-proof">
          <div className="avatar-stack">
            {[photos.celebration, photos.dining, photos.cinema].map((src) => (
              <img alt="" key={src} src={src} />
            ))}
            <span>+2k</span>
          </div>
          <p>
            <strong>4.9</strong> average rating
            <br />
            <span>from happy group planners</span>
          </p>
        </div>
      </div>

      <div className="hero-collage" aria-label="Friends enjoying activities together">
        <span className="hero-sticker" aria-hidden="true">✦ MADE FOR THE CREW</span>
        <div className="collage-main">
          <img alt="Friends enjoying dinner together" src={photos.dining} />
          <span className="photo-label">Dinner with the whole crew</span>
        </div>
        <div className="collage-side top">
          <img alt="Friends enjoying cinema snacks" src={photos.cinema} />
        </div>
        <div className="collage-side bottom">
          <img alt="Colourful bowling alley" src={photos.recreation} />
        </div>
        <div className="floating-deal">
          <span>Group deal</span>
          <strong>Save up to 35%</strong>
          <small>when you book together</small>
        </div>
        <div className="lavender-orbit" />
      </div>
    </section>
  );
}

function SearchBar({ query, setQuery }: { query: string; setQuery: (value: string) => void }) {
  return (
    <div className="search-wrap">
      <div className="search-bar">
        <SearchIcon />
        <input
          aria-label="Search activities"
          onChange={(event) => setQuery(event.target.value)}
          placeholder="What would your group love to do?"
          value={query}
        />
        <button
          onClick={() => document.getElementById("deals")?.scrollIntoView({ behavior: "smooth" })}
        >
          Search activities
        </button>
      </div>
      <div className="quick-search">
        <span>Popular:</span>
        {["Brunch", "Movie night", "Bowling"].map((item) => (
          <button key={item} onClick={() => setQuery(item)}>
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}

function Categories({ setQuery, offers }: { setQuery: (value: string) => void; offers: MarketplaceOffer[] }) {
  return (
    <section className="section-shell section-space">
      <div className="section-heading">
        <div>
          <div className="eyebrow">
            <span /> Explore by mood
          </div>
          <h2>Something for every group</h2>
        </div>
        <p>
          From laid-back dinners to competitive nights out, find a plan everyone will say yes to.
        </p>
      </div>
      <div className="category-grid">
        {categories.map((category, index) => (
          <button
            className="category-card"
            key={category.title}
            onClick={() => {
              setQuery(category.title);
              document.getElementById("deals")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <img alt={`${category.title} group activity`} src={category.image} />
            <div className="category-overlay" />
            <span className="category-number">0{index + 1}</span>
            <div className="category-content">
              <small>{offers.filter(offer => offer.category === category.title).length} offers</small>
              <h3>{category.title}</h3>
              <p>{category.description}</p>
            </div>
            <span className="category-arrow">
              <Arrow />
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

function Deals({ query, setQuery, offers, onChoose }: { query: string; setQuery: (value: string) => void; offers: MarketplaceOffer[]; onChoose: (offer: MarketplaceOffer) => void }) {
  const [saved, setSaved] = useState<string[]>([]);

  const visibleDeals = useMemo(() => {
    const normalized = query.toLowerCase().trim();
    return offers.filter(offer => !normalized || `${offer.title} ${offer.business} ${offer.category} ${offer.location} ${offer.description}`.toLowerCase().includes(normalized)).map(offer => ({ ...offer, venue: offer.business, group: `${offer.minGroup}–${offer.maxGroup} people`, badge: "Group offer" }));
  }, [query, offers]);

  return (
    <section className="deals-section" id="deals">
      <div className="section-shell">
        <div className="section-heading deals-heading">
          <div>
            <div className="eyebrow light">
              <span /> Handpicked for your crew
            </div>
            <h2>Featured group offers</h2>
          </div>
          <button onClick={() => setQuery("")}>
            View all offers <Arrow />
          </button>
        </div>
        {visibleDeals.length === 0 ? (
          <div className="empty-state">
            <h3>No exact matches yet</h3>
            <p>Try dining, cinema, or recreation to see our featured offers.</p>
            <button className="primary-button" onClick={() => setQuery("")}>
              Show all deals
            </button>
          </div>
        ) : (
          <div className="deals-grid">
            {visibleDeals.map((deal) => (
              <article className="deal-card" key={deal.id}>
                <div className="deal-image">
                  <img alt={deal.title} src={deal.image} />
                  <span className="deal-badge">{deal.badge}</span>
                  <button
                    aria-label={`${saved.includes(deal.title) ? "Remove" : "Save"} ${deal.title}`}
                    className={`heart ${saved.includes(deal.title) ? "saved" : ""}`}
                    onClick={() =>
                      setSaved((current) =>
                        current.includes(deal.title)
                          ? current.filter((title) => title !== deal.title)
                          : [...current, deal.title],
                      )
                    }
                  >
                    <Icon>
                      <path
                        d="M20.8 5.8a5.2 5.2 0 0 0-7.4 0L12 7.2l-1.4-1.4a5.2 5.2 0 1 0-7.4 7.4L12 22l8.8-8.8a5.2 5.2 0 0 0 0-7.4Z"
                        fill={saved.includes(deal.title) ? "currentColor" : "none"}
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.6"
                      />
                    </Icon>
                  </button>
                </div>
                <div className="deal-body">
                  <div className="deal-meta">
                    <span>{deal.category}</span>
                    <span>
                      <UsersIcon /> {deal.group}
                    </span>
                  </div>
                  <h3>{deal.title}</h3>
                  <p>{deal.venue}</p>
                  <div className="deal-footer">
                    <div>
                      <small>Group price</small>
                      <strong>BHD {deal.price.toFixed(2)}</strong>
                      
                    </div>
                    <button onClick={() => onChoose(deal)}>
                      View offer <Arrow />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Explore",
      text: "Browse activities and deals curated for groups across Bahrain.",
    },
    {
      number: "02",
      title: "Choose",
      text: "Compare the details and find the offer that fits your whole crew.",
    },
    {
      number: "03",
      title: "Claim",
      text: "Secure your deal in a few taps, then show up and enjoy together.",
    },
  ];
  return (
    <section className="how-section section-shell" id="how-it-works">
      <div className="how-intro">
        <div className="eyebrow">
          <span /> Simple by design
        </div>
        <h2>
          Your next great plan,
          <br />
          sorted in minutes.
        </h2>
        <p>
          No endless group chats. No hunting across apps. Gather BH brings the best group
          experiences into one beautiful place.
        </p>
        <div className="mini-stat">
          <strong>54+</strong>
          <span>
            group offers
            <br />
            across Bahrain
          </span>
        </div>
      </div>
      <div className="steps">
        {steps.map((step, index) => (
          <div className="step" key={step.number}>
            <span className="step-number">{step.number}</span>
            <div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
            {index < steps.length - 1 && <div className="step-line" />}
          </div>
        ))}
      </div>
    </section>
  );
}

function Footer({ onAuth }: { onAuth: () => void }) {
  return (
    <footer>
      <div className="footer-cta section-shell">
        <div>
          <span>Ready when your group is</span>
          <h2>
            Make this week one
            <br />
            to remember.
          </h2>
        </div>
        <button
          className="footer-button"
          onClick={() => document.getElementById("deals")?.scrollIntoView({ behavior: "smooth" })}
        >
          Find your next plan <Arrow />
        </button>
      </div>
      <div className="footer-main">
        <div className="section-shell footer-grid">
          <div className="footer-brand">
            <Logo light />
            <p>
              Bahrain’s home for better group plans, exclusive offers, and time well spent together.
            </p>
          </div>
          <div>
            <h3>Discover</h3>
            <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Home</button>
            <button
              onClick={() =>
                document.getElementById("deals")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Explore deals
            </button>
            <button
              onClick={() =>
                document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              How it works
            </button>
          </div>
          <div>
            <h3>For business</h3>
            <button onClick={onAuth}>List your business</button>
            <button onClick={onAuth}>Partner login</button>
            <button>Support</button>
          </div>
          <div>
            <h3>Stay in the loop</h3>
            <p>Fresh plans and group deals, delivered.</p>
            <div className="newsletter">
              <input aria-label="Email for newsletter" placeholder="Your email" type="email" />
              <button aria-label="Subscribe">
                <Arrow />
              </button>
            </div>
          </div>
        </div>
        <div className="section-shell footer-bottom">
          <span>© 2026 Gather BH. Made in Bahrain.</span>
          <span>Privacy &nbsp;&nbsp; Terms</span>
        </div>
      </div>
    </footer>
  );
}

export function HomePage({ onNavigate, onChoose }: { onNavigate: (page: Page) => void; onChoose: (offer: MarketplaceOffer) => void }) {
  const { offers, loading, error } = useOffers();
  const [query, setQuery] = useState("");
  const explore = () => onNavigate("browse");
  return (
    <>
      <Header onNavigate={onNavigate} />
      <main>
        <Hero onExplore={explore} />
        <div className="section-shell">
          <SearchBar query={query} setQuery={setQuery} />
        </div>
        <SurprisePicker offers={offers} onChoose={onChoose} onNavigate={onNavigate} />
        <Categories setQuery={setQuery} offers={offers} />
        {loading && <p role="status">Loading offers…</p>}
        {error && <p role="alert">Unable to load offers: {error}</p>}
        {!loading && !error && <Deals query={query} setQuery={setQuery} offers={offers} onChoose={onChoose} />}
        <HowItWorks />
      </main>
      <Footer onAuth={() => onNavigate("auth")} />
    </>
  );
}

