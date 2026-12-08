import { supabase } from "../lib/supabase";
import { useState, useEffect } from "react";
import type { ReactNode } from "react";
import type {
  Page,
  AccountType,
  DemoSession,
  MarketplaceOffer,
  CustomerClaim,
} from "../types";

import { marketplaceOffers } from "../data/marketplace";
import { SessionContext } from "../features/auth/SessionContext";
import { AuthPage } from "../features/auth/AuthPage";
import { HomePage } from "../features/public/HomePage";
import { BrowsePage } from "../features/customer/BrowsePage";
import { OfferDetailsPage } from "../features/customer/OfferDetailsPage";
import { ClaimDealPage } from "../features/customer/ClaimDealPage";
import { MyClaimsPage } from "../features/customer/MyClaimsPage";
import { CustomerProfilePage } from "../features/customer/CustomerProfilePage";
import BusinessPortal from "../features/business/BusinessPortal";

export default function App() {
  const [page, setPage] = useState<Page>("home");

  const [session, setSession] =
    useState<DemoSession | null>(null);

  const [authLoading, setAuthLoading] = useState(true);

  const [resumeClaimAfterLogin, setResumeClaimAfterLogin] =
    useState(false);

  const [selectedOffer, setSelectedOffer] =
    useState<MarketplaceOffer>(marketplaceOffers[0]);

  const [claims, setClaims] =
    useState<CustomerClaim[]>([]);

  // Restore authenticated sessions
  useEffect(() => {
    let active = true;
    let revision = 0;

    const restore = async (userId: string | undefined) => {
      const current = ++revision;

      if (!userId) {
        if (active) {
          setSession(null);
          setClaims([]);
          setAuthLoading(false);
        }
        return;
      }

      const { data, error } = await supabase
        .from("profiles")
        .select("role,email")
        .eq("id", userId)
        .single();

      if (!active || current !== revision) return;

      if (
        !error &&
        data &&
        (data.role === "customer" ||
          data.role === "business")
      ) {
        setSession({
          role: data.role,
          email: data.email,
        });

        setPage((previous) =>
          previous === "home"
            ? data.role === "business"
              ? "business"
              : "browse"
            : previous
        );
      } else {
        setSession(null);
      }

      setAuthLoading(false);
    };

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      (event, authSession) => {
        if (event === "SIGNED_OUT") {
          void restore(undefined);
        } else if (
          event === "INITIAL_SESSION" ||
          event === "SIGNED_IN"
        ) {
          setTimeout(() => {
            if (active) {
              void restore(authSession?.user.id);
            }
          }, 0);
        }
      }
    );

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  // Secure logout
  const logout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      window.alert(error.message);
      return;
    }

    setSession(null);
    setClaims([]);
    setResumeClaimAfterLogin(false);
    setPage("home");
    window.scrollTo(0, 0);
  };

  // Protected navigation
  const navigate = (nextPage: Page) => {
    const customerPages: Page[] = [
      "claim",
      "claims",
      "profile",
    ];

    if (
      customerPages.includes(nextPage) &&
      session?.role !== "customer"
    ) {
      if (session?.role === "business") {
        setPage("business");
      } else {
        setResumeClaimAfterLogin(nextPage === "claim");
        setPage("auth");
      }

      window.scrollTo(0, 0);
      return;
    }

    if (
      nextPage === "business" &&
      session?.role !== "business"
    ) {
      setPage(session ? "browse" : "auth");
      window.scrollTo(0, 0);
      return;
    }

    setPage(nextPage);
    window.scrollTo(0, 0);
  };

  // Handle successful authentication
  const login = (role: AccountType, email: string) => {
    setSession({ role, email });
    setClaims([]);

    if (role === "customer" && resumeClaimAfterLogin) {
      setPage("claim");
    } else {
      setPage(role === "business" ? "business" : "browse");
    }

    setResumeClaimAfterLogin(false);
    window.scrollTo(0, 0);
  };

  // Temporary claim handling until Phase 3
  const addClaim = (claim: CustomerClaim) => {
    setClaims((current) => [claim, ...current]);
  };

  if (authLoading) {
    return <main>Loading your account...</main>;
  }

  const needsCustomer = [
    "claim",
    "claims",
    "profile",
  ].includes(page);

  const needsBusiness = page === "business";

  let content: ReactNode;

  if (
    (needsCustomer && session?.role !== "customer") ||
    (needsBusiness && session?.role !== "business")
  ) {
    content = (
      <AuthPage
        onBack={() => navigate("home")}
        onLogin={login}
      />
    );
  } else if (page === "home") {
    content = (
      <HomePage
        onNavigate={navigate}
        onChoose={(offer) => {
          setSelectedOffer(offer);
          navigate("details");
        }}
      />
    );
  } else if (page === "auth") {
    content = (
      <AuthPage
        onBack={() => navigate("home")}
        onLogin={login}
      />
    );
  } else if (page === "business") {
    content = (
      <BusinessPortal
        onHome={logout}
        accountEmail={session?.email ?? ""}
      />
    );
  } else if (page === "browse") {
    content = (
      <BrowsePage
        onNavigate={navigate}
        onSelect={setSelectedOffer}
      />
    );
  } else if (page === "details") {
    content = (
      <OfferDetailsPage
        offer={selectedOffer}
        onNavigate={navigate}
      />
    );
  } else if (page === "claim") {
    content = (
      <ClaimDealPage
        offer={selectedOffer}
        onNavigate={navigate}
        onCreateClaim={addClaim}
      />
    );
  } else if (page === "profile") {
    content = (
      <CustomerProfilePage
        email={session?.email ?? ""}
        onNavigate={navigate}
      />
    );
  } else {
    content = (
      <MyClaimsPage
        claims={claims}
        onNavigate={navigate}
        onSelectOffer={setSelectedOffer}
      />
    );
  }

  return (
    <SessionContext.Provider value={{ session, logout }}>
      {content}
    </SessionContext.Provider>
  );
}