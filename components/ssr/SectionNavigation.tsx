const links = [
  {
    label: "What is SSR",
    href: "#what-is-ssr",
  },
  {
    label: "Old vs New",
    href: "#old-vs-new",
  },
  {
    label: "SSR Flow",
    href: "#ssr-flow",
  },
  {
    label: "Features",
    href: "#features",
  },
  {
    label: "Verify SSR",
    href: "#verify-ssr",
  },
  {
    label: "Live Example",
    href: "#live-example",
  },
];

export default function SectionNavigation() {
  return (
    <section className="sticky top-20 z-40 mb-12">
      <div className="overflow-x-auto rounded-2xl border border-zinc-200 bg-white/80 p-3 shadow-sm backdrop-blur">
        <div className="flex min-w-max items-center gap-3">
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition hover:bg-black hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
