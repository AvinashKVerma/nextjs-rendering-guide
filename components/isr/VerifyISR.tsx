export default function VerifyISR() {
  return (
    <section id="verify-isr" className="mb-12 rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">
      <div className="inline-flex rounded-full bg-orange-100 px-4 py-2 text-sm font-medium text-orange-700">
        DevTools Verification
      </div>

      <h2 className="mt-5 text-3xl font-bold tracking-tight">How to Verify ISR in Browser</h2>

      <p className="mt-4 max-w-3xl leading-8 text-zinc-600">
        ISR initially serves static HTML and later regenerates the page after the revalidation period expires.
      </p>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {[
          "Open ISR page",
          "Inspect Network tab",
          "Observe static HTML response",
          "Wait for revalidate duration",
          "Refresh page again",
          "Observe updated regenerated content",
        ].map((step, index) => (
          <div key={step} className="flex items-center gap-4 rounded-2xl border border-zinc-200 p-5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-black text-sm font-semibold text-white">
              {index + 1}
            </div>

            <p className="text-sm font-medium text-zinc-700">{step}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-orange-200 bg-orange-50 p-6">
        <p className="leading-8 text-orange-800">
          ISR serves cached static HTML instantly while updating stale pages automatically in background.
        </p>
      </div>
    </section>
  );
}
