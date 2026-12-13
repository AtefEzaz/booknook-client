# BookNook

**Live site:** https://YOUR-CLIENT.vercel.app

A small online library: add a book, borrow a book, return a book.

## Features
- Email/password and Google login with BetterAuth, plus protected private routes that survive page reloads
- Add, edit and delete your own books, with cover upload through imgbb and a confirm modal before delete
- Borrow system with live copy counts (`$inc`) and a "Not Available" state at zero copies
- Double-borrow protection backed by a unique database index and clear error toasts
- JWT-verified Express API, checked against BetterAuth's public keys
- Swiper hero slider, newest-first "New Arrivals", light/dark theme and Framer Motion animation
- Fully responsive layout with a custom 404 page and per-route page titles

## Tech
Next.js (App Router), TypeScript, Tailwind + DaisyUI, BetterAuth, Express, MongoDB
