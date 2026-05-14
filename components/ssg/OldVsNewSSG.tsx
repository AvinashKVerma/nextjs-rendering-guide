// components/ssg/OldVsNewSSG.tsx

export default function OldVsNewSSG() {
  return (
    <section id="old-vs-new" className="mb-12 grid gap-8 md:grid-cols-2">
      {/* Old Way */}
      <div className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">
        <div className="mb-4 inline-flex rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700">
          Pages Router
        </div>

        <h2 className="text-2xl font-bold">getStaticProps</h2>

        <p className="mt-4 leading-8 text-zinc-600">
          In older versions of Next.js using the pages directory, Static Site Generation was handled using
          getStaticProps.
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
  }
}`}
        </pre>
      </div>

      {/* Modern Way */}
      <div className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">
        <div className="mb-4 inline-flex rounded-full bg-purple-100 px-3 py-1 text-xs font-medium text-purple-700">
          App Router
        </div>

        <h2 className="text-2xl font-bold">Modern SSG</h2>

        <p className="mt-4 leading-8 text-zinc-600">
          In the App Router, SSG happens automatically because fetch requests are cached by default during build time.
        </p>

        <pre className="mt-6 overflow-x-auto rounded-2xl bg-zinc-950 p-5 text-sm text-zinc-100">
          {`async function getUsers() {
  const res = await fetch(
    "https://api.com/users"
  )

  return res.json()
}`}
        </pre>
      </div>
    </section>
  );
}
