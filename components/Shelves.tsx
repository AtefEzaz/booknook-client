import Link from "next/link";
import SectionHeading from "./SectionHeading";

const shelves = [
  { name: "Fiction", note: "Novels, stories and everything invented." },
  { name: "Science", note: "How the world works, explained well." },
  { name: "History", note: "People and places that came before us." },
  { name: "Kids", note: "Picture books and first chapter books." },
  { name: "Others", note: "The odd, the useful and the unsorted." },
];

export default function Shelves() {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-16">
      <SectionHeading eyebrow="Find your way" title="Browse by Shelf" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {shelves.map((s) => (
          <Link key={s.name} href={`/books?category=${s.name}`} className="catalog-card flex h-full flex-col p-5">
            <h3 className="font-display text-2xl font-semibold">{s.name}</h3>
            <p className="mt-2 text-sm text-base-content/70">{s.note}</p>
            <span className="mt-auto pt-4 font-mono text-xs uppercase tracking-widest text-primary">Open shelf →</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
