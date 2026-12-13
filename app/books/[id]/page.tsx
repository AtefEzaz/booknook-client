"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { toast } from "sonner";
import { api, errMsg } from "@/lib/api";
import { Book, catalogNo, fmtDate } from "@/lib/types";
import PrivateRoute from "@/components/PrivateRoute";
import PageTitle from "@/components/PageTitle";
import Spinner from "@/components/Spinner";
import BorrowModal from "@/components/BorrowModal";

function Details() {
  const { id } = useParams<{ id: string }>();
  const [book, setBook] = useState<Book | null>(null);
  const [missing, setMissing] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    api<Book>(`/books/${id}`)
      .then(setBook)
      .catch((e) => {
        toast.error(errMsg(e));
        setMissing(true);
      });
  }, [id]);

  if (missing) return <p className="py-24 text-center">We couldn&apos;t find that book.</p>;
  if (!book) return <Spinner full />;

  const available = book.availableCopies > 0;

  return (
    <section className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-12 md:grid-cols-[minmax(0,2fr)_3fr]">
      <PageTitle title={book.title} />
      <div className="catalog-card p-3">
        <div className="aspect-[3/4] w-full overflow-hidden bg-base-300">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={book.image} alt={book.title} className="h-full w-full object-cover" />
        </div>
      </div>
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">{catalogNo(book)}</p>
        <h1 className="mt-2 font-display text-4xl font-semibold">{book.title}</h1>
        <p className="mt-1 text-lg text-base-content/70">by {book.author}</p>
        <div className="double-rule my-5 w-24" />
        <div className="mb-5 flex flex-wrap items-center gap-3">
          <span className="badge badge-secondary">{book.category}</span>
          <span className={`badge ${available ? "badge-outline" : "badge-error"}`}>
            {available ? `${book.availableCopies} of ${book.totalCopies} copies on the shelf` : "All copies are out"}
          </span>
        </div>
        <p className="leading-relaxed text-base-content/85">{book.description}</p>
        <p className="mt-6 text-sm text-base-content/70">
          Shelved by <span className="font-semibold text-base-content">{book.addedBy.name}</span> ({book.addedBy.email}) on {fmtDate(book.createdAt)}
        </p>
        <button className="btn btn-primary mt-8" disabled={!available} onClick={() => setOpen(true)}>
          {available ? "Borrow This Book" : "Not Available"}
        </button>
      </div>
      {open && (
        <BorrowModal
          book={book}
          onClose={() => setOpen(false)}
          onBorrowed={() => setBook({ ...book, availableCopies: book.availableCopies - 1 })}
        />
      )}
    </section>
  );
}

export default function BookDetailsPage() {
  return (
    <PrivateRoute>
      <Details />
    </PrivateRoute>
  );
}
