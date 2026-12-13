<div align="center">

# 📚 BookNook

**A small online library. Add a book, borrow a book, return a book.**

[![Live Site](https://img.shields.io/badge/Live%20Site-Visit-7a2e2a?style=for-the-badge)](https://booknook-client-xi-vert.vercel.app)
[![API](https://img.shields.io/badge/API-Online-2f4a3c?style=for-the-badge)](https://booknook-server-orpin.vercel.app)

![Next.js](https://img.shields.io/badge/Next.js-App%20Router-000000?logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-DaisyUI-06B6D4?logo=tailwindcss&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?logo=express&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000?logo=vercel&logoColor=white)

**Live site:** https://booknook-client-xi-vert.vercel.app

</div>

---

## Table of Contents

- [About](#about)
- [Features](#features)
- [Challenge Features](#challenge-features)
- [Tech Stack](#tech-stack)
- [Pages and Access](#pages-and-access)
- [Architecture](#architecture)
- [Security](#security)
- [Design](#design)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Project Structure](#project-structure)
- [Deployment](#deployment)
- [Author](#author)

## About

BookNook is a small community library. Members shelve books they own, browse every book on the shelves, borrow a copy for 14 days and hand it back when they are done. Every book on the site was added by a member, and every borrow is tracked per copy.

The interface follows a "reading room" idea: warm paper tones, serif headings, catalogue-card book cards, brass rules and a rubber-stamped due date, in both a light and a dark theme.

## Features

- **Secure authentication:** Email/password registration and login, plus Google sign-in, built with Better Auth and its MongoDB adapter. Passwords need at least 6 characters with one uppercase and one lowercase letter.
- **Private routes that survive reload:** Add Book, My Books, My Borrows, Book Details and Profile require a login. Reloading any of them keeps the session, and after login the member returns to the page they were trying to open.
- **Complete book management:** Add a book with a cover image (uploaded to imgbb), edit it in a pre-filled form, or delete it after a confirmation modal. Only the member who added a book can change or remove it.
- **Borrow and return:** Borrow any available book from its details page through a confirmation modal. The due date is stamped on screen, and the book appears in My Borrows until it is returned.
- **Editable member profile:** Members can update their photo, phone number, city, address and a short bio.
- **Live home page:** A Swiper hero slider, a New Arrivals section loaded newest-first from the database, "How Borrowing Works" and "Browse by Shelf" sections.
- **Search and shelves:** Filter All Books by category and search by title or author.
- **Polished experience:** Light and dark theme, Framer Motion animations, toast messages for every success and error (no browser alerts), loading spinners, a custom 404 page, a unique page title on every route, and a layout that works on mobile, tablet and desktop.

## Challenge Features

| Challenge              | How it is done                                                                                                                                                                                             |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Available copies**   | Each book has a total and an available count. Borrowing lowers the count by one and returning raises it by one, both with MongoDB `$inc`. At zero copies the button is disabled and reads "Not Available". |
| **No double borrow**   | A member cannot hold the same book twice. The API checks first, and a unique database index on book and member acts as a second guard. A rejected attempt shows an error toast.                            |
| **JWT security**       | Protected API routes require a signed JWT. The server verifies it and takes the member's identity only from the token.                                                                                     |
| **Dark / light theme** | A toggle in the navbar switches themes and remembers the choice.                                                                                                                                           |
| **Animation**          | Framer Motion card reveals, a stamped due date and a Swiper slider.                                                                                                                                        |

## Tech Stack

| Area           | Tools                                                            |
| -------------- | ---------------------------------------------------------------- |
| Framework      | Next.js (App Router), React, TypeScript                          |
| Styling        | Tailwind CSS, DaisyUI with custom "paper" and "lamplight" themes |
| Authentication | Better Auth, MongoDB adapter, JWT plugin, Google OAuth           |
| UI and motion  | Swiper.js, Framer Motion, Sonner toasts, React Icons             |
| Images         | imgbb upload API                                                 |
| Backend        | Express.js and MongoDB, in a separate repository                 |
| Hosting        | Vercel (client and server deployed separately)                   |

## Pages and Access

| Route                 | Access  | Purpose                                                         |
| --------------------- | ------- | --------------------------------------------------------------- |
| `/`                   | Public  | Hero slider, New Arrivals, How Borrowing Works, Browse by Shelf |
| `/books`              | Public  | All books in a grid with search and category filter             |
| `/books/[id]`         | Private | Full book details and the Borrow button                         |
| `/add-book`           | Private | Add a new book                                                  |
| `/my-books`           | Private | Edit or delete the books you added                              |
| `/my-borrows`         | Private | Books you borrowed, with a Return button                        |
| `/profile`            | Private | View and edit your profile                                      |
| `/login`, `/register` | Public  | Authentication                                                  |
| any other path        | Public  | Custom 404 page                                                 |

## Architecture

```mermaid
flowchart LR
    U[Browser] -->|pages, login| C[Next.js client<br/>Better Auth]
    C -->|users, sessions| DB[(MongoDB Atlas)]
    U -->|API calls with JWT| S[Express server]
    S -->|books, borrows| DB
    S -.->|verifies token using public keys| C
```

The client owns the website and all login work. The server owns the book and borrow data. The two never share a secret: the server checks each token against the client's public keys.

### API endpoints (server repository)

| Method | Route          | Access     | Purpose                                      |
| ------ | -------------- | ---------- | -------------------------------------------- |
| GET    | `/books`       | Public     | List books (supports newest-first and limit) |
| GET    | `/books/:id`   | Public     | One book                                     |
| POST   | `/books`       | JWT        | Add a book                                   |
| PATCH  | `/books/:id`   | JWT, owner | Update a book                                |
| DELETE | `/books/:id`   | JWT, owner | Delete a book                                |
| POST   | `/borrows`     | JWT        | Borrow a book                                |
| GET    | `/borrows`     | JWT        | The signed-in member's borrows               |
| DELETE | `/borrows/:id` | JWT        | Return a book                                |

## Security

- Every write request carries `Authorization: Bearer <token>`, and the token is verified on the server.
- The member's name and email come from the verified token, never from the request body.
- Ownership is checked on the server before any edit or delete.
- Borrow limits are enforced in the database, not only in the interface.
- Secrets live in environment variables and are never committed.

## Design

- **Palette:** cream paper, ink, oxblood red, forest green and brass, with a warm charcoal dark theme.
- **Type:** Fraunces for headings, Source Sans 3 for text and IBM Plex Mono for catalogue labels.
- **Details:** catalogue-card book cards with a folded corner, double rules under section headings and a rubber-stamp due date.
- **Consistency:** one button style, equal-height cards, a fixed cover ratio and the same heading style on every section.

## Getting Started

**Requirements:** Node.js 20 or newer, a MongoDB Atlas cluster, an imgbb API key, a Google OAuth client and the BookNook server running.

```bash
# install dependencies
npm install

# add your .env.local (see below), then start the app
npm run dev
```

The app runs at `http://localhost:3000`. Start the server first so books can load.

| Command         | Purpose                      |
| --------------- | ---------------------------- |
| `npm run dev`   | Start the development server |
| `npm run build` | Create a production build    |
| `npm start`     | Run the production build     |
| `npm run lint`  | Check the code with ESLint   |

## Environment Variables

Create `.env.local` in the project root:

```env
MONGODB_URI=
MONGODB_DB=booknook
BETTER_AUTH_SECRET=
BETTER_AUTH_URL=http://localhost:3000
NEXT_PUBLIC_APP_URL=http://localhost:3000
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_IMGBB_KEY=
```

For production, set the same names in Vercel with your live URLs. Use `https`, no trailing slash and no port. Never commit this file.

## Project Structure

```
app/
├── (private)/        add-book, my-books, my-borrows, profile (login required)
├── api/auth/         Better Auth route handler
├── books/            all books and book details
├── login/  register/
├── layout.tsx  page.tsx  not-found.tsx  globals.css
components/           Navbar, Footer, BookCard, BookForm, BorrowModal, HeroSlider ...
hooks/                useTitle
lib/                  auth.ts, auth-client.ts, api.ts, imgbb.ts, types.ts
```

## Deployment

1. Deploy the server first, then the client, as two separate Vercel projects.
2. On the client, set `BETTER_AUTH_URL` and `NEXT_PUBLIC_APP_URL` to the client's live URL, and `NEXT_PUBLIC_API_URL` to the server's live URL.
3. On the server, set `CLIENT_URL` to the client's live URL.
4. In Google Cloud, add the live origin and `https://YOUR-CLIENT-URL.vercel.app/api/auth/callback/google` to the OAuth client.
5. In MongoDB Atlas, allow network access from anywhere so Vercel can connect.
6. Redeploy both projects after changing any variable.

## Author

**Atef Akbar Ezaz**, Junior Full-Stack Developer

Portfolio: https://atef-akbar-ezaz.vercel.app

<div align="center">

Made with care for readers. Add a book, borrow a book, return a book.

</div>
