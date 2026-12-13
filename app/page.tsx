import { Suspense } from "react";
import HeroSlider from "@/components/HeroSlider";
import NewArrivals from "@/components/NewArrivals";
import HowItWorks from "@/components/HowItWorks";
import Shelves from "@/components/Shelves";
import PageTitle from "@/components/PageTitle";
import Spinner from "@/components/Spinner";

export default function Home() {
  return (
    <>
      <PageTitle title="Home" />
      <Suspense fallback={<div className="min-h-[30rem] bg-base-200" />}>
        <HeroSlider />
      </Suspense>
      <Suspense fallback={<Spinner />}>
        <NewArrivals />
      </Suspense>
      <Suspense fallback={null}>
        <HowItWorks />
      </Suspense>
      <Shelves />
    </>
  );
}
