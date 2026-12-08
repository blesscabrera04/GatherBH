import type { Page } from "../../types";
import { useDemoSession } from "../auth/SessionContext";
import { CustomerHeader } from "./CustomerHeader";
export function CustomerProfilePage({ onNavigate, email }: { onNavigate: (page: Page) => void; email: string }) {
  const { logout } = useDemoSession();
  return (
    <>
      <CustomerHeader page="profile" onNavigate={onNavigate} />
      <main className="customer-profile-page section-shell">
        <p className="business-eyebrow">Customer Account</p>
        <h1>My Profile</h1>
        <p>Welcome to your GatherBH customer account.</p>
        <div className="customer-profile-card">
          <h2>Account Information</h2>
          <label>Email address<input readOnly value={email} /></label>
          <label>Account type<input readOnly value="Customer" /></label>
          <p className="customer-profile-note">This is a demo account. Real account details will be stored after Supabase integration.</p>
          <div className="customer-profile-actions">
            <button onClick={() => onNavigate("browse")}>Explore Deals</button>
            <button onClick={() => onNavigate("claims")}>My Claims</button>
            <button onClick={logout}>Log Out</button>
          </div>
        </div>
      </main>
    </>
  );
}

