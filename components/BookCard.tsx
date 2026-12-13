import Link from "next/link";
import { Book, catalogNo } from "@/lib/types";

export default function BookCard({ book }: { book: Book }) {
  return (
    <article className="catalog-card flex h-full flex-col p-3">
      <div className="aspect-[3/4] w-full overflow-hidden bg-base-300">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={book.image} alt={book.title} className="h-full w-full object-cover" />
      </div>
      <div className="flex flex-1 flex-col pt-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">{catalogNo(book)}</p>
        <h3 className="mt-1 line-clamp-1 font-display text-xl font-semibold">{book.title}</h3>
        <p className="line-clamp-1 text-sm text-base-content/70">by {book.author}</p>
        <p className="mt-1 text-xs uppercase tracking-wider text-secondary">{book.category}</p>
        <div className="mt-auto pt-4">
          <Link href={`/books/${book._id}`} className="btn btn-primary btn-sm w-full">
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}
