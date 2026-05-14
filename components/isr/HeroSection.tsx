export default function HeroSection() {
  return (
    <section className="mb-12">
      <div className="inline-flex rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-sm font-medium text-orange-700">
        Incremental Static Regeneration (ISR)
      </div>

      <h1 className="mt-6 text-6xl font-bold tracking-tight">Understanding ISR in Next.js</h1>

      <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-600">
        ISR combines the speed of Static Site Generation with the ability to update content automatically after
        deployment.
      </p>
    </section>
  );
}
