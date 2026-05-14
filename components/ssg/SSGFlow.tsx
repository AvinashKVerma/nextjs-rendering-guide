const steps = ["Build process starts", "Next.js fetches data", "Static HTML generated", "Static files served to users"];

export default function SSGFlow() {
  return (
    <section id="ssg-flow" className="mb-12 rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">
      <h2 className="text-3xl font-bold tracking-tight">SSG Build Flow</h2>

      <div className="mt-10 grid gap-6 md:grid-cols-4">
        {steps.map((step, index) => (
          <div key={step} className="rounded-2xl border border-zinc-200 p-6">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-black text-sm font-bold text-white">
              {index + 1}
            </div>

            <p>{step}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
