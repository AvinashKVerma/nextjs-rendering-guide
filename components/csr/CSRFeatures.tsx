const features = [
  "Client-side data fetching",
  "useEffect based fetching",
  "Interactive UI updates",
  "Browser rendered content",
  '"use client"',
  "Hydration after page load",
];

export default function CSRFeatures() {
  return (
    <section id="features" className="mb-12 rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">
      <h2 className="text-3xl font-bold tracking-tight">What This Page Demonstrates</h2>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <div key={feature} className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5">
            <p className="font-medium text-zinc-800">{feature}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
