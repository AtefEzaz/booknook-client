"use client";
import { FcGoogle } from "react-icons/fc";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

export default function GoogleButton({ callbackURL = "/" }: { callbackURL?: string }) {
  const go = async () => {
    const { error } = await authClient.signIn.social({ provider: "google", callbackURL });
    if (error) toast.error(error.message || "Google sign-in failed.");
  };
  return (
    <button type="button" onClick={go} className="btn btn-outline w-full">
      <FcGoogle size={20} /> Continue with Google
    </button>
  );
}
