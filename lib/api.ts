import { authClient } from "./auth-client";

const API = process.env.NEXT_PUBLIC_API_URL;

export const errMsg = (e: unknown) => (e instanceof Error ? e.message : "Something went wrong.");

export async function api<T = unknown>(path: string, options: RequestInit = {}, withAuth = false): Promise<T> {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (withAuth) {
    const { data } = await authClient.token();
    if (data?.token) headers.Authorization = `Bearer ${data.token}`;
  }
  const res = await fetch(`${API}${path}`, { ...options, headers });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error((json as { message?: string }).message || "Something went wrong.");
  return json as T;
}
