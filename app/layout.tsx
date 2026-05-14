import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nextjs-rendering-guide.vercel.app"),

  verification: {
    google: "lrzNRgeLN60TXa6RbGaw6AYyKoEBgRJmqPB8zn8ywyQ",
  },
  title: {
    default: "Next.js Rendering Guide",
    template: "%s | Next.js Rendering Guide",
  },

  description:
    "A modern interactive guide to understand CSR, SSR, SSG, and ISR in Next.js App Router with practical examples, rendering flows, caching strategies, and DevTools verification.",

  keywords: [
    "Next.js",
    "CSR",
    "SSR",
    "SSG",
    "ISR",
    "Next.js Rendering",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "App Router",
    "Frontend Development",
  ],

  authors: [
    {
      name: "Avinash Kr Verma",
      url: "https://github.com/AvinashKVerma",
    },
  ],

  creator: "Avinash Kr Verma",

  openGraph: {
    title: "Next.js Rendering Guide",

    description: "Learn CSR, SSR, SSG, and ISR in Next.js App Router with interactive demos and practical examples.",

    url: "https://nextjs-rendering-guide.vercel.app",

    siteName: "Next.js Rendering Guide",

    images: [
      {
        url: "/favicon.png",
        width: 1200,
        height: 630,
        alt: "Next.js Rendering Guide",
      },
    ],

    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title: "Next.js Rendering Guide",

    description: "Interactive guide to understand CSR, SSR, SSG, and ISR in Next.js App Router.",

    images: ["/favicon.png"],
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} bg-white font-sans antialiased dark:bg-slate-950`}>
        <div className="relative min-h-screen overflow-hidden">
          {/* Background Glow */}
          <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.08),transparent_40%)]" />

          {/* Grid */}
          <div className="pointer-events-none fixed inset-0 -z-10 bg-[linear-gradient(to_right,#e5e7eb10_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb10_1px,transparent_1px)] bg-size-[64px_64px]" />

          <Navbar />

          {children}

          <Footer />
        </div>
      </body>
    </html>
  );
}
