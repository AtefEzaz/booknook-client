"use client";
import { authClient } from "@/lib/auth-client";
import PageTitle from "@/components/PageTitle";
import SectionHeading from "@/components/SectionHeading";

export default function ProfilePage() {
  const { data: session } = authClient.useSession();
  if (!session) return null;
  const { name, email, image } = session.user;
  return (
    <section className="mx-auto w-full max-w-2xl px-5 py-12">
      <PageTitle title="My Profile" />
      <SectionHeading eyebrow="Member card" title="My Profile" />
      <div className="catalog-card flex items-center gap-6 p-6">
        <div className="avatar">
          <div className="w-24 rounded-full border-2 border-brass">
            {image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={image} alt={name} referrerPolicy="no-referrer" />
            ) : (
              <span className="flex h-full w-full items-center justify-center bg-primary font-display text-3xl text-primary-content">
                {name.charAt(0).toUpperCase()}
              </span>
            )}
          </div>
        </div>
        <div>
          <h2 className="font-display text-2xl font-semibold">{name}</h2>
          <p className="text-base-content/70">{email}</p>
        </div>
      </div>
    </section>
  );
}
