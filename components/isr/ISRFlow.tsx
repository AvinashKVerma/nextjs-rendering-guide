const steps = [
  "Build generates static page",
  "Users receive cached HTML",
  "Revalidation timer expires",
  "Next.js regenerates page in background",
];

export default function ISRFlow() {
  return (
    <section id="isr-flow" className="mb-12 rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">
      <h2 className="text-3xl font-bold tracking-tight">ISR Revalidation Flow</h2>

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
