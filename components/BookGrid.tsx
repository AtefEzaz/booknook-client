"use client";
import { motion } from "framer-motion";
import { Book } from "@/lib/types";
import BookCard from "./BookCard";

export default function BookGrid({ books }: { books: Book[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {books.map((b, i) => (
        <motion.div key={b._id} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}>
          <BookCard book={b} />
        </motion.div>
      ))}
    </div>
  );
}
