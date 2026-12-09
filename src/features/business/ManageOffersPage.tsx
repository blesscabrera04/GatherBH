import { useState } from "react";
import type { FormEvent } from "react";
import type { Offer } from "./businessData";
export function ManageOffersPage({ offers, saveOffer, toggleOffer, busy, ready }: { offers: Offer[]; saveOffer: (event: FormEvent<HTMLFormElement>, id?: string) => Promise<boolean>; toggleOffer: (offer: Offer) => Promise<void>; busy: boolean; ready: boolean }) {
 const [editing,setEditing] = useState<Offer | null>(null);
 return <>
 <p className="business-eyebrow">Business Account</p><h1>Manage Offers</h1><p className="business-muted">Create and manage your group offers.</p>
 {!ready && <p role="status">Save your business profile before managing offers.</p>}
 <div className="business-panel"><h2>Your Offers</h2><div className="business-table-wrap"><table role="table"><thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Offer</th><th role="columnheader" scope="col">Category</th><th role="columnheader" scope="col">Group Size</th><th role="columnheader" scope="col">Price</th><th role="columnheader" scope="col">Status</th><th role="columnheader" scope="col">Action</th></tr></thead><tbody role="rowgroup">
 {offers.map(offer => <tr role="row" key={offer.id}><td role="cell" data-label="Offer">{offer.title}</td><td role="cell" data-label="Category">{offer.category}</td><td role="cell" data-label="Group size">{offer.groupSize}</td><td role="cell" data-label="Price">{offer.price}</td><td role="cell" data-label="Status"><span className={`business-status ${offer.status.toLowerCase()}`}>{offer.status}</span></td><td role="cell" data-label="Actions"><div className="business-inline-actions"><button className="business-small" type="button" disabled={busy} onClick={()=>setEditing(offer)}>Edit</button><button className="business-small" type="button" disabled={busy} onClick={()=>void toggleOffer(offer)}>{offer.status === "Active" ? "Deactivate" : "Activate"}</button></div></td></tr>)}
 {!offers.length && <tr role="row"><td role="cell" colSpan={6}>No offers yet.</td></tr>}</tbody></table></div></div>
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
