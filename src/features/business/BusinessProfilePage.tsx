import type { FormEvent } from "react";
export function BusinessProfilePage({ profile, updateProfile, saving }: { profile: { name: string; email: string; location: string }; updateProfile: (event: FormEvent<HTMLFormElement>) => void; saving: boolean; }) {
 return (<>

            <p className="business-eyebrow">Business Account</p>
            <h1>Business Profile</h1>
            <p className="business-muted">Manage your business information.</p>
            <div className="business-panel"><form className="business-form" onSubmit={updateProfile} key={`${profile.name}-${profile.email}-${profile.location}`}>
              <label>Business name<input required name="name" defaultValue={profile.name} /></label>
              <label>Contact email<input required name="email" type="email" defaultValue={profile.email} /></label>
              <label>Location<input required name="location" defaultValue={profile.location} /></label>
              <button type="submit" disabled={saving}>{saving ? "Saving…" : "Save Profile"}</button>
            </form></div>
          
 </>);
}
