export default function WhatIsCSR() {
  return (
    <section id="what-is-csr" className="mb-12 rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">
      <h2 className="text-3xl font-bold tracking-tight">What is CSR?</h2>

      <p className="mt-4 leading-8 text-zinc-600">
        In CSR, the browser downloads JavaScript first. Then React fetches data and renders the UI on the client side.
      </p>
    </section>
  );
}
