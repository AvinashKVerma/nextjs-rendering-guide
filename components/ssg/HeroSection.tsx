export default function HeroSection() {
  return (
    <section className="mb-12">
      <div className="inline-flex rounded-full border border-purple-200 bg-purple-50 px-4 py-2 text-sm font-medium text-purple-700">
        Static Site Generation (SSG)
      </div>

      <h1 className="mt-6 text-6xl font-bold tracking-tight">Understanding SSG in Next.js</h1>

      <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-600">
        Static Site Generation means pages are generated at build time and served as static HTML files.
      </p>
    </section>
  );
}
