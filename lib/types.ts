export type Book = {
  _id: string;
  title: string;
  author: string;
  category: string;
  image: string;
  description: string;
  totalCopies: number;
  availableCopies: number;
  addedBy: { name: string; email: string };
  createdAt: string;
  updatedAt?: string;
};

export type Borrow = {
  _id: string;
  bookId: string;
  bookTitle: string;
  bookImage: string;
  userEmail: string;
  userName: string;
  borrowDate: string;
  returnDate: string;
};

export const CATEGORIES = ["Fiction", "Science", "History", "Kids", "Others"];

export const fmtDate = (d: string) =>
  new Date(d).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

export const catalogNo = (b: Book) =>
  `${b.category.slice(0, 3).toUpperCase()} · ${String(parseInt(b._id.slice(-3), 16) % 1000).padStart(3, "0")}`;
