"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import GoogleButton from "./GoogleButton";
import PageTitle from "./PageTitle";

export default function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const raw = params.get("callbackUrl") || "/";
  const callbackUrl = raw.startsWith("/") && !raw.startsWith("//") ? raw : "/";
  const { data: session } = authClient.useSession();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (session) router.replace(callbackUrl);
  }, [session, callbackUrl, router]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setBusy(true);
    setError("");
    const { error } = await authClient.signIn.email({
      email: String(fd.get("email")),
      password: String(fd.get("password")),
    });
    setBusy(false);
    if (error) {
      const msg = error.message || "Wrong email or password.";
      setError(msg);
      toast.error(msg);
      return;
    }
    toast.success("Welcome back!");
    // router.push(callbackUrl);
    window.location.href = callbackUrl; // router.push-এর বদলে
  }

  return (
    <div className="mx-auto flex w-full max-w-md px-5 py-14">
      <PageTitle title="Login" />
      <div className="catalog-card w-full p-8">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">
          Member card
        </p>
        <h1 className="mt-1 font-display text-3xl font-semibold">
          Log in to BookNook
        </h1>
        <div className="double-rule my-4 w-20" />

        <form onSubmit={onSubmit} className="space-y-4">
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
          <label className="block">
            <span className="mb-1 block text-sm font-medium">Password</span>
            <input
              name="password"
              type="password"
              required
              className="input w-full"
              placeholder="Your password"
            />
          </label>
          <button
            type="button"
            className="link text-sm text-primary"
            onClick={() => toast.info("Password reset isn't available yet.")}
          >
            Forget password?
          </button>
          {error && <p className="text-sm text-error">{error}</p>}
          <button className="btn btn-primary w-full" disabled={busy}>
            {busy ? (
              <span className="loading loading-spinner loading-sm" />
            ) : (
              "Login"
            )}
          </button>
        </form>

        <div className="divider text-xs">OR</div>
        <GoogleButton callbackURL={callbackUrl} />
        <p className="mt-6 text-center text-sm">
          New here?{" "}
          <Link
            href="/register"
            className="font-semibold text-primary underline"
          >
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
