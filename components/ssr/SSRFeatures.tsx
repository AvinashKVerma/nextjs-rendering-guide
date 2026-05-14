const features = [
  "Server-side data fetching",
  "Dynamic rendering on every request",
  "SEO-friendly HTML generation",
  "Async Server Components",
  'cache: "no-store"',
];

export default function SSRFeatures() {
  return (
    <section id="features" className="mb-12 rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">
      <h2 className="text-3xl font-bold tracking-tight">Features</h2>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <div key={feature} className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5">
            {feature}
          </div>
        ))}
      </div>
    </section>
  );
}
