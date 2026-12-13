"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { api, errMsg } from "@/lib/api";
import { Book } from "@/lib/types";
import BookForm, { BookPayload } from "@/components/BookForm";
import ConfirmModal from "@/components/ConfirmModal";
import PageTitle from "@/components/PageTitle";
import SectionHeading from "@/components/SectionHeading";
import Spinner from "@/components/Spinner";

export default function MyBooksPage() {
  const { data: session } = authClient.useSession();
  const email = session?.user.email;
  const [books, setBooks] = useState<Book[] | null>(null);
  const [editing, setEditing] = useState<Book | null>(null);
  const [deleting, setDeleting] = useState<Book | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!email) return;
    api<Book[]>(`/books?addedBy=${encodeURIComponent(email)}`)
      .then(setBooks)
      .catch((e) => {
        toast.error(errMsg(e));
        setBooks([]);
      });
  }, [email]);

  async function update(data: BookPayload) {
    if (!editing) return;
    const updated = await api<Book>(`/books/${editing._id}`, { method: "PATCH", body: JSON.stringify(data) }, true);
    setBooks((prev) => (prev ?? []).map((b) => (b._id === updated._id ? updated : b)));
    setEditing(null);
    toast.success("Book updated.");
  }

  async function remove() {
    if (!deleting) return;
    setBusy(true);
    try {
      await api(`/books/${deleting._id}`, { method: "DELETE" }, true);
      setBooks((prev) => (prev ?? []).filter((b) => b._id !== deleting._id));
      toast.success("Book deleted.");
      setDeleting(null);
    } catch (e) {
      toast.error(errMsg(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-12">
      <PageTitle title="My Books" />
      <SectionHeading eyebrow="Your contributions" title="My Books" subtitle="Books you've put on the shelf." />

      {books === null ? (
        <Spinner />
      ) : books.length === 0 ? (
        <div className="py-16 text-center">
          <p className="mb-4 text-base-content/70">You haven&apos;t added any books yet.</p>
          <Link href="/add-book" className="btn btn-primary">Add your first book</Link>
        </div>
      ) : (
        <div className="overflow-x-auto border border-brass/60">
          <table className="table">
            <thead>
              <tr className="font-mono text-xs uppercase tracking-wider">
                <th>Cover</th><th>Title</th><th>Category</th><th>Copies</th><th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {books.map((b) => (
                <tr key={b._id}>
                  <td>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={b.image} alt={b.title} className="h-16 w-12 object-cover" />
                  </td>
                  <td>
                    <p className="font-display text-lg font-semibold">{b.title}</p>
                    <p className="text-sm text-base-content/70">{b.author}</p>
                  </td>
                  <td>{b.category}</td>
                  <td className="font-mono">{b.availableCopies}/{b.totalCopies}</td>
                  <td className="space-x-2 text-right">
                    <button className="btn btn-outline btn-sm" onClick={() => setEditing(b)}>Edit</button>
                    <button className="btn btn-primary btn-sm" onClick={() => setDeleting(b)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {editing && (
        <div className="modal modal-open">
          <div className="modal-box max-w-2xl border border-brass">
            <h3 className="mb-4 font-display text-2xl font-semibold">Edit book</h3>
            <BookForm book={editing} submitLabel="Save Changes" onSubmit={update} />
            <button className="btn btn-ghost mt-3" onClick={() => setEditing(null)}>Cancel</button>
          </div>
          <div className="modal-backdrop bg-black/50" onClick={() => setEditing(null)} />
        </div>
      )}

      <ConfirmModal
        open={!!deleting}
        title="Delete this book?"
        message={`"${deleting?.title}" will be removed from the library for good.`}
        confirmLabel="Yes, delete"
        busy={busy}
        onConfirm={remove}
        onCancel={() => setDeleting(null)}
      />
    </section>
  );
}
