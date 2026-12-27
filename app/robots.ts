import type { MetadataRoute } from "next";

const BASE_URL = "https://www.mahmud-hasan-bhuiyan.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    host: BASE_URL,
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
