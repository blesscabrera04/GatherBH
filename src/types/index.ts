export type Page = "home" | "auth" | "browse" | "details" | "claim" | "claims" | "profile" | "business";
export type AuthMode = "login" | "register";
export type AccountType = "customer" | "business";
export type DemoSession = { role: AccountType; email: string };
export type Category = "Dining" | "Cinema" | "Recreation";
export type ClaimStatus = "Pending" | "Approved" | "Rejected" | "Redeemed";

export type MarketplaceOffer = {
  id: string;
  business: string;
  title: string;
  category: Category;
  location: string;
  price: number;
  minGroup: number;
  maxGroup: number;
  image: string;
  description: string;
  terms: string[];
};

export type CustomerClaim = {
  reference: string;
  offerId: string;
  activity: string;
  business: string;
  participants: number;
  date: string;
  status: ClaimStatus;
};

