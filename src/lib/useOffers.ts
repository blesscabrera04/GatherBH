import { useEffect, useState } from "react";
import { supabase } from "./supabase";
import { photos } from "../data/marketplace";
import type { MarketplaceOffer } from "../types";

export function useOffers() {
  const [offers, setOffers] = useState<MarketplaceOffer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const { data, error } = await supabase.from("offers")
          .select("id,title,category,location,price,min_group,max_group,image,description,terms,businesses(name)")
          .eq("is_active", true).order("title");
        if (error) throw error;
        if (!active) return;
        setOffers((data ?? []).map(row => {
          const business = row.businesses as unknown as { name: string } | { name: string }[] | null;
          const category = row.category as MarketplaceOffer["category"];
          return { id: row.id, title: row.title, category, location: row.location,
            business: (Array.isArray(business) ? business[0]?.name : business?.name) ?? "Business",
            price: Number(row.price), minGroup: row.min_group, maxGroup: row.max_group,
            image: row.image || photos[category === "Dining" ? "dining" : category === "Cinema" ? "cinema" : "recreation"],
            description: row.description ?? "", terms: row.terms ?? [] };
        }));
      } catch (e) {
        if (active) setError(e instanceof Error ? e.message : String((e as {message?: string})?.message ?? e));
      } finally { if (active) setLoading(false); }
    }
    void load();
    return () => { active = false; };
  }, []);
  return { offers, loading, error };
}
