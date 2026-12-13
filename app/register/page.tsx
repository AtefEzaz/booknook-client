"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import GoogleButton from "@/components/GoogleButton";
import PageTitle from "@/components/PageTitle";

const validatePassword = (p: string) => {
  if (p.length < 6) return "Password must be at least 6 characters.";
  if (!/[A-Z]/.test(p)) return "Password must have an uppercase letter.";
  if (!/[a-z]/.test(p)) return "Password must have a lowercase letter.";
  return "";
};

export default function RegisterPage() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [pwError, setPwError] = useState("");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const password = String(fd.get("password"));
    const pe = validatePassword(password);
    setPwError(pe);
    if (pe) return;

    setBusy(true);
    setError("");
    const { error } = await authClient.signUp.email({
      name: String(fd.get("name")).trim(),
      email: String(fd.get("email")),
      password,
      image: String(fd.get("photo")).trim() || undefined,
    });
    setBusy(false);
    if (error) {
      const msg = error.message || "Registration failed.";
      setError(msg);
      toast.error(msg);
      return;
    }
    toast.success("Account created. Please log in.");
    router.push("/login");
  }

  return (
    <div className="mx-auto flex w-full max-w-md px-5 py-14">
      <PageTitle title="Register" />
      <div className="catalog-card w-full p-8">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">
          New member
        </p>
        <h1 className="mt-1 font-display text-3xl font-semibold">
          Join BookNook
        </h1>
        <div className="double-rule my-4 w-20" />

        <form onSubmit={onSubmit} className="space-y-4">
          <label className="block">
            <span className="mb-1 block text-sm font-medium">Name</span>
            <input
              name="name"
              required
              className="input w-full"
              placeholder="Your full name"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-medium">Email</span>
            <input
              name="email"
              type="email"
              required
              className="input w-full"
              placeholder="you@example.com"
            />
          </label>
          {/* <label className="block">
            <span className="mb-1 block text-sm font-medium">Photo URL</span>
            <input name="photo" type="url" className="input w-full" placeholder="https://..." />
          </label> */}
          <label className="block">
            <span className="mb-1 block text-sm font-medium">Password</span>
            <input
              name="password"
              type="password"
              required
              className="input w-full"
              placeholder="Min 6 chars, Aa"
              onChange={(e) =>
                setPwError(
                  e.target.value ? validatePassword(e.target.value) : "",
                )
              }
            />
            {pwError && (
              <span className="mt-1 block text-sm text-error">{pwError}</span>
            )}
          </label>
          {error && <p className="text-sm text-error">{error}</p>}
          <button className="btn btn-primary w-full" disabled={busy}>
            {busy ? (
              <span className="loading loading-spinner loading-sm" />
            ) : (
              "Register"
            )}
          </button>
        </form>

        <div className="divider text-xs">OR</div>
        <GoogleButton callbackURL="/" />
        <p className="mt-6 text-center text-sm">
          Already a member?{" "}
          <Link href="/login" className="font-semibold text-primary underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
