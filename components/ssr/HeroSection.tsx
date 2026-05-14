export default function HeroSection() {
  return (
    <section className="mb-12">
      <div className="inline-flex rounded-full border border-green-200 bg-green-50 px-4 py-2 text-sm font-medium text-green-700">
        Server Side Rendering (SSR)
      </div>

      <h1 className="mt-6 text-6xl font-bold tracking-tight">Understanding SSR in Next.js</h1>

      <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-600">
        Server Side Rendering means the HTML is generated on the server for every request before being sent to the
        browser.
      </p>
    </section>
  );
}
