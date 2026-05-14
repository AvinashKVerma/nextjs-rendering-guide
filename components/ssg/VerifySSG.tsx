export default function VerifySSG() {
  return (
    <section id="verify-ssg" className="mb-12 rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">
      <div className="inline-flex rounded-full bg-purple-100 px-4 py-2 text-sm font-medium text-purple-700">
        DevTools Verification
      </div>

      <h2 className="mt-5 text-3xl font-bold tracking-tight">How to Verify SSG in Browser</h2>

      <p className="mt-4 max-w-3xl leading-8 text-zinc-600">
        You can verify Static Site Generation using View Page Source or Network tab.
      </p>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {[
          "Open SSG page",
          "Right click → View Page Source",
          "Observe complete HTML",
          "Refresh multiple times",
          "Notice same HTML response",
          "No client fetching required",
        ].map((step, index) => (
          <div key={step} className="flex items-center gap-4 rounded-2xl border border-zinc-200 p-5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-black text-sm font-semibold text-white">
              {index + 1}
            </div>

            <p className="text-sm font-medium text-zinc-700">{step}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-purple-200 bg-purple-50 p-6">
        <p className="leading-8 text-purple-800">
          Since the HTML is pre-generated during build, the same static HTML is served to every user.
        </p>
      </div>
    </section>
  );
}
