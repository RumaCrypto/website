import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "./dictionaries";
import { pageMetadata, siteUrl } from "@/lib/seo";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Partners from "@/components/Partners";
import Simplicity from "@/components/Simplicity";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import BetaFaq from "@/components/BetaFaq";
import WaitlistCTA from "@/components/WaitlistCTA";
import FinalCta from "@/components/FinalCta";
import Footer from "@/components/Footer";
import RevealObserver from "@/components/RevealObserver";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { title, description } = (await getDictionary(lang)).metadata;
  return pageMetadata({ lang, path: "", title, description });
}

/** Who Ruma is, for search engines: ties the site to its logo and profiles. */
const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Ruma",
      url: siteUrl,
      logo: `${siteUrl}/app-icon.svg`,
      sameAs: ["https://instagram.com/ruma_latam", "https://x.com/ruma_latam", "https://github.com/rumacrypto"],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "Ruma",
      url: siteUrl,
      inLanguage: ["es", "en", "pt"],
      publisher: { "@id": `${siteUrl}/#organization` },
    },
  ],
};

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }} />
      <Navbar lang={lang} />
      <main>
        <Hero lang={lang} />
        <Partners />
        <Simplicity />
        <Features lang={lang} />
        <HowItWorks lang={lang} />
        <BetaFaq />
        <WaitlistCTA lang={lang} />
        <FinalCta lang={lang} />
      </main>
      <Footer lang={lang} />
      <RevealObserver />
    </>
  );
}
