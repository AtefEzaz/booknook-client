"use client";
import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

const steps = [
  { n: "01", title: "Add a book", text: "Upload a cover, write a line or two, and say how many copies you have." },
  { n: "02", title: "Borrow for 14 days", text: "Pick any book with a copy on the shelf and confirm. The due date is stamped for you." },
  { n: "03", title: "Return it", text: "Done reading? Hit return and the copy goes straight back for the next reader." },
];

export default function HowItWorks() {
  return (
    <section className="border-y border-brass/50 bg-base-200">
      <div className="mx-auto w-full max-w-6xl px-5 py-16">
        <SectionHeading eyebrow="At the desk" title="How Borrowing Works" />
        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <motion.div key={s.n} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.12 }} className="catalog-card h-full p-6">
              <p className="font-mono text-4xl text-brass">{s.n}</p>
              <h3 className="mt-3 font-display text-2xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-base-content/75">{s.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
