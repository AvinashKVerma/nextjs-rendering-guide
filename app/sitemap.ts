import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://nextjs-rendering-guide.vercel.app",
      lastModified: new Date(),
    },

    {
      url: "https://nextjs-rendering-guide.vercel.app/csr",
      lastModified: new Date(),
    },

    {
      url: "https://nextjs-rendering-guide.vercel.app/ssr",
      lastModified: new Date(),
    },

    {
      url: "https://nextjs-rendering-guide.vercel.app/ssg",
      lastModified: new Date(),
    },

    {
      url: "https://nextjs-rendering-guide.vercel.app/isr",
      lastModified: new Date(),
    },
  ];
}
