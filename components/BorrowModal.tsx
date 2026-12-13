"use client";
import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { api, errMsg } from "@/lib/api";
import { Book, Borrow, fmtDate } from "@/lib/types";

type Props = { book: Book; onClose: () => void; onBorrowed: () => void };

export default function BorrowModal({ book, onClose, onBorrowed }: Props) {
  const { data: session } = authClient.useSession();
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<Borrow | null>(null);

  async function confirm(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      const borrow = await api<Borrow>("/borrows", { method: "POST", body: JSON.stringify({ bookId: book._id }) }, true);
      setDone(borrow);
      onBorrowed();
      toast.success(`"${book.title}" is yours until ${fmtDate(borrow.returnDate)}.`);
    } catch (err) {
      toast.error(errMsg(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="modal modal-open">
      <div className="modal-box border border-brass">
        {done ? (
          <div className="py-4 text-center">
            <span className="stamp">Due {fmtDate(done.returnDate)}</span>
            <h3 className="mt-6 font-display text-2xl font-semibold">Enjoy the read!</h3>
            <p className="mt-2 text-base-content/70">Please bring it back by the due date.</p>
            <div className="mt-6 flex justify-center gap-3">
              <button className="btn btn-ghost" onClick={onClose}>Close</button>
              <Link href="/my-borrows" className="btn btn-primary">Go to My Borrows</Link>
            </div>
          </div>
        ) : (
          <form onSubmit={confirm} className="space-y-4">
            <h3 className="font-display text-2xl font-semibold">Borrow “{book.title}”</h3>
            <p className="text-sm text-base-content/70">You can keep it for 14 days.</p>
            <label className="block">
              <span className="mb-1 block text-sm font-medium">Name</span>
              <input readOnly value={session?.user.name ?? ""} className="input w-full bg-base-200" />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm font-medium">Email</span>
              <input readOnly value={session?.user.email ?? ""} className="input w-full bg-base-200" />
            </label>
            <div className="modal-action">
              <button type="button" className="btn btn-ghost" onClick={onClose} disabled={busy}>Cancel</button>
              <button className="btn btn-primary" disabled={busy}>
                {busy ? <span className="loading loading-spinner loading-sm" /> : "Confirm Borrow"}
              </button>
            </div>
          </form>
        )}
      </div>
      <div className="modal-backdrop bg-black/50" onClick={onClose} />
    </div>
  );
}
