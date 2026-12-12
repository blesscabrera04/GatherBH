import { useState, useEffect } from "react";
import type { FormEvent } from "react";
import { supabase } from "../../lib/supabase";
import type { BusinessPage, Offer, Claim } from "./businessData";
import "../../styles/business.css";
import { DashboardPage } from "./DashboardPage";
import { ManageOffersPage } from "./ManageOffersPage";
import { CustomerClaimsPage } from "./CustomerClaimsPage";
import { BusinessProfilePage } from "./BusinessProfilePage";
export default function BusinessPortal({ onHome, accountEmail }: { onHome: () => void; accountEmail: string }) {
  const [page, setPage] = useState<BusinessPage>("dashboard");
  const [offers, setOffers] = useState<Offer[]>([]);
  const [claims, setClaims] = useState<Claim[]>([]);
  const [notice, setNotice] = useState("");
  const [profile, setProfile] = useState({ name: "", email: accountEmail, location: "" });
  const [businessId, setBusinessId] = useState<string | null>(null);
  const [ownerId, setOwnerId] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [saving, setSaving] = useState(false);
  const [profileError, setProfileError] = useState("");

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const { data: { user }, error: authError } = await supabase.auth.getUser();
        if (authError || !user) throw authError ?? new Error("Please log in again.");
        const { data, error } = await supabase.from("businesses")
          .select("id,name,email,location").eq("owner_id", user.id).maybeSingle();
        if (error) throw error;
        if (!active) return;
        setOwnerId(user.id);
        if (data) {
          setBusinessId(data.id);
          setProfile({ name: data.name, email: data.email ?? accountEmail, location: data.location });
        }
        setReady(true);
      } catch (error) {
        if (active) setProfileError(error instanceof Error ? error.message : "Could not load business profile. Refresh to retry.");
      }
    }
    void load();
    return () => { active = false; };
  }, [accountEmail]);

  function changePage(nextPage: BusinessPage) {
    setPage(nextPage);
    setNotice("");
  }

  const [busy, setBusy] = useState(false);
  const [dataError, setDataError] = useState("");
  function message(error: unknown) { return error && typeof error === "object" && "message" in error ? String(error.message) : String(error); }
  async function loadRecords(id: string) {
    const { data, error } = await supabase.from("offers").select("*").eq("business_id", id).order("created_at", {ascending:false});
    if (error) throw error;
    const rows = data ?? [];
    setOffers(rows.map(o=>({id:o.id,title:o.title,category:o.category,groupSize:`${o.min_group}–${o.max_group}`,price:`BHD ${Number(o.price).toFixed(3)}`,status:o.is_active ? "Active" : "Inactive",amount:Number(o.price),minGroup:o.min_group,maxGroup:o.max_group,location:o.location,description:o.description ?? "",terms:o.terms ?? []})));
    if (!rows.length) { setClaims([]); return; }
    const { data: requests, error: claimError } = await supabase.from("claims").select("reference,customer_id,offer_id,participants,status").in("offer_id",rows.map(o=>o.id)).order("created_at",{ascending:false});
    if (claimError) throw claimError;
    setClaims((requests ?? []).map(c=>({reference:c.reference,customer:`Customer ${String(c.customer_id).slice(0,8)}`,offer:rows.find(o=>o.id===c.offer_id)?.title ?? "Offer",groupSize:c.participants,status:c.status})));
  }
  useEffect(()=>{
    if (!businessId) return;
    setDataError("");
    void loadRecords(businessId).catch(e=>setDataError(message(e)));
  },[businessId,page]);
  async function saveOffer(event: FormEvent<HTMLFormElement>, id?: string): Promise<boolean> {
    event.preventDefault();
    if (!businessId || busy) return false;
    const data = new FormData(event.currentTarget);
    const title=String(data.get("title") ?? "").trim(), category=String(data.get("category")), price=Number(data.get("price")), min_group=Number(data.get("minGroup")), max_group=Number(data.get("maxGroup")), location=String(data.get("location") ?? "").trim() || profile.location, description=String(data.get("description") ?? "").trim(), terms=String(data.get("terms") ?? "").split("\n").map(t=>t.trim()).filter(Boolean);
    if (!title || !location || !description || !["Dining","Cinema","Recreation"].includes(category) || !Number.isFinite(price) || price<=0 || !Number.isInteger(min_group) || !Number.isInteger(max_group) || min_group<2 || max_group<min_group) {setNotice("Enter valid offer details and a maximum group size at least as large as the minimum.");return false;}
    setBusy(true);setNotice("");
    try {
      const values={title,category,price,min_group,max_group,location,description,terms};
      const query=id ? supabase.from("offers").update(values).eq("id",id).eq("business_id",businessId) : supabase.from("offers").insert({...values,business_id:businessId,is_active:true});
      const {error}=await query.select("id").single(); if(error) throw error;
      setNotice(id ? "Offer updated." : "Offer published.");
      await loadRecords(businessId).catch(e=>setDataError(message(e)));return true;
    } catch(e){setNotice(message(e));return false;} finally{setBusy(false);}
  }
  async function toggleOffer(offer: Offer) {
    if(!businessId || busy)return;setBusy(true);setNotice("");
    try {const {error}=await supabase.from("offers").update({is_active:offer.status!=="Active"}).eq("id",offer.id).eq("business_id",businessId).select("id").single();if(error)throw error;setNotice("Offer status updated.");await loadRecords(businessId);}catch(e){setNotice(message(e));}finally{setBusy(false);}
  }
 async function updateClaim(reference: string, status: Claim["status"]) {
  if (!businessId || busy || status === "Pending") return;

  const expectedStatus = status === "Redeemed" ? "Approved" : "Pending";

  setBusy(true);
  setNotice("");

  try {
    const { error } = await supabase
      .from("claims")
      .update({ status })
      .eq("reference", reference)
      .eq("status", expectedStatus)
      .select("reference")
      .single();

    if (error) throw error;

    setNotice(`Claim marked ${status.toLowerCase()}.`);
    await loadRecords(businessId);
  } catch (e) {
    setNotice(message(e));
  } finally {
    setBusy(false);
  }
}

  async function updateProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ready || !ownerId || saving) return;
    const data = new FormData(event.currentTarget);
    const next = { name: String(data.get("name") ?? "").trim(), email: String(data.get("email") ?? "").trim(), location: String(data.get("location") ?? "").trim() };
    if (!next.name || !next.email || !next.location) { setNotice("Please complete every field."); return; }
    setSaving(true);
    setNotice("");
    try {
      const query = businessId
        ? supabase.from("businesses").update(next).eq("id", businessId).eq("owner_id", ownerId)
        : supabase.from("businesses").insert({ ...next, owner_id: ownerId });
      const { data: saved, error } = await query.select("id,name,email,location").single();
      if (error) throw error;
      setBusinessId(saved.id);
      setProfile({ name: saved.name, email: saved.email ?? "", location: saved.location });
      setNotice("Business profile saved successfully.");
    } catch (error) {
      setNotice(error && typeof error === "object" && "message" in error ? String(error.message) : "Could not save profile.");
    } finally { setSaving(false); }
  }

  return (
    <div className="business-app">
      <header className="business-header">
        <div>
          <span className="business-brand">GatherBH</span>
          <span className="business-subtitle">Business Account · {accountEmail}</span>
        </div>
        <button className="business-home" type="button" onClick={onHome}>Log Out</button>
      </header>
      <div className="business-layout">
        <nav className="business-nav" aria-label="Business dashboard navigation">
          {(["dashboard", "offers", "claims", "profile"] as BusinessPage[]).map((item) => (
            <button key={item} type="button" className={page === item ? "selected" : ""} onClick={() => changePage(item)} aria-current={page === item ? "page" : undefined}>
              {item === "dashboard" ? "Dashboard" : item === "offers" ? "Manage Offers" : item === "claims" ? "Customer Claims" : "Business Profile"}
            </button>
          ))}
        </nav>
        <main className="business-main">
          {page === "dashboard" && <DashboardPage offers={offers} claims={claims} changePage={changePage} />}
          {page === "offers" && <ManageOffersPage offers={offers} saveOffer={saveOffer} toggleOffer={toggleOffer} busy={busy} ready={!!businessId} />}
          {page === "claims" && <CustomerClaimsPage claims={claims} updateClaim={updateClaim} busy={busy} />}
          {page === "profile" && (ready ? <BusinessProfilePage profile={profile} updateProfile={updateProfile} saving={saving} /> : <p role="status">{profileError || "Loading business profile…"}</p>)}
          {dataError && <p role="alert">{dataError}</p>}
          <p role="status" aria-live="polite" className="business-notice">{notice}</p>
          <p className="business-disclaimer">Business profiles, offers and claims are stored in the database.</p>
        </main>
      </div>
    </div>
  );
}
