export default function VerifyCSR() {
  return (
    <section id="verify-csr" className="mb-12 rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">
      <div className="inline-flex rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">
        DevTools Verification
      </div>

      <h2 className="mt-5 text-3xl font-bold tracking-tight">How to Verify CSR in Browser</h2>

      <p className="mt-4 max-w-3xl leading-8 text-zinc-600">
        You can verify Client Side Rendering using the browser Network Tab.
      </p>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {[
          "Open CSR page",
          "Right click → Inspect",
          "Open Network tab",
          "Refresh page",
          "Check document response",
          "Observe Fetch/XHR request",
        ].map((step, index) => (
          <div key={step} className="flex items-center gap-4 rounded-2xl border border-zinc-200 p-5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-black text-sm font-semibold text-white">
              {index + 1}
            </div>

            <p className="text-sm font-medium text-zinc-700">{step}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-2xl bg-zinc-950 p-6 text-sm text-zinc-100">
        <p className="mb-4 text-zinc-400">Initial HTML Response</p>

        <pre className="overflow-x-auto">{`<div id="root"></div>`}</pre>
      </div>

      <div className="mt-8 rounded-2xl border border-blue-200 bg-blue-50 p-6">
        <p className="leading-8 text-blue-800">
          Since the HTML initially does not contain fetched user data, it proves rendering happens later in the browser
          using JavaScript.
        </p>
      </div>
    </section>
  );
}
