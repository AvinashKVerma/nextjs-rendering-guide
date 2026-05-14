// app/page.tsx

import Link from "next/link";

const renderingTypes = [
  {
    title: "CSR",
    subtitle: "Client Side Rendering",
    description: "Rendering happens inside the browser using JavaScript after page load.",
    href: "/csr",
    color: "blue",
  },
  {
    title: "SSR",
    subtitle: "Server Side Rendering",
    description: "HTML is generated on the server for every incoming request.",
    href: "/ssr",
    color: "green",
  },
  {
    title: "SSG",
    subtitle: "Static Site Generation",
    description: "Pages are generated during build time and served as static HTML.",
    href: "/ssg",
    color: "purple",
  },
  {
    title: "ISR",
    subtitle: "Incremental Static Regeneration",
    description: "Static pages automatically update after deployment using revalidation.",
    href: "/isr",
    color: "orange",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-slate-900 dark:bg-slate-950 dark:text-white">
      {/* Hero */}
      <section className="relative border-b border-slate-200 dark:border-slate-800">
        {/* Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb15_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb15_1px,transparent_1px)] bg-size-[64px_64px]" />

        {/* Gradient */}
        <div className="absolute inset-0 bg-radial-[at_top] from-blue-100/40 via-transparent to-transparent dark:from-blue-900/20" />

        {/* Glow */}
        <div className="absolute -top-40 left-1/2 h-125 w-125 -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 py-32 lg:py-40">
          <div className="mx-auto max-w-4xl text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80 px-5 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 shadow-sm backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              Next.js Rendering Playground
            </div>

            {/* Heading */}
            <h1 className="mt-10 text-6xl font-black tracking-tight md:text-7xl lg:text-8xl">
              Understand
              <span className="mt-2 block bg-linear-to-r from-blue-600 via-violet-600 to-cyan-500 bg-clip-text text-transparent">
                CSR · SSR · SSG · ISR
              </span>
            </h1>

            {/* Description */}
            <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-400">
              Learn modern rendering strategies in Next.js App Router with practical examples, DevTools verification and
              interactive demos.
            </p>

            {/* CTA */}
            <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/csr"
                className="rounded-full bg-black px-8 py-4 text-sm font-semibold text-white transition hover:scale-105 hover:bg-slate-800 dark:bg-white dark:text-black dark:hover:bg-slate-200"
              >
                Start Learning →
              </Link>

              <a
                href="https://nextjs.org/docs"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-8 py-4 text-sm font-semibold text-slate-700 dark:text-slate-300 transition hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Official Docs
              </a>
            </div>

            {/* Stats */}
            <div className="mt-20 grid grid-cols-2 gap-6 md:grid-cols-4">
              {[
                {
                  value: "4",
                  label: "Rendering Types",
                },
                {
                  value: "100%",
                  label: "App Router",
                },
                {
                  value: "SEO",
                  label: "Optimized",
                },
                {
                  value: "Live",
                  label: "Examples",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/70 p-6 shadow-sm backdrop-blur"
                >
                  <p className="text-3xl font-bold text-slate-900 dark:text-white">{item.value}</p>

                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Rendering Cards */}
      <section className="px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <h2 className="text-5xl font-bold tracking-tight text-slate-900 dark:text-white">Rendering Strategies</h2>

            <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-600 dark:text-slate-400">
              Explore how rendering works internally in modern Next.js applications.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
            {renderingTypes.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group relative overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >
                {/* Glow */}
                <div
                  className={`absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${
                    item.color === "blue"
                      ? "bg-linear-to-br from-blue-500/5 to-transparent"
                      : item.color === "green"
                        ? "bg-linear-to-br from-green-500/5 to-transparent"
                        : item.color === "purple"
                          ? "bg-linear-to-br from-purple-500/5 to-transparent"
                          : "bg-linear-to-br from-orange-500/5 to-transparent"
                  }`}
                />

                <div className="relative z-10">
                  <div
                    className={`inline-flex rounded-xl px-4 py-2 text-sm font-semibold ${
                      item.color === "blue"
                        ? "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300"
                        : item.color === "green"
                          ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300"
                          : item.color === "purple"
                            ? "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300"
                            : "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300"
                    }`}
                  >
                    {item.title}
                  </div>

                  <h3 className="mt-8 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                    {item.subtitle}
                  </h3>

                  <p className="mt-5 leading-8 text-slate-600 dark:text-slate-400">{item.description}</p>

                  <div className="mt-10 flex items-center text-sm font-semibold text-slate-900 dark:text-white">
                    Learn More →
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-y border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 px-6 py-28">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <h2 className="text-5xl font-bold tracking-tight">What You’ll Learn</h2>

            <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-600 dark:text-slate-400">
              Practical understanding of rendering patterns used in real-world Next.js applications.
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              "Client vs Server Rendering",
              "Build-time vs Request-time Rendering",
              "Hydration & Browser Rendering",
              "Caching & Revalidation",
              "SEO Impact",
              "Network Tab Verification",
            ].map((feature) => (
              <div
                key={feature}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm"
              >
                <p className="font-medium text-slate-800 dark:text-slate-200">{feature}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-32">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-4xl border border-slate-200 dark:border-slate-800 bg-black text-white shadow-2xl">
          <div className="relative px-10 py-20 text-center">
            {/* Gradient */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.25),transparent_50%)]" />

            <div className="relative">
              <h2 className="text-5xl font-bold tracking-tight md:text-6xl">
                Ready to Master
                <span className="mt-2 block bg-linear-to-r from-blue-400 via-cyan-400 to-violet-400 bg-clip-text text-transparent">
                  Next.js Rendering?
                </span>
              </h2>

              <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-slate-300">
                Dive into real-world rendering examples and understand how modern Next.js applications work internally.
              </p>

              <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link
                  href="/ssr"
                  className="rounded-full bg-white px-8 py-4 text-sm font-semibold text-black transition hover:scale-105"
                >
                  Explore SSR
                </Link>

                <Link
                  href="/isr"
                  className="rounded-full border border-white/20 px-8 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Learn ISR
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
