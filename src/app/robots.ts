import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // /login and /dashboard are crawlable so Google can read their noindex
        disallow: ["/api/"],
      },
    ],
    sitemap: "https://naderlobandi.com/sitemap.xml",
  };
}
