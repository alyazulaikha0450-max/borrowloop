import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50 via-white to-white">
      <div className="mx-auto max-w-7xl px-4 py-24 text-center sm:px-6 lg:px-8">
        <p className="mb-4 inline-block rounded-full bg-emerald-100 px-4 py-1.5 text-sm font-medium text-emerald-700">
          Student-to-student borrowing, made simple
        </p>
        <h1 className="mx-auto max-w-3xl text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
          Borrow what you need,{" "}
          <span className="text-emerald-600">Lend what you don&apos;t.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-slate-600">
          Turn campus into a shared toolbox. Find items from fellow students in
          seconds — no more buying things you'll only use once.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/browse"
            className="w-full rounded-full bg-emerald-600 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700 sm:w-auto"
          >
            Browse items
          </Link>
          <Link
            href="/lend"
            className="w-full rounded-full border border-slate-300 bg-white px-8 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 sm:w-auto"
          >
            Lend an item
          </Link>
        </div>
      </div>
    </section>
  );
}
