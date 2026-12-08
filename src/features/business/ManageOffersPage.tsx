import { useState } from "react";
import type { FormEvent } from "react";
import type { Offer } from "./businessData";
export function ManageOffersPage({ offers, saveOffer, toggleOffer, busy, ready }: { offers: Offer[]; saveOffer: (event: FormEvent<HTMLFormElement>, id?: string) => Promise<boolean>; toggleOffer: (offer: Offer) => Promise<void>; busy: boolean; ready: boolean }) {
 const [editing,setEditing] = useState<Offer | null>(null);
 return <>
 <p className="business-eyebrow">Business Account</p><h1>Manage Offers</h1><p className="business-muted">Create and manage your group offers.</p>
 {!ready && <p role="status">Save your business profile before managing offers.</p>}
 <div className="business-panel"><h2>Your Offers</h2><div className="business-table-wrap"><table><thead><tr><th>Offer</th><th>Category</th><th>Group Size</th><th>Price</th><th>Status</th><th>Action</th></tr></thead><tbody>
 {offers.map(offer => <tr key={offer.id}><td>{offer.title}</td><td>{offer.category}</td><td>{offer.groupSize}</td><td>{offer.price}</td><td><span className={`business-status ${offer.status.toLowerCase()}`}>{offer.status}</span></td><td><div className="business-inline-actions"><button className="business-small" type="button" disabled={busy} onClick={()=>setEditing(offer)}>Edit</button><button className="business-small" type="button" disabled={busy} onClick={()=>void toggleOffer(offer)}>{offer.status === "Active" ? "Deactivate" : "Activate"}</button></div></td></tr>)}
 {!offers.length && <tr><td colSpan={6}>No offers yet.</td></tr>}</tbody></table></div></div>
 <div className="business-panel"><h2>{editing ? "Edit Offer" : "Add Offer"}</h2><form key={editing?.id ?? "new"} className="business-form" onSubmit={async event=>{const form=event.currentTarget; if(await saveOffer(event,editing?.id)){form.reset();setEditing(null);}}}>
 <label>Offer title<input required name="title" defaultValue={editing?.title} /></label>
 <label>Category<select name="category" defaultValue={editing?.category ?? "Dining"}><option>Dining</option><option>Cinema</option><option>Recreation</option></select></label>
 <label>Total price (BHD)<input required name="price" type="number" min="0.01" step="0.001" defaultValue={editing?.amount} /></label>
 <label>Minimum group size<input required name="minGroup" type="number" min="2" step="1" defaultValue={editing?.minGroup ?? 4}/></label>
 <label>Maximum group size<input required name="maxGroup" type="number" min="2" step="1" defaultValue={editing?.maxGroup ?? 8}/></label>
 <label>Location<input name="location" placeholder="Defaults to business location" defaultValue={editing?.location}/></label>
 <label>Description<textarea required name="description" defaultValue={editing?.description}/></label>
 <label>Terms (one per line)<textarea name="terms" defaultValue={editing?.terms.join("\n")}/></label>
 <button type="submit" disabled={busy || !ready}>{busy ? "Saving…" : editing ? "Save Changes" : "Add Offer"}</button>{editing && <button type="button" disabled={busy} onClick={()=>setEditing(null)}>Cancel</button>}
 </form></div></>;
}
