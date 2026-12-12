import { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LegalPage from "@/components/LegalPage";
import { getLegal } from "@/lib/legal";
import { pageMetadata } from "@/lib/seo";
import { getDictionary, hasLocale } from "../dictionaries";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { metadata } = await getDictionary(lang);
  return pageMetadata({
    lang,
    path: "/privacidad",
    title: getLegal("privacy", lang).title,
    description: metadata.privacy_description,
  });
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;

  return (
    <>
      <Navbar lang={lang} />
      <main>
        <LegalPage doc="privacy" lang={lang} />
      </main>
      <Footer lang={lang} />
    </>
  );
}
