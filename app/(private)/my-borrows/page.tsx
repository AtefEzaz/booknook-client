"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { api, errMsg } from "@/lib/api";
import { Borrow, fmtDate } from "@/lib/types";
import PageTitle from "@/components/PageTitle";
import SectionHeading from "@/components/SectionHeading";
import Spinner from "@/components/Spinner";
import ConfirmModal from "@/components/ConfirmModal";

export default function MyBorrowsPage() {
  const [items, setItems] = useState<Borrow[] | null>(null);
  const [returning, setReturning] = useState<Borrow | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api<Borrow[]>("/borrows", {}, true)
      .then(setItems)
      .catch((e) => {
        toast.error(errMsg(e));
        setItems([]);
      });
  }, []);

  async function giveBack() {
    if (!returning) return;
    setBusy(true);
    try {
      await api(`/borrows/${returning._id}`, { method: "DELETE" }, true);
      setItems((prev) => (prev ?? []).filter((i) => i._id !== returning._id));
      toast.success(`"${returning.bookTitle}" returned. Thank you!`);
      setReturning(null);
    } catch (e) {
      toast.error(errMsg(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-12">
      <PageTitle title="My Borrows" />
      <SectionHeading eyebrow="On loan" title="My Borrows" subtitle="Books you have at home right now." />

      {items === null ? (
        <Spinner />
      ) : items.length === 0 ? (
        <div className="py-16 text-center">
          <p className="mb-4 text-base-content/70">Nothing borrowed at the moment.</p>
          <Link href="/books" className="btn btn-primary">Browse Books</Link>
        </div>
      ) : (
        <div className="overflow-x-auto border border-brass/60">
          <table className="table">
            <thead>
              <tr className="font-mono text-xs uppercase tracking-wider">
                <th>Cover</th><th>Title</th><th>Borrow Date</th><th>Return Date</th><th className="text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {items.map((i) => (
                <tr key={i._id}>
                  <td>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={i.bookImage} alt={i.bookTitle} className="h-16 w-12 object-cover" />
                  </td>
                  <td className="font-display text-lg font-semibold">{i.bookTitle}</td>
                  <td className="font-mono text-sm">{fmtDate(i.borrowDate)}</td>
                  <td className="font-mono text-sm">{fmtDate(i.returnDate)}</td>
                  <td className="text-right">
                    <button className="btn btn-primary btn-sm" onClick={() => setReturning(i)}>Return Book</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ConfirmModal
        open={!!returning}
        title="Return this book?"
        message={`Hand back "${returning?.bookTitle}" to the shelf?`}
        confirmLabel="Return Book"
        busy={busy}
        onConfirm={giveBack}
        onCancel={() => setReturning(null)}
      />
    </section>
  );
}
