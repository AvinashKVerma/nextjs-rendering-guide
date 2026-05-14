export default function OldVsNewSSR() {
  return (
    <section id="old-vs-new" className="mb-12 grid gap-8 md:grid-cols-2">
      <div className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">
        <h2 className="text-2xl font-bold">getServerSideProps</h2>
      </div>

      <div className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">
        <h2 className="text-2xl font-bold">Modern SSR</h2>
      </div>
    </section>
  );
}
