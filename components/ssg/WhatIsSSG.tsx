export default function WhatIsSSG() {
  return (
    <section id="what-is-ssg" className="mb-12 rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">
      <h2 className="text-3xl font-bold tracking-tight">What is SSG?</h2>

      <p className="mt-4 leading-8 text-zinc-600">
        In SSG, pages are generated during build time. The generated HTML is reused for every request.
      </p>
    </section>
  );
}
