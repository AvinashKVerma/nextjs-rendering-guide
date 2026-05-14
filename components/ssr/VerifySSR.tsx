export default function VerifySSR() {
  return (
    <section id="verify-ssr" className="mb-12 rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">
      <h2 className="text-3xl font-bold tracking-tight">Verify SSR</h2>

      <p className="mt-4 text-zinc-600">Open DevTools → Network → Refresh page → Check document response HTML.</p>
    </section>
  );
}
