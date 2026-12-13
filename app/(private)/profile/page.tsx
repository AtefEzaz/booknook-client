"use client";
import { useState } from "react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { uploadImage } from "@/lib/imgbb";
import { errMsg } from "@/lib/api";
import PageTitle from "@/components/PageTitle";
import SectionHeading from "@/components/SectionHeading";

export default function ProfilePage() {
  const { data: session } = authClient.useSession();
  const [editing, setEditing] = useState(false);
  const [busy, setBusy] = useState(false);
  if (!session) return null;
  const u = session.user;

  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const file = fd.get("photo") as File;
    setBusy(true);
    try {
      let image = u.image ?? undefined;
      if (file && file.size > 0) image = await uploadImage(file);
      const { error } = await authClient.updateUser({
        name: String(fd.get("name")).trim(),
        image,
        phone: String(fd.get("phone")).trim(),
        address: String(fd.get("address")).trim(),
        city: String(fd.get("city")).trim(),
        bio: String(fd.get("bio")).trim(),
      });
      if (error) {
        toast.error(error.message || "Could not update your profile.");
        return;
      }
      toast.success("Profile updated.");
      setEditing(false);
    } catch (err) {
      toast.error(errMsg(err));
    } finally {
      setBusy(false);
    }
  }

  const rows = [
    { label: "Email", value: u.email },
    { label: "Phone", value: u.phone },
    { label: "City", value: u.city },
    { label: "Address", value: u.address },
    { label: "About", value: u.bio },
  ];

  return (
    <section className="mx-auto w-full max-w-2xl px-5 py-12">
      <PageTitle title="My Profile" />
      <SectionHeading eyebrow="Member card" title="My Profile" />

      <div className="catalog-card p-6">
        <div className="flex items-center gap-6">
          <div className="avatar">
            <div className="w-24 rounded-full border-2 border-brass">
              {u.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={u.image} alt={u.name} referrerPolicy="no-referrer" />
              ) : (
                <span className="flex h-full w-full items-center justify-center bg-primary font-display text-3xl text-primary-content">
                  {u.name.charAt(0).toUpperCase()}
                </span>
              )}
            </div>
          </div>
          <div className="flex-1">
            <h2 className="font-display text-2xl font-semibold">{u.name}</h2>
            <p className="text-base-content/70">{u.email}</p>
          </div>
          {!editing && (
            <button
              className="btn btn-outline btn-sm"
              onClick={() => setEditing(true)}
            >
              Edit Profile
            </button>
          )}
        </div>

        <div className="double-rule my-6 w-full" />

        {editing ? (
          <form onSubmit={save} className="grid gap-4 md:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-sm font-medium">Name</span>
              <input
                name="name"
                required
                defaultValue={u.name}
                className="input w-full"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm font-medium">
                Email (cannot be changed)
              </span>
              <input
                readOnly
                value={u.email}
                className="input w-full bg-base-200"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm font-medium">Phone</span>
              <input
                name="phone"
                type="tel"
                defaultValue={u.phone ?? ""}
                pattern="[0-9+\- ]{7,15}"
                title="Use 7 to 15 digits. You can include + and -."
                className="input w-full"
                placeholder="01700000000"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm font-medium">City</span>
              <input
                name="city"
                defaultValue={u.city ?? ""}
                className="input w-full"
                placeholder="Dhaka"
              />
            </label>
            <label className="block md:col-span-2">
              <span className="mb-1 block text-sm font-medium">Address</span>
              <input
                name="address"
                defaultValue={u.address ?? ""}
                className="input w-full"
                placeholder="House, road, area"
              />
            </label>
            <label className="block md:col-span-2">
              <span className="mb-1 block text-sm font-medium">About you</span>
              <textarea
                name="bio"
                rows={3}
                defaultValue={u.bio ?? ""}
                className="textarea w-full"
                placeholder="What do you like to read?"
              />
            </label>
            <label className="block md:col-span-2">
              <span className="mb-1 block text-sm font-medium">
                Profile photo{" "}
                <span className="text-base-content/60">
                  (leave empty to keep current)
                </span>
              </span>
              <input
                name="photo"
                type="file"
                accept="image/*"
                className="file-input w-full"
              />
            </label>
            <div className="flex gap-3 md:col-span-2">
              <button className="btn btn-primary" disabled={busy}>
                {busy ? (
                  <span className="loading loading-spinner loading-sm" />
                ) : (
                  "Save Changes"
                )}
              </button>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => setEditing(false)}
                disabled={busy}
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <dl className="space-y-4">
            {rows.map((r) => (
              <div key={r.label} className="grid gap-1 sm:grid-cols-[8rem_1fr]">
                <dt className="font-mono text-xs uppercase tracking-widest text-primary">
                  {r.label}
                </dt>
                <dd className={r.value ? "" : "text-base-content/50"}>
                  {r.value || "Not added yet"}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}
