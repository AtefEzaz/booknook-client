"use client";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { api, errMsg } from "@/lib/api";
import { Book, CATEGORIES } from "@/lib/types";
import BookGrid from "./BookGrid";
import SectionHeading from "./SectionHeading";
import Spinner from "./Spinner";

export default function BooksView() {
  const params = useSearchParams();
  const [books, setBooks] = useState<Book[] | null>(null);
  const [category, setCategory] = useState(params.get("category") || "All");
  const [q, setQ] = useState("");

  useEffect(() => {
    api<Book[]>("/books")
      .then(setBooks)
      .catch((e) => {
        toast.error(errMsg(e));
        setBooks([]);
      });
  }, []);

  const shown = (books ?? []).filter(
    (b) =>
      (category === "All" || b.category === category) &&
      (b.title + " " + b.author).toLowerCase().includes(q.toLowerCase())
  );

  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-12">
      <SectionHeading eyebrow="The catalogue" title="All Books" subtitle="Everything on the shelves right now." />
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {["All", ...CATEGORIES].map((c) => (
            <button key={c} onClick={() => setCategory(c)}
              className={`btn btn-sm ${category === c ? "btn-primary" : "btn-outline"}`}>
              {c}
            </button>
          ))}
        </div>
        <input value={q} onChange={(e) => setQ(e.target.value)} className="input w-full md:w-72" placeholder="Search title or author" />
      </div>
      {books === null ? (
        <Spinner />
      ) : shown.length === 0 ? (
        <p className="py-16 text-center text-base-content/70">No books match that search.</p>
      ) : (
        <BookGrid books={shown} />
      )}
    </section>
  );
}
