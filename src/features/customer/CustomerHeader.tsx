import { useState } from "react";
import { useDemoSession } from "../auth/SessionContext";
import { Logo } from "../../components/Icons";
import type { Page } from "../../types";
export function CustomerHeader({ page, onNavigate }: { page: Page; onNavigate: (page: Page) => void }) {
  const [open, setOpen] = useState(false);
  const { session, logout } = useDemoSession();
  const go = (nextPage: Page) => {
    setOpen(false);
    onNavigate(nextPage);
  };
  return (
    <header className="customer-header">
      <div className="customer-nav section-shell">
        <Logo onClick={() => go("home")} />
        <nav className={open ? "open" : ""} aria-label="Customer navigation">
          <button className={page === "home" ? "active" : ""} onClick={() => go("home")}>Home</button>
          <button
            className={["browse", "details", "claim"].includes(page) ? "active" : ""}
            onClick={() => go("browse")}
          >
            Explore Deals
          </button>
          {session?.role === "customer" && <>
            <button className={page === "claims" ? "active" : ""} onClick={() => go("claims")}>My Claims</button>
            <button className={page === "profile" ? "active" : ""} onClick={() => go("profile")}>My Profile</button>
          </>}
        </nav>
        {session?.role === "customer" ? (
          <div className="customer-session-controls">
            <button className="customer-account" onClick={() => go("profile")}>
              <span>{session.email.slice(0, 2).toUpperCase()}</span>
              <div><strong>{session.email.split("@")[0]}</strong><small>Customer Account</small></div>
            </button>
            <button className="customer-logout" type="button" onClick={logout}>Log Out</button>
          </div>
        ) : <button className="customer-logout" onClick={() => go("auth")}>Login / Sign Up</button>}
        <button
          className={`menu-button ${open ? "open" : ""}`}
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}

