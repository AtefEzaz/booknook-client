"use client";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { api } from "@/lib/api";
import BookForm, { BookPayload } from "@/components/BookForm";
import PageTitle from "@/components/PageTitle";
import SectionHeading from "@/components/SectionHeading";

export default function AddBookPage() {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  if (!session) return null;

  async function add(data: BookPayload) {
    await api("/books", { method: "POST", body: JSON.stringify(data) }, true);
    toast.success("Book added to the shelf!");
    router.push("/my-books");
  }

  return (
    <section className="mx-auto w-full max-w-3xl px-5 py-12">
      <PageTitle title="Add Book" />
      <SectionHeading eyebrow="Contribute" title="Add a book" subtitle="Put a book on the shelf for other members to borrow." />
      <BookForm user={{ name: session.user.name, email: session.user.email }} submitLabel="Add Book" onSubmit={add} />
    </section>
  );
}
