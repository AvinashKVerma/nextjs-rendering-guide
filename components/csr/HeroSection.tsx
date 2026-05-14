export default function HeroSection() {
  return (
    <section className="mb-12">
      <div className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
        Client Side Rendering (CSR)
      </div>

      <h1 className="mt-6 text-6xl font-bold tracking-tight">Understanding CSR in Next.js</h1>

      <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-600">
        Client Side Rendering means data fetching happens inside the browser after the page loads using JavaScript.
      </p>
    </section>
  );
}
