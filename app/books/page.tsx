import { Suspense } from "react";
import BooksView from "@/components/BooksView";
import PageTitle from "@/components/PageTitle";
import Spinner from "@/components/Spinner";

export default function BooksPage() {
  return (
    <>
      <PageTitle title="All Books" />
      <Suspense fallback={<Spinner full />}>
        <BooksView />
      </Suspense>
    </>
  );
}
