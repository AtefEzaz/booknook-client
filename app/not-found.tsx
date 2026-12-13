import Link from "next/link";
import PageTitle from "@/components/PageTitle";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] w-full max-w-xl flex-col items-center justify-center px-5 text-center">
      <PageTitle title="Page Not Found" />
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">Error 404</p>
      <h1 className="mt-2 font-display text-6xl font-semibold md:text-8xl">Lost in the stacks</h1>
      <div className="double-rule my-5 w-24" />
      <p className="mb-6 text-base-content/70">The page you wanted isn&apos;t on any of our shelves.</p>
      <Link href="/" className="btn btn-primary">Back to Home</Link>
    </section>
  );
}
