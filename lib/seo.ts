import type { Metadata } from "next";

/** The public address of this site, used for canonical links and the sitemap. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://ruma.live").replace(/\/$/, "");

export const LOCALES = ["es", "en", "pt"] as const;

/** Pages search engines should list, as paths after the language. */
export const INDEXED_PATHS = ["", "/terminos", "/privacidad"] as const;
export type IndexedPath = (typeof INDEXED_PATHS)[number];

const OG_LOCALE: Record<string, string> = { es: "es_LA", en: "en_US", pt: "pt_BR" };

/** The same page in every language. Without one, the proxy picks the visitor's. */
export function languageUrls(path: IndexedPath): Record<string, string> {
  return {
    ...Object.fromEntries(LOCALES.map((l) => [l, `${siteUrl}/${l}${path}`])),
    "x-default": `${siteUrl}${path || "/"}`,
  };
}

/** Canonical link, translations and share card for one page. */
export function pageMetadata({
  lang,
  path,
  title,
  description,
}: {
  lang: string;
  path: IndexedPath;
  title: string;
  description: string;
}): Metadata {
  const url = `${siteUrl}/${lang}${path}`;
  // A page's openGraph replaces the layout's, so the image is named here
  const image = { url: `${siteUrl}/${lang}/og`, width: 1200, height: 630, alt: title };
  return {
    title,
    description,
    alternates: { canonical: url, languages: languageUrls(path) },
    openGraph: {
      type: "website",
      siteName: "Ruma",
      title,
      description,
      url,
      locale: OG_LOCALE[lang],
      alternateLocale: LOCALES.filter((l) => l !== lang).map((l) => OG_LOCALE[l]),
      images: [image],
    },
    twitter: { card: "summary_large_image", site: "@ruma_latam", title, description, images: [image] },
  };
}
