import type { MetadataRoute } from "next";
import { INDEXED_PATHS, LOCALES, languageUrls, siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return INDEXED_PATHS.flatMap((path) =>
    LOCALES.map((lang) => ({
      url: `${siteUrl}/${lang}${path}`,
      alternates: { languages: languageUrls(path) },
    })),
  );
}
