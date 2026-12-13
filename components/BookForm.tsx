"use client";
import { useState } from "react";
import { toast } from "sonner";
import { Book, CATEGORIES } from "@/lib/types";
import { uploadImage } from "@/lib/imgbb";
import { errMsg } from "@/lib/api";

export type BookPayload = {
  title: string;
  author: string;
  category: string;
  image: string;
  description: string;
  totalCopies: number;
};

type Props = {
  book?: Book;
  user?: { name: string; email: string };
  submitLabel: string;
  onSubmit: (data: BookPayload) => Promise<void>;
};

export default function BookForm({ book, user, submitLabel, onSubmit }: Props) {
  const [busy, setBusy] = useState(false);

  async function handle(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const file = fd.get("image") as File;
    setBusy(true);
    try {
      let image = book?.image || "";
      if (file && file.size > 0) image = await uploadImage(file);
      if (!image) {
        toast.error("Please choose a cover image.");
        return;
      }
      await onSubmit({
        title: String(fd.get("title")).trim(),
        author: String(fd.get("author")).trim(),
        category: String(fd.get("category")),
        description: String(fd.get("description")).trim(),
        totalCopies: Number(fd.get("totalCopies")),
        image,
      });
    } catch (err) {
      toast.error(errMsg(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={handle} className="grid gap-4 md:grid-cols-2">
      <label className="block">
        <span className="mb-1 block text-sm font-medium">Book Title</span>
        <input name="title" required defaultValue={book?.title} className="input w-full" placeholder="e.g. The Quiet Hours" />
      </label>
      <label className="block">
        <span className="mb-1 block text-sm font-medium">Author Name</span>
        <input name="author" required defaultValue={book?.author} className="input w-full" placeholder="e.g. Humayun Ahmed" />
      </label>
      <label className="block">
        <span className="mb-1 block text-sm font-medium">Category</span>
        <select name="category" required defaultValue={book?.category || "Fiction"} className="select w-full">
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
      </label>
      <label className="block">
        <span className="mb-1 block text-sm font-medium">Total Copies</span>
        <input name="totalCopies" type="number" min={1} required defaultValue={book?.totalCopies ?? 1} className="input w-full" />
      </label>
      <label className="block md:col-span-2">
        <span className="mb-1 block text-sm font-medium">
          Book Image {book && <span className="text-base-content/60">(leave empty to keep current)</span>}
        </span>
        <input name="image" type="file" accept="image/*" required={!book} className="file-input w-full" />
      </label>
      <label className="block md:col-span-2">
        <span className="mb-1 block text-sm font-medium">Short Description</span>
        <textarea name="description" required defaultValue={book?.description} rows={4} className="textarea w-full" placeholder="What is this book about?" />
      </label>
      {user && (
        <>
          <label className="block">
            <span className="mb-1 block text-sm font-medium">Your Name</span>
            <input readOnly value={user.name} className="input w-full bg-base-200" />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-medium">Your Email</span>
            <input readOnly value={user.email} className="input w-full bg-base-200" />
          </label>
        </>
      )}
      <div className="md:col-span-2">
        <button className="btn btn-primary" disabled={busy}>
          {busy ? <span className="loading loading-spinner loading-sm" /> : submitLabel}
        </button>
      </div>
    </form>
  );
}
