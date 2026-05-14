export default function OldVsNewISR() {
  return (
    <section id="old-vs-new" className="mb-12 grid gap-8 md:grid-cols-2">
      {/* Old Way */}
      <div className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">
        <div className="mb-4 inline-flex rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700">
          Pages Router
        </div>

        <h2 className="text-2xl font-bold">getStaticProps + revalidate</h2>

        <p className="mt-4 leading-8 text-zinc-600">
          ISR in Pages Router was implemented using getStaticProps with a revalidate property.
        </p>

        <pre className="mt-6 overflow-x-auto rounded-2xl bg-zinc-950 p-5 text-sm text-zinc-100">
          {`export async function getStaticProps() {
  const res = await fetch(
    "https://api.com/users"
  )

  const users = await res.json()

  return {
    props: {
      users,
    },
    revalidate: 10,
  }
}`}
        </pre>
      </div>

      {/* New Way */}
      <div className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">
        <div className="mb-4 inline-flex rounded-full bg-orange-100 px-3 py-1 text-xs font-medium text-orange-700">
          App Router
        </div>

        <h2 className="text-2xl font-bold">Modern ISR</h2>

        <p className="mt-4 leading-8 text-zinc-600">
          In the App Router, ISR is implemented using next: {"{ revalidate: seconds }"} inside fetch.
        </p>

        <pre className="mt-6 overflow-x-auto rounded-2xl bg-zinc-950 p-5 text-sm text-zinc-100">
          {`async function getUsers() {
  const res = await fetch(
    "https://api.com/users",
    {
      next: {
        revalidate: 10,
      },
    }
  )

  return res.json()
}`}
        </pre>
      </div>
    </section>
  );
}
