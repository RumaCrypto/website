import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

// /beta stays crawlable on purpose: its noindex tag only works if it is read
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
