"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import Spinner from "./Spinner";

export default function PrivateRoute({ children }: { children: React.ReactNode }) {
  const { data: session, isPending } = authClient.useSession();
  const router = useRouter();

  useEffect(() => {
    if (!isPending && !session) {
      const here = window.location.pathname + window.location.search;
      router.replace(`/login?callbackUrl=${encodeURIComponent(here)}`);
    }
  }, [isPending, session, router]);

  if (isPending || !session) return <Spinner full />;
  return <>{children}</>;
}
