"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { FiArrowUpRight } from "react-icons/fi";
import { FaGithub } from "react-icons/fa";

const navLinks = [
  {
    label: "CSR",
    href: "/csr",
  },
  {
    label: "SSR",
    href: "/ssr",
  },
  {
    label: "SSG",
    href: "/ssg",
  },
  {
    label: "ISR",
    href: "/isr",
  },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/70 backdrop-blur-2xl dark:border-slate-800/80 dark:bg-slate-950/70">
      {/* Gradient Line */}
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-blue-500/50 to-transparent" />

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-2xl bg-black text-sm font-bold text-white shadow-lg transition-transform duration-300 group-hover:scale-105 dark:bg-white dark:text-black">
            {/* Glow */}
            <div className="absolute inset-0 bg-linear-to-br from-blue-500/20 via-violet-500/20 to-cyan-500/20" />

            <span className="relative">N</span>
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold tracking-tight text-slate-900 dark:text-white">Next Rendering Lab</p>

            <p className="text-xs text-slate-500 dark:text-slate-400">CSR · SSR · SSG · ISR</p>
          </div>
        </Link>

        {/* Nav Links */}
        <nav className="hidden items-center gap-2 md:flex">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-slate-900 text-white shadow-sm dark:bg-white dark:text-black"
                    : "text-slate-600 hover:bg-slate-100 hover:text-black dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Side */}
        <div className="flex items-center gap-3">
          {/* Docs */}
          <a
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 transition hover:bg-slate-100 dark:hover:bg-slate-800 lg:flex"
          >
            Docs
            <FiArrowUpRight size={14} />
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/AvinashKVerma/nextjs-rendering-guide"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full bg-black px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:scale-105 hover:bg-slate-800 dark:bg-white dark:text-black dark:hover:bg-slate-200"
          >
            <FaGithub size={16} />

            <span className="hidden sm:block">GitHub</span>
          </a>
        </div>
      </div>
    </header>
  );
}
