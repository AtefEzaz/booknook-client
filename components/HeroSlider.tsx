"use client";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const slides = [
  { eyebrow: "Welcome to the reading room", title: "Add a book. Borrow a book. Return a book.", text: "A small library run by its readers. Shelve what you love and take home what you haven't read yet." },
  { eyebrow: "Two weeks, no rush", title: "Fourteen days with a good book.", text: "Borrow for two weeks, and we keep an honest count of every copy on the shelf." },
  { eyebrow: "Made by members", title: "Your shelf is part of ours.", text: "Every book here was added by a reader like you. Add yours and let someone else find it." },
];

const palette = ["bg-primary", "bg-secondary", "bg-brass", "bg-base-300", "bg-primary", "bg-secondary"];
const heights = ["h-48", "h-60", "h-52", "h-64", "h-56", "h-44"];

function Spines({ shift }: { shift: number }) {
  return (
    <div className="flex items-end gap-1.5">
      {palette.map((_, i) => {
        const k = (i + shift) % palette.length;
        return (
          <div key={i}
            className={`${heights[k]} ${palette[k]} w-8 border border-base-content/20 sm:w-10 ${i === palette.length - 1 ? "origin-bottom-left rotate-6" : ""}`}>
            <div className="mx-1 mt-3 h-1 bg-base-100/70" />
            <div className="mx-1 mt-1 h-1 bg-base-100/40" />
          </div>
        );
      })}
    </div>
  );
}

export default function HeroSlider() {
  return (
    <section className="border-b border-brass/50 bg-base-200">
      <Swiper modules={[Autoplay, Pagination]} loop autoplay={{ delay: 5500, disableOnInteraction: false }} pagination={{ clickable: true }}>
        {slides.map((s, i) => (
          <SwiperSlide key={s.title}>
            <div className="mx-auto grid min-h-[30rem] w-full max-w-6xl items-center gap-8 px-5 pb-14 pt-10 md:grid-cols-[3fr_2fr]">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">{s.eyebrow}</p>
                <h1 className="mt-3 font-display text-4xl font-semibold leading-tight md:text-6xl">{s.title}</h1>
                <p className="mt-4 max-w-lg text-lg text-base-content/75">{s.text}</p>
                <Link href="/books" className="btn btn-primary mt-8">Browse Books</Link>
              </div>
              <div className="hidden justify-center md:flex">
                <Spines shift={i * 2} />
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
