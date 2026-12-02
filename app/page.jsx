import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900 antialiased">
      <Navbar />
      <Hero />

      {/* Placeholder sections for demo day */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="mb-8 text-2xl font-bold">Popular on campus</h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {["Calculators", "Textbooks", " Chargers & Adapters"].map((title) => (
            <div
              key={title}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-6 transition hover:shadow-md"
            >
              <h3 className="font-semibold text-slate-900">{title}</h3>
              <p className="mt-2 text-sm text-slate-500">
                Listings coming soon — connect Firestore to show real items here.
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
