"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { api, errMsg } from "@/lib/api";
import { Book } from "@/lib/types";
import BookGrid from "./BookGrid";
import SectionHeading from "./SectionHeading";
import Spinner from "./Spinner";

export default function NewArrivals() {
  const [books, setBooks] = useState<Book[] | null>(null);

  useEffect(() => {
    api<Book[]>("/books?sort=newest&limit=6")
      .then(setBooks)
      .catch((e) => {
        toast.error(errMsg(e));
        setBooks([]);
      });
  }, []);

  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-16">
      <SectionHeading eyebrow="Just shelved" title="New Arrivals" subtitle="The six newest books from our members." />
      {books === null ? (
        <Spinner />
      ) : books.length === 0 ? (
        <p className="py-10 text-center text-base-content/70">No books yet. Be the first to add one.</p>
      ) : (
        <BookGrid books={books} />
      )}
      <div className="mt-10 text-center">
        <Link href="/books" className="btn btn-primary">See All Books</Link>
      </div>
    </section>
  );
}
