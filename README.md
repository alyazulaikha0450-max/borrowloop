# BorrowLoop 🔄

A student-to-student borrowing platform built for a hackathon.

**Stack:** Next.js (App Router) · Tailwind CSS · Firebase

## Getting started

```bash
npx create-next-app@latest borrowloop --js --app --tailwind --eslint
cd borrowloop
npm install firebase
```

Then copy `.env.local.example` to `.env.local` and fill in your Firebase project credentials
(from Firebase console → Project settings → Web app config). Enable **Firestore** and
**Authentication** in the console.

```bash
npm run dev
```

## Structure

```
app/          # Next.js App Router pages (layout.jsx, page.jsx = Home)
components/   # Reusable UI (Navbar, Hero, …)
lib/          # Firebase config and shared libraries
utils/        # Helper functions (formatting, validation, …)
```
