export type BusinessPage = "dashboard" | "offers" | "claims" | "profile";
export type Offer = { id: string; title: string; category: string; groupSize: string; price: string; status: "Active" | "Inactive"; amount: number; minGroup: number; maxGroup: number; location: string; description: string; terms: string[] };
export type Claim = {
  reference: string;
  customer: string;
  offer: string;
  groupSize: number;
  status: "Pending" | "Approved" | "Rejected" | "Redeemed";
};