// components/Footer.tsx

import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(59,130,246,0.08),transparent_50%)]" />

      <div className="relative mx-auto max-w-7xl px-6 py-14">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
          {/* Left */}
          <div className="max-w-xl">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-black text-sm font-bold text-white dark:bg-white dark:text-black">
                N
              </div>

              <div>
                <h3 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
                  Next Rendering Lab
                </h3>

                <p className="text-sm text-slate-500 dark:text-slate-400">CSR · SSR · SSG · ISR</p>
              </div>
            </div>

            <p className="mt-5 text-sm leading-7 text-slate-600 dark:text-slate-400">
              Learn and compare modern rendering strategies in Next.js App Router with practical examples, DevTools
              verification and interactive demos.
            </p>
          </div>

          {/* Right */}
          <div className="flex flex-col gap-8 sm:flex-row sm:items-center">
            {/* Links */}
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-400">Resources</p>

              <div className="flex flex-col gap-3">
                <a
                  href="https://nextjs.org/docs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-slate-600 transition hover:text-black dark:text-slate-400 dark:hover:text-white"
                >
                  Next.js Docs
                  <FiArrowUpRight size={14} />
                </a>

                <a
                  href="https://vercel.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-slate-600 transition hover:text-black dark:text-slate-400 dark:hover:text-white"
                >
                  Vercel
                  <FiArrowUpRight size={14} />
                </a>
              </div>
            </div>

            {/* Socials */}
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-400">Connect</p>

              <div className="flex items-center gap-3">
                <a
                  href="https://github.com/AvinashKVerma"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 transition hover:-translate-y-1 hover:border-black hover:text-black dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-white dark:hover:text-white"
                >
                  <FaGithub size={18} />
                </a>

                <a
                  href="https://www.linkedin.com/in/avinashkverma"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 transition hover:-translate-y-1 hover:border-black hover:text-black dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-white dark:hover:text-white"
                >
                  <FaLinkedin size={18} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 dark:border-slate-800 sm:flex-row">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            © 2026 Next Rendering Lab. Built with Next.js App Router.
          </p>

          <div className="flex items-center gap-6 text-sm text-slate-500 dark:text-slate-400">
            <span>CSR</span>
            <span>SSR</span>
            <span>SSG</span>
            <span>ISR</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
